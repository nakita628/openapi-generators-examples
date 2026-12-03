import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema, MediaInfoSchema, PageInfoSchema } from '../components'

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

export const mediaHandler = new Hono()
  .get(
    '/media',
    describeRoute({
      summary: 'Get media',
      description: 'Returns all media (can be filtered and limited) in a JSON object.',
      tags: ['media'],
      responses: {
        '200': {
          description: 'Returned media',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pageInfo: Type.Optional(PageInfoSchema),
                    results: Type.Optional(Type.Array(MediaInfoSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          take: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          skip: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          filter: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('all'),
                Type.Literal('available'),
                Type.Literal('partial'),
                Type.Literal('allavailable'),
                Type.Literal('processing'),
                Type.Literal('pending'),
                Type.Literal('deleted'),
              ]),
              Type.Null(),
            ]),
          ),
          sort: Type.Optional(
            Type.Union(
              [Type.Literal('added'), Type.Literal('modified'), Type.Literal('mediaAdded')],
              { default: 'added' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:mediaId',
    describeRoute({
      summary: 'Delete media item',
      description:
        'Removes a media item. The `MANAGE_REQUESTS` permission is required to perform this action.',
      tags: ['media'],
      responses: { '204': { description: 'Succesfully removed media item' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mediaId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media/:mediaId/:status',
    describeRoute({
      summary: 'Update media status',
      description: "Updates a media item's status and returns the media in JSON format",
      tags: ['media'],
      responses: {
        '200': {
          description: 'Returned media',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MediaInfoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          mediaId: Type.String(),
          status: Type.Union([
            Type.Literal('available'),
            Type.Literal('partial'),
            Type.Literal('processing'),
            Type.Literal('pending'),
            Type.Literal('unknown'),
            Type.Literal('deleted'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ is4k: Type.Optional(Type.Boolean({ examples: [false] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:mediaId/watch_data',
    describeRoute({
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and users who have watched the media.\n\nRequires the `ADMIN` permission.\n',
      tags: ['media'],
      responses: {
        '200': {
          description: 'Users',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        playCount7Days: Type.Optional(Type.Number()),
                        playCount30Days: Type.Optional(Type.Number()),
                        playCount: Type.Optional(Type.Number()),
                        users: Type.Optional(Type.Array(UserSchema)),
                      }),
                    ),
                    data4k: Type.Optional(
                      Type.Object({
                        playCount7Days: Type.Optional(Type.Number()),
                        playCount30Days: Type.Optional(Type.Number()),
                        playCount: Type.Optional(Type.Number()),
                        users: Type.Optional(Type.Array(UserSchema)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mediaId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
