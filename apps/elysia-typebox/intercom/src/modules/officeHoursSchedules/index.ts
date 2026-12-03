import { Elysia } from 'elysia'
import {
  CreateOfficeHoursExceptionRequestSchema,
  CreateOfficeHoursScheduleRequestSchema,
  ErrorSchema,
  OfficeHoursExceptionSchema,
  OfficeHoursExceptionListSchema,
  OfficeHoursScheduleSchema,
  OfficeHoursScheduleListSchema,
  OfficeHoursTimeIntervalSchema,
  UpdateOfficeHoursExceptionRequestSchema,
  UpdateOfficeHoursScheduleRequestSchema,
} from '../../components/schemas'
import { OfficeHoursSchedulesModel } from './model'

export const officeHoursSchedules = new Elysia()
  .model({
    CreateOfficeHoursExceptionRequest: CreateOfficeHoursExceptionRequestSchema,
    CreateOfficeHoursScheduleRequest: CreateOfficeHoursScheduleRequestSchema,
    Error: ErrorSchema,
    OfficeHoursException: OfficeHoursExceptionSchema,
    OfficeHoursExceptionList: OfficeHoursExceptionListSchema,
    OfficeHoursSchedule: OfficeHoursScheduleSchema,
    OfficeHoursScheduleList: OfficeHoursScheduleListSchema,
    OfficeHoursTimeInterval: OfficeHoursTimeIntervalSchema,
    UpdateOfficeHoursExceptionRequest: UpdateOfficeHoursExceptionRequestSchema,
    UpdateOfficeHoursScheduleRequest: UpdateOfficeHoursScheduleRequestSchema,
  })
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OfficeHoursSchedulesModel.getOfficeHoursExceptionParams,
      headers: OfficeHoursSchedulesModel.getOfficeHoursExceptionHeaders,
      response: { 200: 'OfficeHoursException', 401: 'Error', 404: 'Error' },
      detail: {
        tags: ['Office Hours'],
        summary: 'Retrieve an office hours exception',
        description: 'You can fetch the details of a single office hours exception.',
        operationId: 'getOfficeHoursException',
      },
    },
  )
  .put(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OfficeHoursSchedulesModel.updateOfficeHoursExceptionParams,
      headers: OfficeHoursSchedulesModel.updateOfficeHoursExceptionHeaders,
      body: 'UpdateOfficeHoursExceptionRequest',
      response: {
        200: 'OfficeHoursException',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
      },
      detail: {
        tags: ['Office Hours'],
        summary: 'Update an office hours exception',
        description: 'You can update an existing office hours exception.',
        operationId: 'updateOfficeHoursException',
      },
    },
  )
  .delete(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OfficeHoursSchedulesModel.deleteOfficeHoursExceptionParams,
      headers: OfficeHoursSchedulesModel.deleteOfficeHoursExceptionHeaders,
      response: {
        200: OfficeHoursSchedulesModel.deleteOfficeHoursExceptionResponse200,
        401: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Office Hours'],
        summary: 'Delete an office hours exception',
        description: 'You can delete a single office hours exception.',
        operationId: 'deleteOfficeHoursException',
      },
    },
  )
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OfficeHoursSchedulesModel.listOfficeHoursExceptionsParams,
      headers: OfficeHoursSchedulesModel.listOfficeHoursExceptionsHeaders,
      response: { 200: 'OfficeHoursExceptionList', 401: 'Error', 404: 'Error' },
      detail: {
        tags: ['Office Hours'],
        summary: 'List all office hours exceptions',
        description:
          'You can fetch a list of all exceptions for an office hours schedule, ordered by date with the earliest first.\n',
        operationId: 'listOfficeHoursExceptions',
      },
    },
  )
  .post(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OfficeHoursSchedulesModel.createOfficeHoursExceptionParams,
      headers: OfficeHoursSchedulesModel.createOfficeHoursExceptionHeaders,
      body: 'CreateOfficeHoursExceptionRequest',
      response: {
        201: 'OfficeHoursException',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
      },
      detail: {
        tags: ['Office Hours'],
        summary: 'Create an office hours exception',
        description:
          'You can create an exception for an office hours schedule. Use `closed` to mark the day closed (omit `time_intervals`) or `custom_hours` to supply replacement intervals.',
        operationId: 'createOfficeHoursException',
      },
    },
  )
  .get('/office_hours_schedules/:office_hours_schedule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OfficeHoursSchedulesModel.getOfficeHoursScheduleParams,
    headers: OfficeHoursSchedulesModel.getOfficeHoursScheduleHeaders,
    response: { 200: 'OfficeHoursSchedule', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Office Hours'],
      summary: 'Retrieve an office hours schedule',
      description: 'You can fetch the details of a single office hours schedule.',
      operationId: 'getOfficeHoursSchedule',
    },
  })
  .put('/office_hours_schedules/:office_hours_schedule_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OfficeHoursSchedulesModel.updateOfficeHoursScheduleParams,
    headers: OfficeHoursSchedulesModel.updateOfficeHoursScheduleHeaders,
    body: 'UpdateOfficeHoursScheduleRequest',
    response: {
      200: 'OfficeHoursSchedule',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Office Hours'],
      summary: 'Update an office hours schedule',
      description: 'You can update an existing office hours schedule.',
      operationId: 'updateOfficeHoursSchedule',
    },
  })
  .delete('/office_hours_schedules/:office_hours_schedule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OfficeHoursSchedulesModel.deleteOfficeHoursScheduleParams,
    headers: OfficeHoursSchedulesModel.deleteOfficeHoursScheduleHeaders,
    response: {
      200: OfficeHoursSchedulesModel.deleteOfficeHoursScheduleResponse200,
      401: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Office Hours'],
      summary: 'Delete an office hours schedule',
      description:
        "You can delete a single office hours schedule. The workspace's default schedule can't be deleted.\n",
      operationId: 'deleteOfficeHoursSchedule',
    },
  })
  .get('/office_hours_schedules', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OfficeHoursSchedulesModel.listOfficeHoursSchedulesHeaders,
    response: { 200: 'OfficeHoursScheduleList', 401: 'Error' },
    detail: {
      tags: ['Office Hours'],
      summary: 'List all office hours schedules',
      description: 'You can fetch a list of all office hours schedules for the workspace.',
      operationId: 'listOfficeHoursSchedules',
    },
  })
  .post('/office_hours_schedules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OfficeHoursSchedulesModel.createOfficeHoursScheduleHeaders,
    body: 'CreateOfficeHoursScheduleRequest',
    response: { 201: 'OfficeHoursSchedule', 400: 'Error', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Office Hours'],
      summary: 'Create an office hours schedule',
      description: 'You can create a new office hours schedule for the workspace.',
      operationId: 'createOfficeHoursSchedule',
    },
  })
