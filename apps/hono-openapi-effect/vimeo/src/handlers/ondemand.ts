import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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

export const ondemandHandler = new Hono()
  .get(
    '/ondemand/genres',
    describeRoute({
      summary: 'Get all On Demand genres',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genres',
      tags: ['On Demand\\Genres'],
      responses: {
        '200': {
          description: 'The On Demand genres were returned.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandGenreSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id',
    describeRoute({
      summary: 'Get a specific On Demand genre',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genre',
      tags: ['On Demand\\Genres'],
      responses: {
        '200': {
          description: 'The On Demand genre was returned.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandGenreSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id/pages',
    describeRoute({
      summary: 'Get all the On Demand pages in a genre',
      description: 'This method returns all the On Demand pages that are in a specific genre.',
      operationId: 'get_genre_vods',
      tags: ['On Demand\\Genres'],
      responses: {
        '200': {
          description: 'The On Demand pages were returned.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literals(['country', 'my_region'])),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'name', 'publish.time', 'videos']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id/pages/:ondemand_id',
    describeRoute({
      summary: 'Get a specific On Demand page in a genre',
      description: 'Check whether a genre contains an On Demand page.',
      operationId: 'get_genre_vod',
      tags: ['On Demand\\Genres'],
      responses: {
        '200': {
          description: 'The On Demand page belongs to the genre.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id',
    describeRoute({
      summary: 'Get a specific On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod',
      tags: ['On Demand\\Essentials'],
      responses: {
        '200': {
          description: 'The On Demand page was returned.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id',
    describeRoute({
      summary: 'Delete a draft of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_draft',
      tags: ['On Demand\\Essentials'],
      responses: {
        '204': { description: 'The page draft was deleted.' },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id',
    describeRoute({
      summary: 'Edit an On Demand page',
      description: 'Enable preorders or publish the page.',
      operationId: 'edit_vod',
      tags: ['On Demand\\Essentials'],
      responses: {
        '200': {
          description: 'The On Demand page was edited.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't edit the On Demand page.",
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "The custom string to use in this On Demand page's Vimeo URL.",
              jsonSchemaExamples: ['darbyforever'],
            }),
          ),
          preorder: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If set to true, you will enable pre-orders on the On Demand page.',
                  jsonSchemaExamples: [true],
                }),
              ),
              publish_time: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                  jsonSchemaExamples: ['2017-05-16T15:05:43+00:00'],
                }),
              ),
            }),
          ),
          publish: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to publish the On Demand page.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }),
          ),
          publish_when_ready: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
              jsonSchemaExamples: [true],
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
      summary: 'Get all the backgrounds of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_backgrounds',
      tags: ['On Demand\\Backgrounds'],
      responses: {
        '200': {
          description: 'The background images were returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/backgrounds',
    describeRoute({
      summary: 'Add a background to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'create_vod_background',
      tags: ['On Demand\\Backgrounds'],
      responses: {
        '200': {
          description: 'The background was created.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      summary: 'Get a specific background of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_background',
      tags: ['On Demand\\Backgrounds'],
      responses: {
        '200': {
          description: 'The background image was returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "You can't view another user's On Demand page background.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or background image exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      summary: 'Remove a background from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_background',
      tags: ['On Demand\\Backgrounds'],
      responses: {
        '204': {
          description: 'The background image was deleted.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "If you are attempting to modify an On Demand page you don't own.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or background image exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      summary: 'Edit a background of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'edit_vod_background',
      tags: ['On Demand\\Backgrounds'],
      responses: {
        '200': {
          description: 'The background was edited.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or background image exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          background_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this background the active background.',
              jsonSchemaExamples: [true],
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
      summary: 'Get all the genres of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genres_by_ondemand_id',
      tags: ['On Demand\\Genres'],
      responses: {
        '200': {
          description: 'The genres were returned.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandGenreSchema))),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    describeRoute({
      summary: 'Check whether an On Demand page belongs to a genre',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_genre_by_ondemand_id',
      tags: ['On Demand\\Genres'],
      responses: {
        '200': {
          description: "The On Demand page's genre was returned.",
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandGenreSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    describeRoute({
      summary: 'Add a genre to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_vod_genre',
      tags: ['On Demand\\Genres'],
      responses: {
        '201': {
          description: 'The genre was added.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandGenreSchema)),
            },
          },
        },
        '400': {
          description: "You can't add more than two genres to an On Demand page.",
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    describeRoute({
      summary: 'Remove a genre from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_genre',
      tags: ['On Demand\\Genres'],
      responses: {
        '204': { description: 'The On Demand genre was deleted.' },
        '400': {
          description: 'The On Demand page must belong to at least one genre.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/likes',
    describeRoute({
      summary: 'Get all the users who have liked a video on an On Demand page',
      description:
        'This method gets all the users who have liked a particular video on an On Demand page.',
      operationId: 'get_vod_likes',
      tags: ['Likes\\Essentials'],
      responses: {
        '200': {
          description: 'The users were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literals(['extra', 'main', 'trailer'])),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures',
    describeRoute({
      summary: 'Get all the posters of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_posters',
      tags: ['On Demand\\Posters'],
      responses: {
        '200': {
          description: 'The posters were returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/pictures',
    describeRoute({
      summary: 'Add a poster to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_vod_poster',
      tags: ['On Demand\\Posters'],
      responses: {
        '201': {
          description: 'The poster was added.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify another user's On Demand page.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    describeRoute({
      summary: 'Get a specific poster of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_poster',
      tags: ['On Demand\\Posters'],
      responses: {
        '200': {
          description: 'The poster was returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          poster_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    describeRoute({
      summary: 'Edit a poster of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'edit_vod_poster',
      tags: ['On Demand\\Posters'],
      responses: {
        '200': {
          description: 'The poster was edited.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          poster_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this picture the active picture.',
              jsonSchemaExamples: [true],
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
      summary: 'Get all the promotions on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_promotions',
      tags: ['On Demand\\Promotions'],
      responses: {
        '200': {
          description: 'The promotions were returned.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPromotionSchema)),
            },
          },
        },
        '400': {
          description: 'The filter is invalid.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "You can't view promotions for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['batch', 'default', 'single', 'vip']),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/promotions',
    describeRoute({
      summary: 'Add a promotion to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'create_vod_promotion',
      tags: ['On Demand\\Promotions'],
      responses: {
        '200': {
          description: 'The promotion was added.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPromotionSchema)),
            },
          },
        },
        '400': {
          description: '* There are errors in the request.\n* The promo code already exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "You can't create promotions for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes', 'create'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_type: Schema.optionalKey(
            Schema.Literals(['default', 'vip']).annotate({
              description:
                'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The promotion code. This field is ignored for batch promotions.',
              jsonSchemaExamples: ['sxsw2018'],
            }),
          ),
          discount_type: Schema.optionalKey(
            Schema.Literals(['free', 'percent']).annotate({
              description:
                'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
            }),
          ),
          download: Schema.Boolean.annotate({
            description:
              'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
            jsonSchemaExamples: [true],
          }),
          end_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
              jsonSchemaExamples: ['1526089920'],
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of a batch promotion. This field is ignored for single promotions.',
              jsonSchemaExamples: ['sxsw'],
            }),
          ),
          percent_off: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
              jsonSchemaExamples: [50],
            }),
          ),
          product_type: Schema.optionalKey(
            Schema.Literals([
              'any',
              'buy',
              'buy_episode',
              'rent',
              'rent_episode',
              'subscribe',
            ]).annotate({
              description:
                'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
              jsonSchemaExamples: ['1526089920'],
            }),
          ),
          stream_period: Schema.Literals([
            '1_week',
            '1_year',
            '24_hour',
            '30_day',
            '3_month',
            '48_hour',
            '6_month',
            '72_hour',
          ]).annotate({
            description:
              'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
          }),
          total: Schema.Number.annotate({
            description:
              'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
            jsonSchemaExamples: [9],
          }),
          type: Schema.Literals(['batch', 'single']).annotate({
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
      summary: 'Get a specific promotion on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_promotion',
      tags: ['On Demand\\Promotions'],
      responses: {
        '200': {
          description: 'The promotion was returned.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPromotionSchema)),
            },
          },
        },
        '403': {
          description: "You can't view a promotion for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or promotion exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          promotion_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id',
    describeRoute({
      summary: 'Remove a promotion from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_promotion',
      tags: ['On Demand\\Promotions'],
      responses: {
        '204': { description: 'The promotion was deleted.' },
        '403': {
          description: "You can't delete a promotion for an On Demand page that you not own.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such On Demand page or promotion exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['promo_codes', 'delete'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          promotion_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id/codes',
    describeRoute({
      summary: 'Get all the codes of a promotion on an On Demand page',
      description: 'This method returns all the codes of a promotion on an On Demand page.',
      operationId: 'get_vod_promotion_codes',
      tags: ['On Demand\\Promotions'],
      responses: {
        '200': {
          description: 'The codes were returned.',
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPromotionCodeSchema)),
            },
          },
        },
        '403': {
          description: "You can't create promotions for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          promotion_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions',
    describeRoute({
      summary: 'Get all the regions of an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_regions',
      tags: ['On Demand\\Regions'],
      responses: {
        '200': {
          description: 'The regions were returned.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema))),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/regions',
    describeRoute({
      summary: 'Add a list of regions to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'set_vod_regions',
      tags: ['On Demand\\Regions'],
      responses: {
        '200': {
          description: 'The list of regions was set.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countries: Schema.Array(Schema.String).annotate({
            description: 'An array of country codes.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/regions',
    describeRoute({
      summary: 'Remove a list of regions from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_regions',
      tags: ['On Demand\\Regions'],
      responses: {
        '200': {
          description: 'The On Demand regions were deleted.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema))),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'An array of country codes.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions/:country',
    describeRoute({
      summary: 'Get a specific region of an On Demand page',
      description: 'Checks whether an On Demand page belongs to a region.',
      operationId: 'get_vod_region',
      tags: ['On Demand\\Regions'],
      responses: {
        '200': {
          description: "The On Demand page's region was returned.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/regions/:country',
    describeRoute({
      summary: 'Add a specific region to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_vod_region',
      tags: ['On Demand\\Regions'],
      responses: {
        '201': {
          description: 'The region was added.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/regions/:country',
    describeRoute({
      summary: 'Remove a specific region from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_vod_region',
      tags: ['On Demand\\Regions'],
      responses: {
        '204': { description: 'The On Demand region was deleted.' },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons',
    describeRoute({
      summary: 'Get all the seasons on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_seasons',
      tags: ['On Demand\\Seasons'],
      responses: {
        '200': {
          description: 'The seasons were returned.',
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandSeasonSchema))),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('viewable')),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['date', 'manual'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id',
    describeRoute({
      summary: 'Get a specific season on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_season',
      tags: ['On Demand\\Seasons'],
      responses: {
        '200': {
          description: 'The season was returned.',
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandSeasonSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or season exists.',
          content: {
            'application/vnd.vimeo.ondemand.season+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          season_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id/videos',
    describeRoute({
      summary: 'Get all the videos in a season on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_season_videos',
      tags: ['On Demand\\Seasons'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          season_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Literal('viewable')),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/videos',
    describeRoute({
      summary: 'Get all the videos on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_videos',
      tags: ['On Demand\\Videos'],
      responses: {
        '200': {
          description: '* The videos were returned.\n* The videos were returned.',
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(
            Schema.Literals([
              'all',
              'buy',
              'expiring_soon',
              'extra',
              'main',
              'main.viewable',
              'rent',
              'trailer',
              'unwatched',
              'viewable',
              'watched',
            ]),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'date',
              'default',
              'episode',
              'manual',
              'name',
              'purchase_time',
              'release_date',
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
      summary: 'Get a specific video on an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'get_vod_video',
      tags: ['On Demand\\Videos'],
      responses: {
        '200': {
          description: 'The video is on the On Demand page.',
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    describeRoute({
      summary: 'Add a video to an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'add_video_to_vod',
      tags: ['On Demand\\Videos'],
      responses: {
        '200': {
          description: 'The video was added.',
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandVideoSchema)),
            },
          },
        },
        '400': {
          description: "You can't add the video to this On Demand page.",
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buy: Schema.optionalKey(
            Schema.Struct({
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in AUD.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CAD.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CHF.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in DKK.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in EUR.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in GBP.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in JPY.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in KRW.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in NOK.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in PLN.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in SEK.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The purchase price of this video in USD. *Required if `buy.active` is true.',
                      jsonSchemaExamples: [1.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          position: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The position of this video in the On Demand collection.',
              jsonSchemaExamples: [10],
            }),
          ),
          release_year: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The video release year.',
              jsonSchemaExamples: [2018],
            }),
          ),
          rent: Schema.optionalKey(
            Schema.Struct({
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in AUD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CAD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CHF.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in DKK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in EUR.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in GBP.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in JPY.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in KRW.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in NOK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in PLN.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in SEK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The rental price of this video in USD. *Required if `rent.active` is true.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          type: Schema.Literals(['extra', 'main', 'trailer']).annotate({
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
      summary: 'Remove a video from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'delete_video_from_vod',
      tags: ['On Demand\\Videos'],
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ondemand_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [61326] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/regions',
    describeRoute({
      summary: 'Get all the On Demand regions',
      description: 'Information about this method appears below.',
      operationId: 'get_regions',
      tags: ['On Demand\\Regions'],
      responses: {
        '200': {
          description: 'The On Demand regions were returned.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandRegionSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/regions/:country',
    describeRoute({
      summary: 'Get a specific On Demand region',
      description: 'Information about this method appears below.',
      operationId: 'get_region',
      tags: ['On Demand\\Regions'],
      responses: {
        '200': {
          description: 'The On Demand region was returned.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandRegionSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ country: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
