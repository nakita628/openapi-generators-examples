import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleJobScheduleSchema,
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleTriggerSchema,
  ShuttleJobScheduleTriggerByJobSchema,
  ShuttleJobScheduleTriggerByTimeSchema,
  ShuttleJobScheduleUpdateRequestSchema,
  ShuttleJobSchedulesSchema,
} from '../../components/schemas'
import { ShuttleJobSchedulesModel } from './model'

export const shuttleJobSchedules = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleJobSchedule: ShuttleJobScheduleSchema,
    ShuttleJobScheduleCreateRequest: ShuttleJobScheduleCreateRequestSchema,
    ShuttleJobScheduleTrigger: ShuttleJobScheduleTriggerSchema,
    ShuttleJobScheduleTriggerByJob: ShuttleJobScheduleTriggerByJobSchema,
    ShuttleJobScheduleTriggerByTime: ShuttleJobScheduleTriggerByTimeSchema,
    ShuttleJobScheduleUpdateRequest: ShuttleJobScheduleUpdateRequestSchema,
    ShuttleJobSchedules: ShuttleJobSchedulesSchema,
  })
  .get('/shuttle_job_schedules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleJobSchedulesModel.getShuttleJobSchedulesV20260Query,
    headers: ShuttleJobSchedulesModel.getShuttleJobSchedulesV20260Headers,
    response: {
      200: 'ShuttleJobSchedules',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle job schedules',
      description:
        'Returns a paginated list of schedules for the shuttle job identified by\n`job_id`.',
      operationId: 'get_shuttle_job_schedules_v2026.0',
    },
  })
  .post('/shuttle_job_schedules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttleJobSchedulesModel.postShuttleJobSchedulesV20260Headers,
    body: 'ShuttleJobScheduleCreateRequest',
    response: {
      201: 'ShuttleJobSchedule',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Create shuttle job schedule',
      description:
        "Creates a schedule that starts runs of the shuttle job identified by\n`job_id`. The schedule starts a run either at a wall-clock time or after\nanother job's run meets a condition. Schedules cannot start a run in\n`scan` mode.",
      operationId: 'post_shuttle_job_schedules_v2026.0',
    },
  })
  .get('/shuttle_job_schedules/:shuttle_job_schedule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobSchedulesModel.getShuttleJobSchedulesIdV20260Params,
    headers: ShuttleJobSchedulesModel.getShuttleJobSchedulesIdV20260Headers,
    response: {
      200: 'ShuttleJobSchedule',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Get shuttle job schedule',
      description: 'Retrieves the shuttle job schedule identified by its ID.',
      operationId: 'get_shuttle_job_schedules_id_v2026.0',
    },
  })
  .put('/shuttle_job_schedules/:shuttle_job_schedule_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobSchedulesModel.putShuttleJobSchedulesIdV20260Params,
    headers: ShuttleJobSchedulesModel.putShuttleJobSchedulesIdV20260Headers,
    body: 'ShuttleJobScheduleUpdateRequest',
    response: {
      200: 'ShuttleJobSchedule',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Update shuttle job schedule',
      description:
        'Updates the mutable properties of an existing shuttle job schedule\nidentified by its ID. Only the fields supplied in the request body are\nchanged. The owning job cannot be changed.',
      operationId: 'put_shuttle_job_schedules_id_v2026.0',
    },
  })
  .delete('/shuttle_job_schedules/:shuttle_job_schedule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobSchedulesModel.deleteShuttleJobSchedulesIdV20260Params,
    headers: ShuttleJobSchedulesModel.deleteShuttleJobSchedulesIdV20260Headers,
    response: {
      204: t.Void(),
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Delete shuttle job schedule',
      description:
        'Permanently deletes the shuttle job schedule identified by its ID. This\ndoes not affect runs that have already started.',
      operationId: 'delete_shuttle_job_schedules_id_v2026.0',
    },
  })
