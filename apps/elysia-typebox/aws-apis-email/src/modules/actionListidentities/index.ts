import { Elysia, t } from 'elysia'
import { ActionListidentitiesModel } from './model'

export const actionListidentities = new Elysia()
  .get('/#Action=ListIdentities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListidentitiesModel.GET_ListIdentitiesQuery,
    headers: ActionListidentitiesModel.GET_ListIdentitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_ListIdentities',
    },
  })
  .post('/#Action=ListIdentities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListidentitiesModel.POST_ListIdentitiesQuery,
    headers: ActionListidentitiesModel.POST_ListIdentitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_ListIdentities',
    },
  })
