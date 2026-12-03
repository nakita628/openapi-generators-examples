import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getNotificationsHandler = new Hono().get(
  '/get_notifications',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              empty: {
                value: {
                  count: 0,
                  disabled: false,
                  next: null,
                  notifications: [],
                  previous: null,
                  success: true,
                },
              },
            },
          },
        },
        description: 'Returns a list of notifications.',
      },
    },
    summary: 'get notifications (the bell icon)',
  }),
  validator(
    'query',
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
