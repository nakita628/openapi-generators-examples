import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsReminderIdSchema,
  DefsUserIdSchema,
  ObjsReminderSchema,
} from '../../components/schemas'
import { RemindersInfoModel } from './model'

export const remindersInfo = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsReminderId: DefsReminderIdSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsReminder: ObjsReminderSchema,
  })
  .get('/reminders.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: RemindersInfoModel.reminders_infoQuery,
    response: {
      200: RemindersInfoModel.reminders_infoResponse200,
      default: RemindersInfoModel.reminders_infoResponsedefault,
    },
    detail: {
      tags: ['reminders'],
      description: 'Gets information about a reminder.',
      operationId: 'reminders_info',
      security: [{ slackAuth: ['reminders:read'] }],
    },
  })
