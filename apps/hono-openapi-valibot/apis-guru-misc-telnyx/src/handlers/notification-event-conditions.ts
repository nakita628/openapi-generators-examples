import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.array(NotificationEventConditionSchema),
                  meta: PaginationMetaSchema,
                }),
              ),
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
    v.object({
      'page[number]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      'page[size]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      'filter[associated_record_type][eq]': v.optional(
        v.pipe(v.picklist(['account', 'phone_number']), v.metadata({ examples: ['phone_number'] })),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
