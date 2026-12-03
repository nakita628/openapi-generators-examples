import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { DndInfoModel } from './model'

export const dndInfo = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/dnd.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: DndInfoModel.dnd_infoQuery,
    response: {
      200: DndInfoModel.dnd_infoResponse200,
      default: DndInfoModel.dnd_infoResponsedefault,
    },
    detail: {
      tags: ['dnd'],
      description: "Retrieves a user's current Do Not Disturb status.",
      operationId: 'dnd_info',
      security: [{ slackAuth: ['dnd:read'] }],
    },
  })
