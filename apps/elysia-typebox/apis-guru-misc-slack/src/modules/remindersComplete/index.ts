import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { RemindersCompleteModel } from './model'

export const remindersComplete = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/reminders.complete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RemindersCompleteModel.reminders_completeHeaders,
    body: RemindersCompleteModel.reminders_completeBody,
    response: {
      200: RemindersCompleteModel.reminders_completeResponse200,
      default: RemindersCompleteModel.reminders_completeResponsedefault,
    },
    detail: {
      tags: ['reminders'],
      description: 'Marks a reminder as complete.',
      operationId: 'reminders_complete',
      security: [{ slackAuth: ['reminders:write'] }],
    },
  })
