import { Elysia, t } from 'elysia'
import { ActionGetmanagedprefixlistentriesModel } from './model'

export const actionGetmanagedprefixlistentries = new Elysia()
  .get('/#Action=GetManagedPrefixListEntries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmanagedprefixlistentriesModel.GET_GetManagedPrefixListEntriesQuery,
    headers: ActionGetmanagedprefixlistentriesModel.GET_GetManagedPrefixListEntriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the entries for a specified managed prefix list.',
      operationId: 'GET_GetManagedPrefixListEntries',
    },
  })
  .post('/#Action=GetManagedPrefixListEntries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmanagedprefixlistentriesModel.POST_GetManagedPrefixListEntriesQuery,
    headers: ActionGetmanagedprefixlistentriesModel.POST_GetManagedPrefixListEntriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the entries for a specified managed prefix list.',
      operationId: 'POST_GetManagedPrefixListEntries',
    },
  })
