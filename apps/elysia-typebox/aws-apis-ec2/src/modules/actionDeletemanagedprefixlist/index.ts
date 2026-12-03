import { Elysia, t } from 'elysia'
import { ActionDeletemanagedprefixlistModel } from './model'

export const actionDeletemanagedprefixlist = new Elysia()
  .get('/#Action=DeleteManagedPrefixList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletemanagedprefixlistModel.GET_DeleteManagedPrefixListQuery,
    headers: ActionDeletemanagedprefixlistModel.GET_DeleteManagedPrefixListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
      operationId: 'GET_DeleteManagedPrefixList',
    },
  })
  .post('/#Action=DeleteManagedPrefixList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletemanagedprefixlistModel.POST_DeleteManagedPrefixListQuery,
    headers: ActionDeletemanagedprefixlistModel.POST_DeleteManagedPrefixListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
      operationId: 'POST_DeleteManagedPrefixList',
    },
  })
