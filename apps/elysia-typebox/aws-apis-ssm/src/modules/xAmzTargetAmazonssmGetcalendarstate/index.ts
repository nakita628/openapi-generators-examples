import { Elysia } from 'elysia'
import {
  CalendarNameOrARNSchema,
  CalendarNameOrARNListSchema,
  CalendarStateSchema,
  GetCalendarStateRequestSchema,
  GetCalendarStateResponseSchema,
  ISO8601StringSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentTypeSchema,
  UnsupportedCalendarExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetcalendarstateModel } from './model'

export const xAmzTargetAmazonssmGetcalendarstate = new Elysia()
  .model({
    CalendarNameOrARN: CalendarNameOrARNSchema,
    CalendarNameOrARNList: CalendarNameOrARNListSchema,
    CalendarState: CalendarStateSchema,
    GetCalendarStateRequest: GetCalendarStateRequestSchema,
    GetCalendarStateResponse: GetCalendarStateResponseSchema,
    ISO8601String: ISO8601StringSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidDocumentType: InvalidDocumentTypeSchema,
    UnsupportedCalendarException: UnsupportedCalendarExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetCalendarState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetcalendarstateModel.GetCalendarStateHeaders,
    body: 'GetCalendarStateRequest',
    response: {
      200: 'GetCalendarStateResponse',
      480: 'InternalServerError',
      481: 'InvalidDocument',
      482: 'InvalidDocumentType',
      483: 'UnsupportedCalendarException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the state of a Amazon Web Services Systems Manager change calendar at the current time or a specified time. If you specify a time, <code>GetCalendarState</code> returns the state of the calendar at that specific time, and returns the next time that the change calendar state will transition. If you don\'t specify a time, <code>GetCalendarState</code> uses the current time. Change Calendar entries have two possible states: <code>OPEN</code> or <code>CLOSED</code>.</p> <p>If you specify more than one calendar in a request, the command returns the status of <code>OPEN</code> only if all calendars in the request are open. If one or more calendars in the request are closed, the status returned is <code>CLOSED</code>.</p> <p>For more information about Change Calendar, a capability of Amazon Web Services Systems Manager, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-change-calendar.html">Amazon Web Services Systems Manager Change Calendar</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
      operationId: 'GetCalendarState',
    },
  })
