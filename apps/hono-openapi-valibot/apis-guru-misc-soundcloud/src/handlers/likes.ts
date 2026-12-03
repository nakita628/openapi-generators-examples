import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestResponse,
  CreatedResponse,
  NotFoundResponse,
  SuccessResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const likesHandler = new Hono()
  .post(
    '/likes/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': SuccessResponse,
        '201': CreatedResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Likes a playlist.',
      tags: ['likes'],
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
    '/likes/playlists/:playlist_id',
    describeRoute({
      responses: { '200': SuccessResponse, '400': BadRequestResponse, '404': NotFoundResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Unlikes a playlist.',
      tags: ['likes'],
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
    '/likes/tracks/:track_id',
    describeRoute({
      responses: {
        '200': SuccessResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Likes a track.',
      tags: ['likes'],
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
    '/likes/tracks/:track_id',
    describeRoute({
      responses: { '200': SuccessResponse, '400': BadRequestResponse, '404': NotFoundResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Unlikes a track.',
      tags: ['likes'],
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
