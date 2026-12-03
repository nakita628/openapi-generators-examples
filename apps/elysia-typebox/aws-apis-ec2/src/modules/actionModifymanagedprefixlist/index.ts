import { Elysia, t } from 'elysia'
import {
  AddPrefixListEntrySchema,
  RemovePrefixListEntrySchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifymanagedprefixlistModel } from './model'

export const actionModifymanagedprefixlist = new Elysia()
  .model({
    AddPrefixListEntry: AddPrefixListEntrySchema,
    RemovePrefixListEntry: RemovePrefixListEntrySchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyManagedPrefixList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifymanagedprefixlistModel.GET_ModifyManagedPrefixListQuery,
    headers: ActionModifymanagedprefixlistModel.GET_ModifyManagedPrefixListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified managed prefix list.</p> <p>Adding or removing entries in a prefix list creates a new version of the prefix list. Changing the name of the prefix list does not affect the version.</p> <p>If you specify a current version number that does not match the true current version number, the request fails.</p>',
      operationId: 'GET_ModifyManagedPrefixList',
    },
  })
  .post('/#Action=ModifyManagedPrefixList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifymanagedprefixlistModel.POST_ModifyManagedPrefixListQuery,
    headers: ActionModifymanagedprefixlistModel.POST_ModifyManagedPrefixListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified managed prefix list.</p> <p>Adding or removing entries in a prefix list creates a new version of the prefix list. Changing the name of the prefix list does not affect the version.</p> <p>If you specify a current version number that does not match the true current version number, the request fails.</p>',
      operationId: 'POST_ModifyManagedPrefixList',
    },
  })
