import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotificationEventConditionSchema,
  PaginationMetaSchema,
  GenericErrorResponseResponse,
} from '../components'

export const notificationEventConditionsHandler = new Hono().get(
  '/notification_event_conditions',
  describeRoute({
    description: 'Returns a list of your notifications events conditions.',
    operationId: 'findNotificationsEventsConditions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(NotificationEventConditionSchema).array(),
                'meta?': PaginationMetaSchema,
              }),
            ),
          },
        },
        description: 'Returns a list of notification event conditions available.',
      },
      default: GenericErrorResponseResponse,
    },
    summary: 'List all Notifications Events Conditions',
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
      'filter[associated_record_type][eq]?': "'account' | 'phone_number'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
