import { Elysia } from 'elysia'
import {
  GeneralRequestErrorSchema,
  HTTPValidationErrorSchema,
  TimeMachinePointDailyStatsDataSchema,
  TimeMachinePointDailyStatsPrecipitationDataSchema,
  TimeMachinePointDailyStatsTemperatureDataSchema,
  TimeMachinePointDailyStatsWindDataSchema,
  TimeMachineTimeMachineSchema,
  TimeMachineTimeMachineCloudCoverDataSchema,
  TimeMachineTimeMachineHourlyDataSchema,
  TimeMachineTimeMachinePrecipitationDataSchema,
  TimeMachineTimeMachineWindDataSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { TimeMachineModel } from './model'

export const timeMachine = new Elysia()
  .model({
    GeneralRequestError: GeneralRequestErrorSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    TimeMachinePointDailyStatsData: TimeMachinePointDailyStatsDataSchema,
    TimeMachinePointDailyStatsPrecipitationData: TimeMachinePointDailyStatsPrecipitationDataSchema,
    TimeMachinePointDailyStatsTemperatureData: TimeMachinePointDailyStatsTemperatureDataSchema,
    TimeMachinePointDailyStatsWindData: TimeMachinePointDailyStatsWindDataSchema,
    TimeMachineTimeMachine: TimeMachineTimeMachineSchema,
    TimeMachineTimeMachineCloudCoverData: TimeMachineTimeMachineCloudCoverDataSchema,
    TimeMachineTimeMachineHourlyData: TimeMachineTimeMachineHourlyDataSchema,
    TimeMachineTimeMachinePrecipitationData: TimeMachineTimeMachinePrecipitationDataSchema,
    TimeMachineTimeMachineWindData: TimeMachineTimeMachineWindDataSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/time_machine', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimeMachineModel.time_machine_time_machine_getQuery,
    response: {
      200: 'TimeMachineTimeMachine',
      400: 'GeneralRequestError',
      402: 'GeneralRequestError',
      403: 'GeneralRequestError',
      422: 'HTTPValidationError',
      429: 'GeneralRequestError',
    },
    detail: {
      tags: ['Time machine - historical weather'],
      summary: 'Returns weather data for a single location and given day in the past',
      description:
        '## Actual weather data for a single location and day in the past\n\nThe output contains actual weather data for each day up to 8 years in the past, and long-term statistics of selected weather variables aggregated over 40 years.\n\n### Location specification\nThe location of the weather data must be specified. There are two ways to do this:\n1. Specify the GPS coordinates of the location using the parameters `lat` and `lon`.\n2. **OR** specify the name of the place using the parameter `place_id`. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).\n\n*Note: For mountains, it is usually better to specify the `place_id` rather than the `lat` and `lon`. When you use `place_id`, you are guaranteed to receive data for the precise elevation of the peak. When you specify the coordinates, the elevation can be less precise.*\n',
      operationId: 'time_machine_time_machine_get',
      security: [{ APIKeyHeader: [] }],
    },
  })
