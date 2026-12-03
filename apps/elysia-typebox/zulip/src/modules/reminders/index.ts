import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  ReminderSchema,
} from '../../components/schemas'
import { RemindersModel } from './model'

export const reminders = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    Reminder: ReminderSchema,
  })
  .get('/reminders', () => { throw new Error('Not implemented') }, {
    response: { 200: RemindersModel.getRemindersResponse200 },
    detail: {
      tags: ['reminders'],
      summary: 'Get reminders',
      description:
        'Fetch all [reminders](/help/schedule-a-reminder) for the\ncurrent user.\n\nReminders are messages the user has scheduled to be sent in the\nfuture to themself.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
      operationId: 'get-reminders',
    },
  })
  .post('/reminders', ({ body }) => { throw new Error('Not implemented') }, {
    body: RemindersModel.createMessageReminderBody,
    response: { 200: RemindersModel.createMessageReminderResponse200 },
    detail: {
      tags: ['reminders'],
      summary: 'Create a message reminder',
      description:
        'Schedule a reminder to be sent to the current user at the specified time. The reminder will link the relevant message.\n\n**Changes**: New in Zulip 11.0 (feature level 381).\n',
      operationId: 'create-message-reminder',
    },
  })
  .delete('/reminders/:reminder_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RemindersModel.deleteReminderParams,
    response: { 200: 'JsonSuccess', 404: RemindersModel.deleteReminderResponse404 },
    detail: {
      tags: ['reminders'],
      summary: 'Delete a reminder',
      description:
        'Delete, and therefore cancel sending, a previously [scheduled\nreminder](/help/schedule-a-reminder).\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
      operationId: 'delete-reminder',
    },
  })
