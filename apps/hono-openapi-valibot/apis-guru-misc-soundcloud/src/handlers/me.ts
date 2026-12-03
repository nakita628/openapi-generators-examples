import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActivitiesResponse,
  CompleteUserResponse,
  ConnectionResponse,
  ConnectionsResponse,
  NotFoundResponse,
  PlaylistResponse,
  PlaylistsArrayResponse,
  SuccessfulResponse,
  TrackResponse,
  TracksResponse,
  TracksListResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
  UserResponse,
  UsersResponse,
} from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      responses: { '200': CompleteUserResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Returns the authenticated user’s information.',
      tags: ['me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/activities',
    describeRoute({
      responses: { '200': ActivitiesResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: "Returns the authenticated user's activities.",
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        access: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/activities/all/own',
    describeRoute({
      responses: { '200': ActivitiesResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: "Recent the authenticated user's activities.",
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        access: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/activities/tracks',
    describeRoute({
      responses: { '200': ActivitiesResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: "Returns the authenticated user's recent track related activities.",
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        access: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/connections',
    describeRoute({
      responses: { '200': ConnectionsResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: "Returns a list of the authenticated user's connected social accounts.",
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/connections/:connection_id',
    describeRoute({
      responses: {
        '200': ConnectionResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: "Returns the authenticated user's connected social account.",
      tags: ['me'],
    }),
    validator(
      'param',
      v.object({
        connection_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/favorites/ids',
    describeRoute({
      deprecated: true,
      responses: {
        '200': { description: 'Success' },
        '404': { description: 'The user could not be found' },
      },
      security: [{ AuthHeader: [] }],
      summary:
        "Returns user’s favorites ids. (use /me/likes/tracks instead to fetch the authenticated user's likes)",
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/followers',
    describeRoute({
      responses: { '200': UsersResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Returns a list of users who are following the authenticated user.',
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/followers/:follower_id',
    describeRoute({
      deprecated: true,
      responses: { '200': UserResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary:
        'Returns a user who is following the authenticated user. (use /users/{user_id} instead, to fetch the user details)',
      tags: ['me'],
    }),
    validator(
      'param',
      v.object({
        follower_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/followings',
    describeRoute({
      responses: { '200': UsersResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Returns a list of users who are followed by the authenticated user.',
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/followings/tracks',
    describeRoute({
      responses: { '200': TracksListResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Returns a list of recent tracks from users followed by the authenticated user.',
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        access: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/followings/:user_id',
    describeRoute({
      deprecated: true,
      responses: { '200': UserResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ AuthHeader: [] }],
      summary:
        'Returns a user who is followed by the authenticated user. (use /users/{user_id} instead, to fetch the user details)',
      tags: ['me'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/followings/:user_id',
    describeRoute({
      responses: {
        '200': SuccessfulResponse,
        '201': UserResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Follows a user.',
      tags: ['me'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/followings/:user_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { '200': { $ref: '#/components/examples/OK' } },
            },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Deletes a user who is followed by the authenticated user.',
      tags: ['me'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/likes/tracks',
    describeRoute({
      responses: { '200': TracksResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Returns a list of favorited or liked tracks of the authenticated user.',
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/playlists',
    describeRoute({
      description: 'Returns playlist info, playlist tracks and tracks owner info.',
      responses: {
        '200': PlaylistsArrayResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Returns user’s playlists (sets).',
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/playlists/:playlist_id',
    describeRoute({
      deprecated: true,
      responses: { '200': PlaylistResponse },
      security: [{ AuthHeader: [] }],
      summary:
        'Returns playlist. (use /playlists/{playlist_id} instead, to fetch the playlist details)',
      tags: ['me'],
    }),
    validator(
      'param',
      v.object({
        playlist_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/tracks',
    describeRoute({
      responses: { '200': TracksResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [] }],
      summary: "Returns a list of user's tracks.",
      tags: ['me'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        linked_partitioning: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/tracks/:track_id',
    describeRoute({
      deprecated: true,
      responses: { '200': TrackResponse },
      security: [{ AuthHeader: [] }],
      summary:
        'Returns a specified track. (use /tracks/{track_id} instead, to fetch the track details)',
      tags: ['me'],
    }),
    validator(
      'param',
      v.object({
        track_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
