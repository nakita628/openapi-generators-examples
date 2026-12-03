import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotificationEventSchema,
  PaginationMetaSchema,
  GenericErrorResponseResponse,
} from '../components'

export const notificationEventsHandler = new Hono().get(
  '/notification_events',
  describeRoute({
    description: 'Returns a list of your notifications events.',
    operationId: 'findNotificationsEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(NotificationEventSchema).array(),
                'meta?': PaginationMetaSchema,
              }),
            ),
          },
        },
        description: 'Returns a list of notification events available.',
      },
      default: GenericErrorResponseResponse,
    },
    summary: 'List all Notifications Events',
    tags: ['Notifications'],
  }),
  validator(
    'query',
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
