import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { DndSetsnoozeModel } from './model'

export const dndSetsnooze = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/dnd.setSnooze', ({ body }) => { throw new Error('Not implemented') }, {
    body: DndSetsnoozeModel.dnd_setSnoozeBody,
    response: {
      200: DndSetsnoozeModel.dnd_setSnoozeResponse200,
      default: DndSetsnoozeModel.dnd_setSnoozeResponsedefault,
    },
    detail: {
      tags: ['dnd'],
      description: 'Turns on Do Not Disturb mode for the current user, or changes its duration.',
      operationId: 'dnd_setSnooze',
      security: [{ slackAuth: ['dnd:write'] }],
    },
  })
