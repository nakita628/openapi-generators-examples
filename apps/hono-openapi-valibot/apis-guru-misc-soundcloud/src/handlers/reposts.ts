import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NotFoundResponse, UnauthorizedResponse } from '../components'

export const repostsHandler = new Hono()
  .post(
    '/reposts/playlists/:playlist_id',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Reposts a playlist as the authenticated user',
      tags: ['reposts'],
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
  .delete(
    '/reposts/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Removes a repost on a playlist as the authenticated user',
      tags: ['reposts'],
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
  .post(
    '/reposts/tracks/:track_id',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Reposts a track as the authenticated user',
      tags: ['reposts'],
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
  .delete(
    '/reposts/tracks/:track_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Removes a repost on a track as the authenticated user',
      tags: ['reposts'],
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
