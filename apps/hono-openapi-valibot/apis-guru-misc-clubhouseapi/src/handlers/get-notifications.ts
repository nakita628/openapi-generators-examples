import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
