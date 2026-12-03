import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CategorySchema,
  ChannelSchema,
  GroupSchema,
  LegacyErrorSchema,
  VideoSchema,
} from '../components'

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

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description: 'This method gets all existing categories.',
      operationId: 'get_categories',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'The categories were returned.',
        },
      },
      summary: 'Get all categories',
      tags: ['Categories\\Essentials'],
    }),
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
            Type.Union([Type.Literal('last_video_featured_time'), Type.Literal('name')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    describeRoute({
      operationId: 'get_category',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(CategorySchema)),
            },
          },
          description: 'The category was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such category exists.',
        },
      },
      summary: 'Get a specific category',
      tags: ['Categories\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ category: Type.String({ examples: ['animation'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/channels',
    describeRoute({
      operationId: 'get_category_channels',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelSchema))),
            },
          },
          description: 'The channels were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such category exists.',
        },
      },
      summary: 'Get all the channels in a category',
      tags: ['Categories\\Channels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ category: Type.String({ examples: ['animation'] }) })),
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
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('followers'),
              Type.Literal('videos'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/groups',
    describeRoute({
      operationId: 'get_category_groups',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))),
            },
          },
          description: 'The groups were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such category exists.',
        },
      },
      summary: 'Get all the groups in a category',
      tags: ['Categories\\Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ category: Type.String({ examples: ['animation'] }) })),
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
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('members'),
              Type.Literal('videos'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/videos',
    describeRoute({
      operationId: 'get_category_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such category exists.',
        },
      },
      summary: 'Get all the videos in a category',
      tags: ['Categories\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ category: Type.String({ examples: ['animation'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(
            Type.Union([Type.Literal('conditional_featured'), Type.Literal('embeddable')]),
          ),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('duration'),
              Type.Literal('featured'),
              Type.Literal('likes'),
              Type.Literal('plays'),
              Type.Literal('relevant'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/videos/:video_id',
    describeRoute({
      operationId: 'check_category_for_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video belongs to the category.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "No such category exists, or the video doesn't belong to it.",
        },
      },
      summary: 'Check for a video in a category',
      tags: ['Categories\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          category: Type.String({ examples: ['animation'] }),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
