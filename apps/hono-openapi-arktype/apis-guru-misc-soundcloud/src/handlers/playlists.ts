import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        q: 'string',
        'access?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'playable' | 'preview' | 'blocked'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'secret_token?': 'string',
        'access?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'playable' | 'preview' | 'blocked'").array(),
        ),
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
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'secret_token?': 'string',
        'access?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'playable' | 'preview' | 'blocked'").array(),
        ),
        'linked_partitioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
