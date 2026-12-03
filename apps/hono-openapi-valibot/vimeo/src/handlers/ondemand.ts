import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(OnDemandGenreSchema)),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(OnDemandGenreSchema) },
          },
        },
        '404': {
          description: 'No such On Demand genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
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
              schema: resolver(v.array(OnDemandPageSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          filter: v.picklist(['country', 'my_region']),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
          sort: v.picklist(['alphabetical', 'date', 'name', 'publish.time', 'videos']),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(OnDemandPageSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(OnDemandPageSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(OnDemandPageSchema) },
          },
        },
        '403': {
          description: "The authenticated user can't edit the On Demand page.",
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          link: v.pipe(
            v.string(),
            v.description("The custom string to use in this On Demand page's Vimeo URL."),
            v.metadata({ examples: ['darbyforever'] }),
          ),
          preorder: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('If set to true, you will enable pre-orders on the On Demand page.'),
                v.metadata({ examples: [true] }),
              ),
              publish_time: v.pipe(
                v.string(),
                v.description(
                  'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                ),
                v.metadata({ examples: ['2017-05-16T15:05:43+00:00'] }),
              ),
            }),
          ),
          publish: v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether to publish the On Demand page.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          publish_when_ready: v.pipe(
            v.boolean(),
            v.description(
              'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
            ),
            v.metadata({ examples: [true] }),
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
            'application/vnd.vimeo.picture+json': { schema: resolver(v.array(PictureSchema)) },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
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
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
        '403': {
          description: "You can't view another user's On Demand page background.",
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or background image exists.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        background_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
        '403': {
          description: "If you are attempting to modify an On Demand page you don't own.",
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or background image exists.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        background_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or background image exists.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        background_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether to make this background the active background.'),
            v.metadata({ examples: [true] }),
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
              schema: resolver(v.array(OnDemandGenreSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(OnDemandGenreSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(OnDemandGenreSchema) },
          },
        },
        '400': {
          description: "You can't add more than two genres to an On Demand page.",
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or genre exists.',
          content: {
            'application/vnd.vimeo.ondemand.genre+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(v.array(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          filter: v.picklist(['extra', 'main', 'trailer']),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          sort: v.picklist(['alphabetical', 'date']),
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
            'application/vnd.vimeo.picture+json': { schema: resolver(v.array(PictureSchema)) },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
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
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
        '403': {
          description: "You can't modify another user's On Demand page.",
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        poster_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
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
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        poster_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          active: v.pipe(
            v.boolean(),
            v.description('Whether to make this picture the active picture.'),
            v.metadata({ examples: [true] }),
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
              schema: resolver(OnDemandPromotionSchema),
            },
          },
        },
        '400': {
          description: 'The filter is invalid.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
        '403': {
          description: "You can't view promotions for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.picklist(['batch', 'default', 'single', 'vip']),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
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
              schema: resolver(OnDemandPromotionSchema),
            },
          },
        },
        '400': {
          description: '* There are errors in the request.\n* The promo code already exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
        '403': {
          description: "You can't create promotions for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes', 'create'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        access_type: v.optional(
          v.pipe(
            v.picklist(['default', 'vip']),
            v.description(
              'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
            ),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description('The promotion code. This field is ignored for batch promotions.'),
            v.metadata({ examples: ['sxsw2018'] }),
          ),
        ),
        discount_type: v.optional(
          v.pipe(
            v.picklist(['free', 'percent']),
            v.description(
              'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
            ),
          ),
        ),
        download: v.pipe(
          v.boolean(),
          v.description(
            'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
          ),
          v.metadata({ examples: [true] }),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
            ),
            v.metadata({ examples: ['1526089920'] }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of a batch promotion. This field is ignored for single promotions.',
            ),
            v.metadata({ examples: ['sxsw'] }),
          ),
        ),
        percent_off: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        product_type: v.optional(
          v.pipe(
            v.picklist(['any', 'buy', 'buy_episode', 'rent', 'rent_episode', 'subscribe']),
            v.description(
              'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
            ),
            v.metadata({ examples: ['1526089920'] }),
          ),
        ),
        stream_period: v.pipe(
          v.picklist([
            '1_week',
            '1_year',
            '24_hour',
            '30_day',
            '3_month',
            '48_hour',
            '6_month',
            '72_hour',
          ]),
          v.description(
            'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
          ),
        ),
        total: v.pipe(
          v.number(),
          v.description(
            'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
          ),
          v.metadata({ examples: [9] }),
        ),
        type: v.pipe(
          v.picklist(['batch', 'single']),
          v.description(
            'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
          ),
        ),
      }),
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
              schema: resolver(OnDemandPromotionSchema),
            },
          },
        },
        '403': {
          description: "You can't view a promotion for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or promotion exists.',
          content: {
            'application/vnd.vimeo.ondemand.promotion+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        promotion_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
        '404': {
          description: 'No such On Demand page or promotion exists.',
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['promo_codes', 'delete'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        promotion_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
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
              schema: resolver(OnDemandPromotionCodeSchema),
            },
          },
        },
        '403': {
          description: "You can't create promotions for an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.promocode+json': {
              schema: resolver(LegacyErrorSchema),
            },
          },
        },
      },
      security: [{ oauth2: ['promo_codes'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        promotion_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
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
              schema: resolver(v.array(OnDemandRegionSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        countries: v.pipe(v.array(v.string()), v.description('An array of country codes.')),
      }),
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
              schema: resolver(v.array(OnDemandRegionSchema)),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          countries: v.pipe(v.array(v.string()), v.description('An array of country codes.')),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such On Demand page or region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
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
              schema: resolver(v.array(OnDemandSeasonSchema)),
            },
          },
        },
        '404': {
          description: 'No such On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.season+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          filter: v.literal('viewable'),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          sort: v.picklist(['date', 'manual']),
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
              schema: resolver(OnDemandSeasonSchema),
            },
          },
        },
        '404': {
          description: 'No such On Demand page or season exists.',
          content: {
            'application/vnd.vimeo.ondemand.season+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        season_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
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
            'application/vnd.vimeo.video+json': { schema: resolver(v.array(VideoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        season_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.literal('viewable'),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          sort: v.picklist(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date']),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(v.array(VideoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          filter: v.picklist([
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
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          sort: v.picklist([
            'date',
            'default',
            'episode',
            'manual',
            'name',
            'purchase_time',
            'release_date',
          ]),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(VideoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(OnDemandVideoSchema) },
          },
        },
        '400': {
          description: "You can't add the video to this On Demand page.",
          content: {
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '403': {
          description: "You can't modify an On Demand page that you don't own.",
          content: {
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        buy: v.optional(
          v.partial(
            v.object({
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in AUD.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CAD.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CHF.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in DKK.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in EUR.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in GBP.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in JPY.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in KRW.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in NOK.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in PLN.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in SEK.'),
                    v.metadata({ examples: [1.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The purchase price of this video in USD. *Required if `buy.active` is true.',
                    ),
                    v.metadata({ examples: [1.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.number(),
            v.description('The position of this video in the On Demand collection.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        release_year: v.optional(
          v.pipe(
            v.number(),
            v.description('The video release year.'),
            v.metadata({ examples: [2018] }),
          ),
        ),
        rent: v.optional(
          v.partial(
            v.object({
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in AUD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CAD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CHF.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in DKK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in EUR.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in GBP.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in JPY.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in KRW.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in NOK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in PLN.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in SEK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The rental price of this video in USD. *Required if `rent.active` is true.',
                    ),
                    v.metadata({ examples: [0.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        type: v.pipe(
          v.picklist(['extra', 'main', 'trailer']),
          v.description('The type of video that you are adding to the On Demand page.'),
        ),
      }),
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
            'application/vnd.vimeo.ondemand.video+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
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
              schema: resolver(v.array(OnDemandRegionSchema)),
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
              schema: resolver(OnDemandRegionSchema),
            },
          },
        },
        '404': {
          description: 'No such On Demand region exists.',
          content: {
            'application/vnd.vimeo.ondemand.region+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ country: v.pipe(v.string(), v.metadata({ examples: ['US'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
