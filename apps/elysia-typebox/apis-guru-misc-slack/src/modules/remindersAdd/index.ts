import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsReminderIdSchema,
  DefsUserIdSchema,
  ObjsReminderSchema,
} from '../../components/schemas'
import { RemindersAddModel } from './model'

export const remindersAdd = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsReminderId: DefsReminderIdSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsReminder: ObjsReminderSchema,
  })
  .post('/reminders.add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RemindersAddModel.reminders_addHeaders,
    body: RemindersAddModel.reminders_addBody,
    response: {
      200: RemindersAddModel.reminders_addResponse200,
      default: RemindersAddModel.reminders_addResponsedefault,
    },
    detail: {
      tags: ['reminders'],
      description: 'Creates a reminder.',
      operationId: 'reminders_add',
      security: [{ slackAuth: ['reminders:write'] }],
    },
  })
