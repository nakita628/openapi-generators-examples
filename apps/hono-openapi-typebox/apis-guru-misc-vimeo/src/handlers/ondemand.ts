import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LegacyErrorSchema,
  OnDemandGenreSchema,
  OnDemandPageSchema,
  OnDemandPromotionSchema,
  OnDemandPromotionCodeSchema,
  OnDemandRegionSchema,
  OnDemandSeasonSchema,
  OnDemandVideoSchema,
  PictureSchema,
  UserSchema,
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

export const ondemandHandler = new Hono()
  .get(
    '/ondemand/genres',
    describeRoute({
      operationId: 'get_vod_genres',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandGenreSchema))),
            },
          },
          description: 'The On Demand genres were returned.',
        },
      },
      summary: 'Get all On Demand genres',
      tags: ['On Demand\\Genres'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id',
    describeRoute({
      operationId: 'get_vod_genre',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(OnDemandGenreSchema)),
            },
          },
          description: 'The On Demand genre was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand genre exists.',
        },
      },
      summary: 'Get a specific On Demand genre',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ genre_id: Type.String({ examples: ['animation'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id/pages',
    describeRoute({
      operationId: 'get_genre_vods',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandPageSchema))),
            },
          },
          description: 'The On Demand pages were returned.',
        },
      },
      summary: 'Get all the On Demand pages in a genre',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ genre_id: Type.String({ examples: ['animation'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Union([Type.Literal('country'), Type.Literal('my_region')])),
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
              Type.Literal('name'),
              Type.Literal('publish.time'),
              Type.Literal('videos'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id/pages/:ondemand_id',
    describeRoute({
      description: 'Check whether a genre contains an On Demand page.',
      operationId: 'get_genre_vod',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
          description: 'The On Demand page belongs to the genre.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or genre exists.',
        },
      },
      summary: 'Get a specific On Demand page in a genre',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          genre_id: Type.String({ examples: ['animation'] }),
          ondemand_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id',
    describeRoute({
      operationId: 'get_vod',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
          description: 'The On Demand page was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get a specific On Demand page',
      tags: ['On Demand\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
  .delete(
    '/ondemand/pages/:ondemand_id',
    describeRoute({
      operationId: 'delete_vod_draft',
      responses: {
        '204': { description: 'The page draft was deleted.' },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a draft of an On Demand page',
      tags: ['On Demand\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
  .patch(
    '/ondemand/pages/:ondemand_id',
    describeRoute({
      description: 'Enable preorders or publish the page.',
      operationId: 'edit_vod',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
          description: 'The On Demand page was edited.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't edit the On Demand page.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit an On Demand page',
      tags: ['On Demand\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          link: Type.Optional(
            Type.String({
              description: "The custom string to use in this On Demand page's Vimeo URL.",
              examples: ['darbyforever'],
            }),
          ),
          preorder: Type.Optional(
            Type.Object({
              active: Type.Optional(
                Type.Boolean({
                  description: 'If set to true, you will enable pre-orders on the On Demand page.',
                  examples: ['true'],
                }),
              ),
              publish_time: Type.Optional(
                Type.String({
                  description:
                    'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                  examples: ['2017-05-16T15:05:43+00:00'],
                }),
              ),
            }),
          ),
          publish: Type.Optional(
            Type.Object({
              active: Type.Optional(
                Type.Boolean({
                  description: 'Whether to publish the On Demand page.',
                  examples: ['true'],
                }),
              ),
            }),
          ),
          publish_when_ready: Type.Optional(
            Type.Boolean({
              description:
                'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
              examples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds',
    describeRoute({
      operationId: 'get_vod_backgrounds',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
          description: 'The background images were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the backgrounds of an On Demand page',
      tags: ['On Demand\\Backgrounds'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/backgrounds',
    describeRoute({
      operationId: 'create_vod_background',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The background was created.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a background to an On Demand page',
      tags: ['On Demand\\Backgrounds'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      operationId: 'get_vod_background',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The background image was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't view another user's On Demand page background.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or background image exists.',
        },
      },
      summary: 'Get a specific background of an On Demand page',
      tags: ['On Demand\\Backgrounds'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          background_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ondemand_id: Codec(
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
  .delete(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      operationId: 'delete_vod_background',
      responses: {
        '204': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The background image was deleted.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "If you are attempting to modify an On Demand page you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or background image exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a background from an On Demand page',
      tags: ['On Demand\\Backgrounds'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          background_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ondemand_id: Codec(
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
  .patch(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      operationId: 'edit_vod_background',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The background was edited.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or background image exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a background of an On Demand page',
      tags: ['On Demand\\Backgrounds'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          background_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ondemand_id: Codec(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description: 'Whether to make this background the active background.',
              examples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/genres',
    describeRoute({
      operationId: 'get_vod_genres_by_ondemand_id',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandGenreSchema))),
            },
          },
          description: 'The genres were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the genres of an On Demand page',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    describeRoute({
      operationId: 'get_vod_genre_by_ondemand_id',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(OnDemandGenreSchema)),
            },
          },
          description: "The On Demand page's genre was returned.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or genre exists.',
        },
      },
      summary: 'Check whether an On Demand page belongs to a genre',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          genre_id: Type.String({ examples: ['animation'] }),
          ondemand_id: Codec(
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
  .put(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    describeRoute({
      operationId: 'add_vod_genre',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(OnDemandGenreSchema)),
            },
          },
          description: 'The genre was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't add more than two genres to an On Demand page.",
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or genre exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a genre to an On Demand page',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          genre_id: Type.String({ examples: ['animation'] }),
          ondemand_id: Codec(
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
  .delete(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    describeRoute({
      operationId: 'delete_vod_genre',
      responses: {
        '204': { description: 'The On Demand genre was deleted.' },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The On Demand page must belong to at least one genre.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or genre exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a genre from an On Demand page',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          genre_id: Type.String({ examples: ['animation'] }),
          ondemand_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id/likes',
    describeRoute({
      description:
        'This method gets all the users who have liked a particular video on an On Demand page.',
      operationId: 'get_vod_likes',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the users who have liked a video on an On Demand page',
      tags: ['Likes\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(
            Type.Union([Type.Literal('extra'), Type.Literal('main'), Type.Literal('trailer')]),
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
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures',
    describeRoute({
      operationId: 'get_vod_posters',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
          description: 'The posters were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the posters of an On Demand page',
      tags: ['On Demand\\Posters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/pictures',
    describeRoute({
      operationId: 'add_vod_poster',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The poster was added.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify another user's On Demand page.",
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a poster to an On Demand page',
      tags: ['On Demand\\Posters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    describeRoute({
      operationId: 'get_vod_poster',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The poster was returned.',
        },
      },
      summary: 'Get a specific poster of an On Demand page',
      tags: ['On Demand\\Posters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          poster_id: Codec(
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
  .patch(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    describeRoute({
      operationId: 'edit_vod_poster',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The poster was edited.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a poster of an On Demand page',
      tags: ['On Demand\\Posters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          poster_id: Codec(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description: 'Whether to make this picture the active picture.',
              examples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions',
    describeRoute({
      operationId: 'get_vod_promotions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPromotionSchema)),
            },
          },
          description: 'The promotions were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The filter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't view promotions for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
      summary: 'Get all the promotions on an On Demand page',
      tags: ['On Demand\\Promotions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Union([
            Type.Literal('batch'),
            Type.Literal('default'),
            Type.Literal('single'),
            Type.Literal('vip'),
          ]),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/promotions',
    describeRoute({
      operationId: 'create_vod_promotion',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPromotionSchema)),
            },
          },
          description: 'The promotion was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: '* There are errors in the request.\n* The promo code already exists.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't create promotions for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      security: [{ oauth2: ['promo_codes', 'create'] }],
      summary: 'Add a promotion to an On Demand page',
      tags: ['On Demand\\Promotions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          access_type: Type.Optional(
            Type.Union([Type.Literal('default'), Type.Literal('vip')], {
              description:
                'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
            }),
          ),
          code: Type.Optional(
            Type.String({
              description: 'The promotion code. This field is ignored for batch promotions.',
              examples: ['sxsw2018'],
            }),
          ),
          discount_type: Type.Optional(
            Type.Union([Type.Literal('free'), Type.Literal('percent')], {
              description:
                'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
            }),
          ),
          download: Type.Boolean({
            description:
              'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
            examples: ['true'],
          }),
          end_time: Type.Optional(
            Type.String({
              description:
                "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
              examples: ['1526089920'],
            }),
          ),
          label: Type.Optional(
            Type.String({
              description:
                'The description of a batch promotion. This field is ignored for single promotions.',
              examples: ['sxsw'],
            }),
          ),
          percent_off: Type.Optional(
            Type.Number({
              description:
                'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
              examples: [50],
            }),
          ),
          product_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('any'),
                Type.Literal('buy'),
                Type.Literal('buy_episode'),
                Type.Literal('rent'),
                Type.Literal('rent_episode'),
                Type.Literal('subscribe'),
              ],
              {
                description:
                  'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
              },
            ),
          ),
          start_time: Type.Optional(
            Type.String({
              description:
                "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
              examples: ['1526089920'],
            }),
          ),
          stream_period: Type.Union(
            [
              Type.Literal('1_week'),
              Type.Literal('1_year'),
              Type.Literal('24_hour'),
              Type.Literal('30_day'),
              Type.Literal('3_month'),
              Type.Literal('48_hour'),
              Type.Literal('6_month'),
              Type.Literal('72_hour'),
            ],
            {
              description:
                'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
            },
          ),
          total: Type.Number({
            description:
              'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
            examples: [9],
          }),
          type: Type.Union([Type.Literal('batch'), Type.Literal('single')], {
            description:
              'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id',
    describeRoute({
      operationId: 'get_vod_promotion',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPromotionSchema)),
            },
          },
          description: 'The promotion was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't view a promotion for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or promotion exists.',
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
      summary: 'Get a specific promotion on an On Demand page',
      tags: ['On Demand\\Promotions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          promotion_id: Codec(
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
  .delete(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id',
    describeRoute({
      operationId: 'delete_vod_promotion',
      responses: {
        '204': { description: 'The promotion was deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "You can't delete a promotion for an On Demand page that you not own.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such On Demand page or promotion exists.',
        },
      },
      security: [{ oauth2: ['promo_codes', 'delete'] }],
      summary: 'Remove a promotion from an On Demand page',
      tags: ['On Demand\\Promotions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          promotion_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id/codes',
    describeRoute({
      operationId: 'get_vod_promotion_codes',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPromotionCodeSchema)),
            },
          },
          description: 'The codes were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't create promotions for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
      summary: 'Get all the codes of a promotion on an On Demand page',
      tags: ['On Demand\\Promotions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          promotion_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions',
    describeRoute({
      operationId: 'get_vod_regions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandRegionSchema))),
            },
          },
          description: 'The regions were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the regions of an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
  .put(
    '/ondemand/pages/:ondemand_id/regions',
    describeRoute({
      operationId: 'set_vod_regions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
          description: 'The list of regions was set.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or region exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a list of regions to an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          countries: Type.Array(Type.String(), { description: 'An array of country codes.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/regions',
    describeRoute({
      operationId: 'delete_vod_regions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandRegionSchema))),
            },
          },
          description: 'The On Demand regions were deleted.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or region exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a list of regions from an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          countries: Type.Optional(
            Type.Array(Type.String(), { description: 'An array of country codes.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions/:country',
    describeRoute({
      description: 'Checks whether an On Demand page belongs to a region.',
      operationId: 'get_vod_region',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
          description: "The On Demand page's region was returned.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or region exists.',
        },
      },
      summary: 'Get a specific region of an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          country: Type.String({ examples: ['US'] }),
          ondemand_id: Codec(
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
  .put(
    '/ondemand/pages/:ondemand_id/regions/:country',
    describeRoute({
      operationId: 'add_vod_region',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
          description: 'The region was added.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or region exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a specific region to an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          country: Type.String({ examples: ['US'] }),
          ondemand_id: Codec(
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
  .delete(
    '/ondemand/pages/:ondemand_id/regions/:country',
    describeRoute({
      operationId: 'delete_vod_region',
      responses: {
        '204': { description: 'The On Demand region was deleted.' },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or region exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a specific region from an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          country: Type.String({ examples: ['US'] }),
          ondemand_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id/seasons',
    describeRoute({
      operationId: 'get_vod_seasons',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandSeasonSchema))),
            },
          },
          description: 'The seasons were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the seasons on an On Demand page',
      tags: ['On Demand\\Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('viewable')),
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
          sort: Type.Optional(Type.Union([Type.Literal('date'), Type.Literal('manual')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id',
    describeRoute({
      operationId: 'get_vod_season',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(toStandardSchemaV1(OnDemandSeasonSchema)),
            },
          },
          description: 'The season was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand page or season exists.',
        },
      },
      summary: 'Get a specific season on an On Demand page',
      tags: ['On Demand\\Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          season_id: Codec(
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
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id/videos',
    describeRoute({
      operationId: 'get_vod_season_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
      },
      summary: 'Get all the videos in a season on an On Demand page',
      tags: ['On Demand\\Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          season_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.Literal('viewable')),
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
              Type.Literal('date'),
              Type.Literal('default'),
              Type.Literal('manual'),
              Type.Literal('name'),
              Type.Literal('purchase_time'),
              Type.Literal('release_date'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/videos',
    describeRoute({
      operationId: 'get_vod_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
          description: '* The videos were returned.\n* The videos were returned.',
        },
      },
      summary: 'Get all the videos on an On Demand page',
      tags: ['On Demand\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('buy'),
              Type.Literal('expiring_soon'),
              Type.Literal('extra'),
              Type.Literal('main'),
              Type.Literal('main.viewable'),
              Type.Literal('rent'),
              Type.Literal('trailer'),
              Type.Literal('unwatched'),
              Type.Literal('viewable'),
              Type.Literal('watched'),
            ]),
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
              Type.Literal('date'),
              Type.Literal('default'),
              Type.Literal('episode'),
              Type.Literal('manual'),
              Type.Literal('name'),
              Type.Literal('purchase_time'),
              Type.Literal('release_date'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    describeRoute({
      operationId: 'get_vod_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video is on the On Demand page.',
        },
      },
      summary: 'Get a specific video on an On Demand page',
      tags: ['On Demand\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
  .put(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    describeRoute({
      operationId: 'add_video_to_vod',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(toStandardSchemaV1(OnDemandVideoSchema)),
            },
          },
          description: 'The video was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't add the video to this On Demand page.",
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a video to an On Demand page',
      tags: ['On Demand\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          buy: Type.Optional(
            Type.Object({
              price: Type.Optional(
                Type.Object({
                  AUD: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in AUD.',
                      examples: [1.99],
                    }),
                  ),
                  CAD: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in CAD.',
                      examples: [1.99],
                    }),
                  ),
                  CHF: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in CHF.',
                      examples: [1.99],
                    }),
                  ),
                  DKK: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in DKK.',
                      examples: [1.99],
                    }),
                  ),
                  EUR: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in EUR.',
                      examples: [1.99],
                    }),
                  ),
                  GBP: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in GBP.',
                      examples: [1.99],
                    }),
                  ),
                  JPY: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in JPY.',
                      examples: [1.99],
                    }),
                  ),
                  KRW: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in KRW.',
                      examples: [1.99],
                    }),
                  ),
                  NOK: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in NOK.',
                      examples: [1.99],
                    }),
                  ),
                  PLN: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in PLN.',
                      examples: [1.99],
                    }),
                  ),
                  SEK: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in SEK.',
                      examples: [1.99],
                    }),
                  ),
                  USD: Type.Optional(
                    Type.Number({
                      description:
                        'The purchase price of this video in USD. *Required if `buy.active` is true.',
                      examples: [1.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          position: Type.Optional(
            Type.Number({
              description: 'The position of this video in the On Demand collection.',
              examples: [10],
            }),
          ),
          release_year: Type.Optional(
            Type.Number({ description: 'The video release year.', examples: [2018] }),
          ),
          rent: Type.Optional(
            Type.Object({
              price: Type.Optional(
                Type.Object({
                  AUD: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in AUD.',
                      examples: [0.99],
                    }),
                  ),
                  CAD: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in CAD.',
                      examples: [0.99],
                    }),
                  ),
                  CHF: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in CHF.',
                      examples: [0.99],
                    }),
                  ),
                  DKK: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in DKK.',
                      examples: [0.99],
                    }),
                  ),
                  EUR: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in EUR.',
                      examples: [0.99],
                    }),
                  ),
                  GBP: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in GBP.',
                      examples: [0.99],
                    }),
                  ),
                  JPY: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in JPY.',
                      examples: [0.99],
                    }),
                  ),
                  KRW: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in KRW.',
                      examples: [0.99],
                    }),
                  ),
                  NOK: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in NOK.',
                      examples: [0.99],
                    }),
                  ),
                  PLN: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in PLN.',
                      examples: [0.99],
                    }),
                  ),
                  SEK: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in SEK.',
                      examples: [0.99],
                    }),
                  ),
                  USD: Type.Optional(
                    Type.Number({
                      description:
                        'The rental price of this video in USD. *Required if `rent.active` is true.',
                      examples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          type: Type.Union([Type.Literal('extra'), Type.Literal('main'), Type.Literal('trailer')], {
            description: 'The type of video that you are adding to the On Demand page.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    describeRoute({
      operationId: 'delete_video_from_vod',
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a video from an On Demand page',
      tags: ['On Demand\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ondemand_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
  .get(
    '/ondemand/regions',
    describeRoute({
      operationId: 'get_regions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandRegionSchema))),
            },
          },
          description: 'The On Demand regions were returned.',
        },
      },
      summary: 'Get all the On Demand regions',
      tags: ['On Demand\\Regions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/regions/:country',
    describeRoute({
      operationId: 'get_region',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
          description: 'The On Demand region was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such On Demand region exists.',
        },
      },
      summary: 'Get a specific On Demand region',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ country: Type.String({ examples: ['US'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
