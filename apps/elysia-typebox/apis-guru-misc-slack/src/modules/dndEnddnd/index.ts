import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { DndEnddndModel } from './model'

export const dndEnddnd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/dnd.endDnd', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DndEnddndModel.dnd_endDndHeaders,
    response: {
      200: DndEnddndModel.dnd_endDndResponse200,
      default: DndEnddndModel.dnd_endDndResponsedefault,
    },
    detail: {
      tags: ['dnd'],
      description: "Ends the current user's Do Not Disturb session immediately.",
      operationId: 'dnd_endDnd',
      security: [{ slackAuth: ['dnd:write'] }],
    },
  })
