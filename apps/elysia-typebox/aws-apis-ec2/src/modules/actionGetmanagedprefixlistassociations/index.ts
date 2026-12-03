import { Elysia, t } from 'elysia'
import { ActionGetmanagedprefixlistassociationsModel } from './model'

export const actionGetmanagedprefixlistassociations = new Elysia()
  .get('/#Action=GetManagedPrefixListAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmanagedprefixlistassociationsModel.GET_GetManagedPrefixListAssociationsQuery,
    headers:
      ActionGetmanagedprefixlistassociationsModel.GET_GetManagedPrefixListAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the resources that are associated with the specified managed prefix list.',
      operationId: 'GET_GetManagedPrefixListAssociations',
    },
  })
  .post('/#Action=GetManagedPrefixListAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmanagedprefixlistassociationsModel.POST_GetManagedPrefixListAssociationsQuery,
    headers:
      ActionGetmanagedprefixlistassociationsModel.POST_GetManagedPrefixListAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the resources that are associated with the specified managed prefix list.',
      operationId: 'POST_GetManagedPrefixListAssociations',
    },
  })
