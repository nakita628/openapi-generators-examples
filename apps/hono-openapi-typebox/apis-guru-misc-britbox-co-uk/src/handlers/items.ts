import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ItemDetailSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  ServiceErrorSchema,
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

export const itemsHandler = new Hono()
  .get(
    '/items/:id',
    describeRoute({
      description: 'Returns the details of an item with the specified id.',
      operationId: 'getItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ItemDetailSchema)) },
          },
          description: 'The item requested',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_rating: Type.Optional(Type.String()),
          expand: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('children'),
              Type.Literal('ancestors'),
              Type.Literal('parent'),
            ]),
          ),
          select_season: Type.Optional(Type.Union([Type.Literal('first'), Type.Literal('latest')])),
          use_custom_id: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/children',
    describeRoute({
      description:
        'Returns the List of child summary items under an item.\n\nIf the item is a Season then the children will be episodes and ordered by episode number.\n\nIf the item is a Show then the children will be Seasons and ordered by season number.\n\nReturns 404 if no children found.\n',
      operationId: 'getItemChildrenList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_rating: Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/related',
    describeRoute({
      description:
        'Returns the list of items related to the parent item.\n\nNote for now, due to the size of the list being unknown, only a single page will be returned.\n',
      operationId: 'getItemRelatedList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_rating: Type.Optional(Type.String()),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/videos',
    describeRoute({
      description:
        'Get the free / public video files associated with an item given maximum resolution,\ndevice type and one or more delivery types.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
      operationId: 'getPublicItemMediaFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MediaFileSchema))),
            },
          },
          description:
            'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delivery: Type.Array(
            Type.Union([
              Type.Literal('stream'),
              Type.Literal('progressive'),
              Type.Literal('download'),
            ]),
          ),
          resolution: Type.Union([
            Type.Literal('HD-4K'),
            Type.Literal('HD-1080'),
            Type.Literal('HD-720'),
            Type.Literal('SD'),
            Type.Literal('External'),
          ]),
          formats: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('mp4'),
                Type.Literal('mpd'),
                Type.Literal('hls'),
                Type.Literal('external'),
              ]),
            ),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:itemId/next',
    describeRoute({
      description:
        'Identical to GET /account/profile/items/{itemId}/next route but for users\nthat are not logged in i.e. this endpoint does not require authorisation\n',
      operationId: 'getAnonNextPlaybackItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NextPlaybackItemSchema)) },
          },
          description: 'The detail of the next item to play.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_rating: Type.Optional(Type.String()),
          expand: Type.Optional(Type.Union([Type.Literal('parent'), Type.Literal('ancestors')])),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
