import { Elysia } from 'elysia'
import {
  ItemScheduleSchema,
  ItemScheduleListSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { SchedulesModel } from './model'

export const schedules = new Elysia()
  .model({
    ItemSchedule: ItemScheduleSchema,
    ItemScheduleList: ItemScheduleListSchema,
    ServiceError: ServiceErrorSchema,
  })
  .get('/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesQuery,
    response: {
      200: SchedulesModel.getSchedulesResponse200,
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description:
        "Returns schedules for a defined set of channels over a requested period.\n\nSchedules are requested in hour blocks and returned grouped by the channel\nthey belong to.\n\nFor example, to load 12 hours of schedules for channels `4343` and `5234`,\non 21/2/2017 starting from 08:00.\n\n```\nchannels=4343,5234\ndate=2017-02-21\nhour=8\nduration=12\n```\n\nPlease remember that `date` and `hour` combined represent a normal datetime, \nso they should be converted to UTC on the client - this will help to avoid \nissues with EPG schedules near midnight.\n\nIf a channel id is passed which doesn't exist then this endpoint will\nreturn an empty schedule list for it. If instead we returned 404,\nthis would invalidate all other channel schedules in the same request\nwhich would be unfriendly for clients presenting these channel schedules.\n",
      operationId: 'getSchedules',
    },
  })
