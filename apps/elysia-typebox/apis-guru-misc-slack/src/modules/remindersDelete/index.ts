import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { RemindersDeleteModel } from './model'

export const remindersDelete = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/reminders.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RemindersDeleteModel.reminders_deleteHeaders,
    body: RemindersDeleteModel.reminders_deleteBody,
    response: {
      200: RemindersDeleteModel.reminders_deleteResponse200,
      default: RemindersDeleteModel.reminders_deleteResponsedefault,
    },
    detail: {
      tags: ['reminders'],
      description: 'Deletes a reminder.',
      operationId: 'reminders_delete',
      security: [{ slackAuth: ['reminders:write'] }],
    },
  })
