import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsReminderIdSchema,
  DefsUserIdSchema,
  ObjsReminderSchema,
} from '../../components/schemas'
import { RemindersListModel } from './model'

export const remindersList = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsReminderId: DefsReminderIdSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsReminder: ObjsReminderSchema,
  })
  .get('/reminders.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: RemindersListModel.reminders_listQuery,
    response: {
      200: RemindersListModel.reminders_listResponse200,
      default: RemindersListModel.reminders_listResponsedefault,
    },
    detail: {
      tags: ['reminders'],
      description: 'Lists all reminders created by or for a given user.',
      operationId: 'reminders_list',
      security: [{ slackAuth: ['reminders:read'] }],
    },
  })
