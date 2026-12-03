import { Elysia, t } from 'elysia'
import { ActionListavailablesolutionstacksModel } from './model'

export const actionListavailablesolutionstacks = new Elysia()
  .get('/#Action=ListAvailableSolutionStacks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListavailablesolutionstacksModel.GET_ListAvailableSolutionStacksQuery,
    headers: ActionListavailablesolutionstacksModel.GET_ListAvailableSolutionStacksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      operationId: 'GET_ListAvailableSolutionStacks',
    },
  })
  .post('/#Action=ListAvailableSolutionStacks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListavailablesolutionstacksModel.POST_ListAvailableSolutionStacksQuery,
    headers: ActionListavailablesolutionstacksModel.POST_ListAvailableSolutionStacksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      operationId: 'POST_ListAvailableSolutionStacks',
    },
  })
