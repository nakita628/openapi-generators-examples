import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        q: z.string(),
        access: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        secret_token: z.string().exactOptional(),
        access: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          )
          .exactOptional(),
      }),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        secret_token: z.string().exactOptional(),
        access: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['playable', 'preview', 'blocked'])),
          )
          .exactOptional(),
        linked_partitioning: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
