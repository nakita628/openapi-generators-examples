import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  TimePeriodBaseSchema,
  TimePeriodCompactSchema,
} from '../../components/schemas'
import { TimePeriodsModel } from './model'

export const timePeriods = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    TimePeriodBase: TimePeriodBaseSchema,
    TimePeriodCompact: TimePeriodCompactSchema,
  })
  .get('/time_periods/:time_period_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimePeriodsModel.getTimePeriodParams,
    query: TimePeriodsModel.getTimePeriodQuery,
    response: {
      200: TimePeriodsModel.getTimePeriodResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time periods'],
      summary: 'Get a time period',
      description: 'Returns the full record for a single time period.',
      operationId: 'getTimePeriod',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/time_periods', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimePeriodsModel.getTimePeriodsQuery,
    response: {
      200: TimePeriodsModel.getTimePeriodsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time periods'],
      summary: 'Get time periods',
      description: 'Returns compact time period records.',
      operationId: 'getTimePeriods',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
