import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TrackListSchema,
  TrackResponseSchema,
  InternalErrorResponse,
  UnauthorizedResponse,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
} from '../components'

export const tracksHandler = new Hono()
  .get(
    '/tracks',
    describeRoute({
      operationId: 'listTracks',
      tags: ['tracks'],
      summary: 'List tracks',
      description:
        'Tracks in the libraries the caller can access, with the extras named in `include`. Tracks whose file is missing are not listed.',
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A page of tracks.',
          content: { 'application/json': { schema: resolver(TrackListSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'sort?': type('string').narrow(
          (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
        ),
        'seed?': type('string').and(/^[A-Za-z0-9_-]{1,64}$/),
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 200')),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 32')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:id',
    describeRoute({
      operationId: 'getTrack',
      tags: ['tracks'],
      summary: 'Get a track',
      description:
        'One track, with the extras named in `include`. A track in a library the caller cannot access, or whose file is missing, answers 404.',
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The track.',
          content: { 'application/json': { schema: resolver(TrackResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 32')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
