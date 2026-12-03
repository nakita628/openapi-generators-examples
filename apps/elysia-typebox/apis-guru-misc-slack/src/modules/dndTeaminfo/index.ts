import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { DndTeaminfoModel } from './model'

export const dndTeaminfo = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/dnd.teamInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: DndTeaminfoModel.dnd_teamInfoQuery,
    response: {
      200: DndTeaminfoModel.dnd_teamInfoResponse200,
      default: DndTeaminfoModel.dnd_teamInfoResponsedefault,
    },
    detail: {
      tags: ['dnd'],
      description: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
      operationId: 'dnd_teamInfo',
      security: [{ slackAuth: ['dnd:read'] }],
    },
  })
