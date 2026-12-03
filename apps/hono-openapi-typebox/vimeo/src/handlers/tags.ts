import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LegacyErrorSchema, TagSchema, VideoSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    describeRoute({
      summary: 'Get a specific tag',
      description: 'This method gets a specific tag from all available tags.',
      operationId: 'get_tag',
      tags: ['Tags\\Essentials'],
      responses: {
        '200': {
          description: 'The tag was returned.',
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(TagSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ word: Type.String({ examples: ['awesome'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:word/videos',
    describeRoute({
      summary: 'Get all the videos with a specific tag',
      description: 'This method returns all the videos associated with the specified tag.',
      operationId: 'get_videos_with_tag',
      tags: ['Videos\\Tags'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
        },
        '404': {
          description: 'No such tag exists.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ word: Type.String({ examples: ['awesome'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('created_time'),
              Type.Literal('duration'),
              Type.Literal('name'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
