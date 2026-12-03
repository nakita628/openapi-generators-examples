import { Elysia } from 'elysia'
import {
  CardSchema,
  ScheduleAccountUpdaterRequestSchema,
  ScheduleAccountUpdaterResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { ScheduleaccountupdaterModel } from './model'

export const scheduleaccountupdater = new Elysia()
  .model({
    Card: CardSchema,
    ScheduleAccountUpdaterRequest: ScheduleAccountUpdaterRequestSchema,
    ScheduleAccountUpdaterResult: ScheduleAccountUpdaterResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/scheduleAccountUpdater', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScheduleAccountUpdaterRequest',
    response: {
      200: 'ScheduleAccountUpdaterResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Schedule running the Account Updater',
      description:
        'When making the API call, you can submit either the credit card information, or the recurring detail reference and the shopper reference:\n* If the card information is provided, all the sub-fields for `card` are mandatory.\n* If the recurring detail reference is provided, the fields for `shopperReference` and `selectedRecurringDetailReference` are mandatory.',
      operationId: 'post-scheduleAccountUpdater',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
