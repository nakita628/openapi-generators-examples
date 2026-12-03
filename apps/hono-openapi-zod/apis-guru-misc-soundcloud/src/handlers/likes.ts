import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        playlist_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        track_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
