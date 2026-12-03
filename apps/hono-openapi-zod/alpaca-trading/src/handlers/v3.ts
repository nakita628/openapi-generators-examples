import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClockRespSchema,
  MarketSchema,
  PublicCalendarRespSchema,
  _400Response,
  _429Response,
  _500Response,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/calendar/:market',
    describeRoute({
      description: 'This endpoint returns the market calendar.',
      operationId: 'Calendar',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PublicCalendarRespSchema) } },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get Market Calendar',
      tags: ['Calendar'],
    }),
    validator('param', z.object({ market: MarketSchema })),
    validator(
      'query',
      z.object({
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        timezone: z.literal('UTC').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/clock',
    describeRoute({
      description:
        "This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc.\n",
      operationId: 'Clock',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClockRespSchema) } },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get Market Clock',
      tags: ['Calendar'],
    }),
    validator(
      'query',
      z.object({
        markets: z.string().exactOptional(),
        time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
