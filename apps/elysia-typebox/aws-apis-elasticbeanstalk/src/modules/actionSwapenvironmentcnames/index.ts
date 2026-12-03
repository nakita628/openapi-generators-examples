import { Elysia, t } from 'elysia'
import { ActionSwapenvironmentcnamesModel } from './model'

export const actionSwapenvironmentcnames = new Elysia()
  .get('/#Action=SwapEnvironmentCNAMEs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSwapenvironmentcnamesModel.GET_SwapEnvironmentCNAMEsQuery,
    headers: ActionSwapenvironmentcnamesModel.GET_SwapEnvironmentCNAMEsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Swaps the CNAMEs of two environments.',
      operationId: 'GET_SwapEnvironmentCNAMEs',
    },
  })
  .post('/#Action=SwapEnvironmentCNAMEs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSwapenvironmentcnamesModel.POST_SwapEnvironmentCNAMEsQuery,
    headers: ActionSwapenvironmentcnamesModel.POST_SwapEnvironmentCNAMEsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Swaps the CNAMEs of two environments.',
      operationId: 'POST_SwapEnvironmentCNAMEs',
    },
  })
