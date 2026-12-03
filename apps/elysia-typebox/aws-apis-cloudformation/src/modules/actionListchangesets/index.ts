import { Elysia, t } from 'elysia'
import { ActionListchangesetsModel } from './model'

export const actionListchangesets = new Elysia()
  .get('/#Action=ListChangeSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListchangesetsModel.GET_ListChangeSetsQuery,
    headers: ActionListchangesetsModel.GET_ListChangeSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
      operationId: 'GET_ListChangeSets',
    },
  })
  .post('/#Action=ListChangeSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListchangesetsModel.POST_ListChangeSetsQuery,
    headers: ActionListchangesetsModel.POST_ListChangeSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
      operationId: 'POST_ListChangeSets',
    },
  })
