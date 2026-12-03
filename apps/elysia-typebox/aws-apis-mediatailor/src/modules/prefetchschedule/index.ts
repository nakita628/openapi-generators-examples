import { Elysia } from 'elysia'
import {
  AvailMatchingCriteriaSchema,
  CreatePrefetchScheduleResponseSchema,
  DeletePrefetchScheduleResponseSchema,
  GetPrefetchScheduleResponseSchema,
  ListPrefetchSchedulesResponseSchema,
  OperatorSchema,
  PrefetchConsumptionSchema,
  PrefetchRetrievalSchema,
  PrefetchScheduleSchema,
  ListOfAvailMatchingCriteriaSchema,
  ListOfPrefetchScheduleSchema,
  MapOfStringSchema,
  StringSchema,
  TimestampUnixSchema,
} from '../../components/schemas'
import { PrefetchscheduleModel } from './model'

export const prefetchschedule = new Elysia()
  .model({
    AvailMatchingCriteria: AvailMatchingCriteriaSchema,
    CreatePrefetchScheduleResponse: CreatePrefetchScheduleResponseSchema,
    DeletePrefetchScheduleResponse: DeletePrefetchScheduleResponseSchema,
    GetPrefetchScheduleResponse: GetPrefetchScheduleResponseSchema,
    ListPrefetchSchedulesResponse: ListPrefetchSchedulesResponseSchema,
    Operator: OperatorSchema,
    PrefetchConsumption: PrefetchConsumptionSchema,
    PrefetchRetrieval: PrefetchRetrievalSchema,
    PrefetchSchedule: PrefetchScheduleSchema,
    ListOfAvailMatchingCriteria: ListOfAvailMatchingCriteriaSchema,
    ListOfPrefetchSchedule: ListOfPrefetchScheduleSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
    TimestampUnix: TimestampUnixSchema,
  })
  .get('/prefetchSchedule/:PlaybackConfigurationName/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PrefetchscheduleModel.GetPrefetchScheduleParams,
    headers: PrefetchscheduleModel.GetPrefetchScheduleHeaders,
    response: { 200: 'GetPrefetchScheduleResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'GetPrefetchSchedule',
    },
  })
  .post('/prefetchSchedule/:PlaybackConfigurationName/:Name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PrefetchscheduleModel.CreatePrefetchScheduleParams,
    headers: PrefetchscheduleModel.CreatePrefetchScheduleHeaders,
    body: PrefetchscheduleModel.CreatePrefetchScheduleBody,
    response: { 200: 'CreatePrefetchScheduleResponse' },
    detail: {
      tags: [],
      description:
        'Creates a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'CreatePrefetchSchedule',
    },
  })
  .delete('/prefetchSchedule/:PlaybackConfigurationName/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PrefetchscheduleModel.DeletePrefetchScheduleParams,
    headers: PrefetchscheduleModel.DeletePrefetchScheduleHeaders,
    response: { 204: 'DeletePrefetchScheduleResponse' },
    detail: {
      tags: [],
      description:
        'Deletes a prefetch schedule for a specific playback configuration. If you call <code>DeletePrefetchSchedule</code> on an expired prefetch schedule, MediaTailor returns an HTTP 404 status code. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'DeletePrefetchSchedule',
    },
  })
  .post('/prefetchSchedule/:PlaybackConfigurationName', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: PrefetchscheduleModel.ListPrefetchSchedulesParams,
    query: PrefetchscheduleModel.ListPrefetchSchedulesQuery,
    headers: PrefetchscheduleModel.ListPrefetchSchedulesHeaders,
    body: PrefetchscheduleModel.ListPrefetchSchedulesBody,
    response: { 200: 'ListPrefetchSchedulesResponse' },
    detail: {
      tags: [],
      description: 'Lists the prefetch schedules for a playback configuration.',
      operationId: 'ListPrefetchSchedules',
    },
  })
