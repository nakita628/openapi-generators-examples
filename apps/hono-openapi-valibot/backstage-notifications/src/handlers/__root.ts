import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotificationSeveritySchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  ListNotificationsResponseSchema,
  ErrorResponseResponse,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      operationId: 'ListNotificationsLegacy',
      deprecated: true,
      description: 'Deprecated alias for `GET /notifications`.',
      responses: {
        '200': {
          description: 'A page of notifications for the current user.',
          content: { 'application/json': { schema: resolver(ListNotificationsResponseSchema) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          orderField: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'One or more "field,direction" pairs, given as a single string or an array of strings.',
            ),
          ),
          topic: v.string(),
          search: v.string(),
          read: v.picklist(['true', 'false']),
          saved: v.picklist(['true', 'false']),
          createdAfter: v.string(),
          minimumSeverity: NotificationSeveritySchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      operationId: 'CreateNotificationsLegacy',
      deprecated: true,
      description: 'Deprecated alias for `POST /notifications`.',
      responses: {
        '200': {
          description: 'The notifications that were created.',
          content: { 'application/json': { schema: resolver(v.array(NotificationSchema)) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', NotificationSendOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
