import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { DndEndsnoozeModel } from './model'

export const dndEndsnooze = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/dnd.endSnooze', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DndEndsnoozeModel.dnd_endSnoozeHeaders,
    response: {
      200: DndEndsnoozeModel.dnd_endSnoozeResponse200,
      default: DndEndsnoozeModel.dnd_endSnoozeResponsedefault,
    },
    detail: {
      tags: ['dnd'],
      description: "Ends the current user's snooze mode immediately.",
      operationId: 'dnd_endSnooze',
      security: [{ slackAuth: ['dnd:write'] }],
    },
  })
