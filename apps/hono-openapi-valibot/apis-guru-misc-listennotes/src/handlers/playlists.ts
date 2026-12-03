import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PlaylistResponseSchema,
  PlaylistsResponseSchema,
  NotFoundResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    describeRoute({
      description:
        'This endpoint returns same data as listennotes.com/listen under your account.\nYou can use the **page** parameter to do pagination and fetch more playlists.\n',
      operationId: 'getPlaylists',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistsResponseSchema) } },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
          links: {
            paginate: {
              description: 'Pagination through playlists.',
              operationId: 'getPlaylists',
              parameters: { page: '$response.body#/page' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch a list of your playlists.',
      tags: ['Playlist API'],
    }),
    validator(
      'query',
      v.object({
        sort: v.pipe(
          v.optional(
            v.picklist(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a']),
            'recent_added_first',
          ),
          v.metadata({ examples: ['recent_added_first'] }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    validator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:id',
    describeRoute({
      description:
        'A playlist can be an episode list (i.e., all items are episodes) or a podcast list (i.e., all items are podcasts),\nwhich is essentially the same as those created via listennotes.com/listen/.\nThis endpoint fetches a list of items (i.e., episodes or podcasts) in the playlist.\nYou can use the **last_pub_date_ms** parameter to do pagination and fetch more items.\nA playlist can be **public** (discoverable on ListenNotes.com),\n**unlisted** (accessible to anyone who knows the playlist id),\nor **private** (accessible to its owner).\nYou can fetch all playlists created by you, and **public** / **unlisted** playlists created by others.\n',
      operationId: 'getPlaylistById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlaylistResponseSchema) } },
          description: 'OK',
          headers: {
            'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
            'X-ListenAPI-NextBillingDate': {
              $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
            },
            'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
            'X-listenAPI-Latency-Seconds': {
              $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
            },
          },
          links: {
            paginate: {
              description: 'Pagination through playlist items.',
              operationId: 'getPlaylistById',
              parameters: { last_timestamp_ms: '$response.body#/last_timestamp_ms' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: "Fetch a playlist's info and items (i.e., episodes or podcasts).",
      tags: ['Playlist API'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        type: v.pipe(
          v.optional(v.picklist(['episode_list', 'podcast_list']), 'episode_list'),
          v.metadata({ examples: ['episode_list'] }),
        ),
        last_timestamp_ms: v.pipe(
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
          v.metadata({ examples: [0], default: 0 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'recent_added_first',
              'oldest_added_first',
              'recent_published_first',
              'oldest_published_first',
            ]),
            'recent_added_first',
          ),
          v.metadata({ examples: ['recent_added_first'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
