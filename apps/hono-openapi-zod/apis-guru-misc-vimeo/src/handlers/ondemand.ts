import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      operationId: 'get_vod_genres',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': {
              schema: resolver(z.array(OnDemandGenreSchema)),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(OnDemandGenreSchema) },
          },
          description: 'The On Demand genre was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand genre exists.',
        },
      },
      summary: 'Get a specific On Demand genre',
      tags: ['On Demand\\Genres'],
    }),
    validator('param', z.object({ genre_id: z.string().meta({ examples: ['animation'] }) })),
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
              schema: resolver(z.array(OnDemandPageSchema)),
            },
          },
          description: 'The On Demand pages were returned.',
        },
      },
      summary: 'Get all the On Demand pages in a genre',
      tags: ['On Demand\\Genres'],
    }),
    validator('param', z.object({ genre_id: z.string().meta({ examples: ['animation'] }) })),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['country', 'my_region']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'name', 'publish.time', 'videos']).exactOptional(),
      }),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(OnDemandPageSchema) },
          },
          description: 'The On Demand page belongs to the genre.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page or genre exists.',
        },
      },
      summary: 'Get a specific On Demand page in a genre',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(OnDemandPageSchema) },
          },
          description: 'The On Demand page was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get a specific On Demand page',
      tags: ['On Demand\\Essentials'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(OnDemandPageSchema) },
          },
          description: 'The On Demand page was edited.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "The authenticated user can't edit the On Demand page.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'json',
      z.object({
        link: z
          .string()
          .meta({
            description: "The custom string to use in this On Demand page's Vimeo URL.",
            examples: ['darbyforever'],
          })
          .exactOptional(),
        preorder: z
          .object({
            active: z
              .boolean()
              .meta({
                description: 'If set to true, you will enable pre-orders on the On Demand page.',
                examples: ['true'],
              })
              .exactOptional(),
            publish_time: z
              .string()
              .meta({
                description:
                  'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                examples: ['2017-05-16T15:05:43+00:00'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        publish: z
          .object({
            active: z
              .boolean()
              .meta({ description: 'Whether to publish the On Demand page.', examples: ['true'] })
              .exactOptional(),
          })
          .exactOptional(),
        publish_when_ready: z
          .boolean()
          .meta({
            description:
              'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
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
            'application/vnd.vimeo.picture+json': { schema: resolver(z.array(PictureSchema)) },
          },
          description: 'The background images were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the backgrounds of an On Demand page',
      tags: ['On Demand\\Backgrounds'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/backgrounds',
    describeRoute({
      operationId: 'create_vod_background',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The background was created.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      operationId: 'get_vod_background',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The background image was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't view another user's On Demand page background.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page or background image exists.',
        },
      },
      summary: 'Get a specific background of an On Demand page',
      tags: ['On Demand\\Backgrounds'],
    }),
    validator(
      'param',
      z.object({
        background_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      operationId: 'delete_vod_background',
      responses: {
        '204': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The background image was deleted.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "If you are attempting to modify an On Demand page you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        background_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    describeRoute({
      operationId: 'edit_vod_background',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The background was edited.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        background_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description: 'Whether to make this background the active background.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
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
              schema: resolver(z.array(OnDemandGenreSchema)),
            },
          },
          description: 'The genres were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the genres of an On Demand page',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(OnDemandGenreSchema) },
          },
          description: "The On Demand page's genre was returned.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page or genre exists.',
        },
      },
      summary: 'Check whether an On Demand page belongs to a genre',
      tags: ['On Demand\\Genres'],
    }),
    validator(
      'param',
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(OnDemandGenreSchema) },
          },
          description: 'The genre was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't add more than two genres to an On Demand page.",
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'The On Demand page must belong to at least one genre.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        genre_id: z.string().meta({ examples: ['animation'] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(z.array(UserSchema)) } },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the users who have liked a video on an On Demand page',
      tags: ['Likes\\Essentials'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['extra', 'main', 'trailer']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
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
            'application/vnd.vimeo.picture+json': { schema: resolver(z.array(PictureSchema)) },
          },
          description: 'The posters were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the posters of an On Demand page',
      tags: ['On Demand\\Posters'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/pictures',
    describeRoute({
      operationId: 'add_vod_poster',
      responses: {
        '201': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The poster was added.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    describeRoute({
      operationId: 'get_vod_poster',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The poster was returned.',
        },
      },
      summary: 'Get a specific poster of an On Demand page',
      tags: ['On Demand\\Posters'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        poster_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    describeRoute({
      operationId: 'edit_vod_poster',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The poster was edited.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a poster of an On Demand page',
      tags: ['On Demand\\Posters'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        poster_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
    ),
    validator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description: 'Whether to make this picture the active picture.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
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
              schema: resolver(OnDemandPromotionSchema),
            },
          },
          description: 'The promotions were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
          description: 'The filter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
          description: "You can't view promotions for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'query',
      z.object({
        filter: z.enum(['batch', 'default', 'single', 'vip']),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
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
              schema: resolver(OnDemandPromotionSchema),
            },
          },
          description: 'The promotion was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
          description: '* There are errors in the request.\n* The promo code already exists.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
          description: "You can't create promotions for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'json',
      z.object({
        access_type: z
          .enum(['default', 'vip'])
          .meta({
            description:
              'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
          })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description: 'The promotion code. This field is ignored for batch promotions.',
            examples: ['sxsw2018'],
          })
          .exactOptional(),
        discount_type: z
          .enum(['free', 'percent'])
          .meta({
            description:
              'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
          })
          .exactOptional(),
        download: z
          .boolean()
          .meta({
            description:
              'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
            examples: ['true'],
          }),
        end_time: z
          .string()
          .meta({
            description:
              "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
            examples: ['1526089920'],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'The description of a batch promotion. This field is ignored for single promotions.',
            examples: ['sxsw'],
          })
          .exactOptional(),
        percent_off: z
          .number()
          .meta({
            description:
              'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
            examples: [50],
          })
          .exactOptional(),
        product_type: z
          .enum(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe'])
          .meta({
            description:
              'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
          })
          .exactOptional(),
        start_time: z
          .string()
          .meta({
            description:
              "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
            examples: ['1526089920'],
          })
          .exactOptional(),
        stream_period: z
          .enum([
            '1_week',
            '1_year',
            '24_hour',
            '30_day',
            '3_month',
            '48_hour',
            '6_month',
            '72_hour',
          ])
          .meta({
            description:
              'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
          }),
        total: z
          .number()
          .meta({
            description:
              'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
            examples: [9],
          }),
        type: z
          .enum(['batch', 'single'])
          .meta({
            description:
              'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
          }),
      }),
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
              schema: resolver(OnDemandPromotionSchema),
            },
          },
          description: 'The promotion was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
          description: "You can't view a promotion for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        promotion_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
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
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: "You can't delete a promotion for an On Demand page that you not own.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such On Demand page or promotion exists.',
        },
      },
      security: [{ oauth2: ['promo_codes', 'delete'] }],
      summary: 'Remove a promotion from an On Demand page',
      tags: ['On Demand\\Promotions'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        promotion_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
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
              schema: resolver(OnDemandPromotionCodeSchema),
            },
          },
          description: 'The codes were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
          description: "You can't create promotions for an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(LegacyErrorSchema),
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        promotion_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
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
              schema: resolver(z.array(OnDemandRegionSchema)),
            },
          },
          description: 'The regions were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the regions of an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
          description: 'The list of regions was set.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'json',
      z.object({
        countries: z.array(z.string()).meta({ description: 'An array of country codes.' }),
      }),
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
              schema: resolver(z.array(OnDemandRegionSchema)),
            },
          },
          description: 'The On Demand regions were deleted.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'json',
      z.object({
        countries: z
          .array(z.string())
          .meta({ description: 'An array of country codes.' })
          .exactOptional(),
      }),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
          description: "The On Demand page's region was returned.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page or region exists.',
        },
      },
      summary: 'Get a specific region of an On Demand page',
      tags: ['On Demand\\Regions'],
    }),
    validator(
      'param',
      z.object({
        country: z.string().meta({ examples: ['US'] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
          description: 'The region was added.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        country: z.string().meta({ examples: ['US'] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't modify an On Demand page that you don't own.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        country: z.string().meta({ examples: ['US'] }),
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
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
              schema: resolver(z.array(OnDemandSeasonSchema)),
            },
          },
          description: 'The seasons were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.season+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page exists.',
        },
      },
      summary: 'Get all the seasons on an On Demand page',
      tags: ['On Demand\\Seasons'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('viewable').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['date', 'manual']).exactOptional(),
      }),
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
              schema: resolver(OnDemandSeasonSchema),
            },
          },
          description: 'The season was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.season+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand page or season exists.',
        },
      },
      summary: 'Get a specific season on an On Demand page',
      tags: ['On Demand\\Seasons'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        season_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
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
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
          description: 'The videos were returned.',
        },
      },
      summary: 'Get all the videos in a season on an On Demand page',
      tags: ['On Demand\\Seasons'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        season_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
    ),
    validator(
      'query',
      z.object({
        filter: z.literal('viewable').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date'])
          .exactOptional(),
      }),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
          description: '* The videos were returned.\n* The videos were returned.',
        },
      },
      summary: 'Get all the videos on an On Demand page',
      tags: ['On Demand\\Videos'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
      }),
    ),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z
          .enum([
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
          ])
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['date', 'default', 'episode', 'manual', 'name', 'purchase_time', 'release_date'])
          .exactOptional(),
      }),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(VideoSchema) },
          },
          description: 'The video is on the On Demand page.',
        },
      },
      summary: 'Get a specific video on an On Demand page',
      tags: ['On Demand\\Videos'],
    }),
    validator(
      'param',
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(OnDemandVideoSchema) },
          },
          description: 'The video was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You can't add the video to this On Demand page.",
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
    ),
    validator(
      'json',
      z.object({
        buy: z
          .object({
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in AUD.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CAD.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CHF.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in DKK.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in EUR.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in GBP.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in JPY.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in KRW.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in NOK.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in PLN.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in SEK.',
                    examples: [1.99],
                  })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The purchase price of this video in USD. *Required if `buy.active` is true.',
                    examples: [1.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        position: z
          .number()
          .meta({
            description: 'The position of this video in the On Demand collection.',
            examples: [10],
          })
          .exactOptional(),
        release_year: z
          .number()
          .meta({ description: 'The video release year.', examples: [2018] })
          .exactOptional(),
        rent: z
          .object({
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({ description: 'The rental price of this video in AUD.', examples: [0.99] })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({ description: 'The rental price of this video in CAD.', examples: [0.99] })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({ description: 'The rental price of this video in CHF.', examples: [0.99] })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({ description: 'The rental price of this video in DKK.', examples: [0.99] })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({ description: 'The rental price of this video in EUR.', examples: [0.99] })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({ description: 'The rental price of this video in GBP.', examples: [0.99] })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({ description: 'The rental price of this video in JPY.', examples: [0.99] })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({ description: 'The rental price of this video in KRW.', examples: [0.99] })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({ description: 'The rental price of this video in NOK.', examples: [0.99] })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({ description: 'The rental price of this video in PLN.', examples: [0.99] })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({ description: 'The rental price of this video in SEK.', examples: [0.99] })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The rental price of this video in USD. *Required if `rent.active` is true.',
                    examples: [0.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .enum(['extra', 'main', 'trailer'])
          .meta({ description: 'The type of video that you are adding to the On Demand page.' }),
      }),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(LegacyErrorSchema) },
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
      z.object({
        ondemand_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [61326] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
      }),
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
              schema: resolver(z.array(OnDemandRegionSchema)),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
          description: 'The On Demand region was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such On Demand region exists.',
        },
      },
      summary: 'Get a specific On Demand region',
      tags: ['On Demand\\Regions'],
    }),
    validator('param', z.object({ country: z.string().meta({ examples: ['US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
