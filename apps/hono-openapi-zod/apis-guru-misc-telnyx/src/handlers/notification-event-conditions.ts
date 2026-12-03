import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z.array(NotificationEventConditionSchema).exactOptional(),
                meta: PaginationMetaSchema.exactOptional(),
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[associated_record_type][eq]': z
        .enum(['account', 'phone_number'])
        .meta({ examples: ['phone_number'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
