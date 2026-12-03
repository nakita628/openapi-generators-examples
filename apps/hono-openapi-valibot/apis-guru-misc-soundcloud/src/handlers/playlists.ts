import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateUpdatePlaylistRequestSchema,
  BadRequestResponse,
  LegacyPlaylistResponse,
  MetaUsersResponse,
  NotFoundResponse,
  PlaylistResponse,
  PlaylistsResponse,
  TracksResponse,
  UnauthorizedResponse,
} from '../components'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    describeRoute({
      responses: {
        '200': PlaylistsResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Performs a playlist search based on a query',
      tags: ['search'],
    }),
    validator(
      'query',
      v.object({
        q: v.string(),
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
  .post(
    '/playlists',
    describeRoute({
      responses: {
        '201': LegacyPlaylistResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Creates a playlist.',
      tags: ['playlists'],
    }),
    validator('json', CreateUpdatePlaylistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': PlaylistResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Returns a playlist.',
      tags: ['playlists'],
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
    validator(
      'query',
      v.partial(
        v.object({
          secret_token: v.string(),
          access: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': LegacyPlaylistResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Updates a playlist.',
      tags: ['playlists'],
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
    validator('json', CreateUpdatePlaylistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/playlists/:playlist_id',
    describeRoute({
      responses: { '200': { description: 'Success' }, '404': NotFoundResponse },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Deletes a playlist.',
      tags: ['playlists'],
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
    '/playlists/:playlist_id/reposters',
    describeRoute({
      responses: { '200': MetaUsersResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: "Returns a collection of playlist's reposters.",
      tags: ['playlists'],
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
    '/playlists/:playlist_id/tracks',
    describeRoute({
      responses: { '200': TracksResponse, '400': BadRequestResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Returns tracks under a playlist.',
      tags: ['playlists'],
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
    validator(
      'query',
      v.partial(
        v.object({
          secret_token: v.string(),
          access: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['playable', 'preview', 'blocked'])),
          ),
          linked_partitioning: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
