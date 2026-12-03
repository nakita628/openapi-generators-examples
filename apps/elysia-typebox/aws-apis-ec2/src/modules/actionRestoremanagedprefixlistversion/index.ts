import { Elysia, t } from 'elysia'
import { ActionRestoremanagedprefixlistversionModel } from './model'

export const actionRestoremanagedprefixlistversion = new Elysia()
  .get('/#Action=RestoreManagedPrefixListVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoremanagedprefixlistversionModel.GET_RestoreManagedPrefixListVersionQuery,
    headers: ActionRestoremanagedprefixlistversionModel.GET_RestoreManagedPrefixListVersionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
      operationId: 'GET_RestoreManagedPrefixListVersion',
    },
  })
  .post('/#Action=RestoreManagedPrefixListVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoremanagedprefixlistversionModel.POST_RestoreManagedPrefixListVersionQuery,
    headers: ActionRestoremanagedprefixlistversionModel.POST_RestoreManagedPrefixListVersionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
      operationId: 'POST_RestoreManagedPrefixListVersion',
    },
  })
