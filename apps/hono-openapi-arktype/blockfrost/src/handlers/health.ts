import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { _400Response, _403Response, _418Response, _429Response, _500Response } from '../components'

export const healthHandler = new Hono()
  .get(
    '/health',
    describeRoute({
      tags: ['Health'],
      summary: 'Backend health status',
      security: [],
      description:
        'Return backend status as a boolean. Your application should handle situations when backend for the given chain is unavailable.\n',
      responses: {
        '200': {
          description: 'Return the boolean indicating the health of the backend.',
          content: { 'application/json': { schema: resolver(type({ is_healthy: 'boolean' })) } },
        },
        '400': _400Response,
        '403': _403Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/clock',
    describeRoute({
      tags: ['Health'],
      summary: 'Current backend time',
      description:
        'This endpoint provides the current UNIX time. Your application might\nuse this to verify if the client clock is not out of sync.\n',
      responses: {
        '200': {
          description: 'Return the current UNIX time in milliseconds.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  server_time: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                }),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
