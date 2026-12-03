import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ScheduleAccountUpdaterRequestSchema,
  ScheduleAccountUpdaterResultSchema,
  ServiceErrorSchema,
} from '../components'

export const scheduleAccountUpdaterHandler = new Hono().post(
  '/scheduleAccountUpdater',
  describeRoute({
    tags: ['General'],
    summary: 'Schedule running the Account Updater',
    description:
      'When making the API call, you can submit either the credit card information, or the recurring detail reference and the shopper reference:\n* If the card information is provided, all the sub-fields for `card` are mandatory.\n* If the recurring detail reference is provided, the fields for `shopperReference` and `selectedRecurringDetailReference` are mandatory.',
    operationId: 'post-scheduleAccountUpdater',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(ScheduleAccountUpdaterResultSchema),
            examples: {
              scheduleAccountUpdaterWithCardData: {
                $ref: '#/components/examples/post-scheduleAccountUpdater-scheduleAccountUpdaterWithCardData-200',
              },
              scheduleAccountUpdaterWithTokenData: {
                $ref: '#/components/examples/post-scheduleAccountUpdater-scheduleAccountUpdaterWithTokenData-200',
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(ServiceErrorSchema),
            examples: {
              scheduleAccountUpdaterWithTokenData: {
                $ref: '#/components/examples/post-scheduleAccountUpdater-scheduleAccountUpdaterWithTokenData-422',
              },
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', ScheduleAccountUpdaterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
