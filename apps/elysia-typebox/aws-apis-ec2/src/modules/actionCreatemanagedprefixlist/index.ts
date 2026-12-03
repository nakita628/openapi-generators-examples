import { Elysia, t } from 'elysia'
import {
  AddPrefixListEntrySchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatemanagedprefixlistModel } from './model'

export const actionCreatemanagedprefixlist = new Elysia()
  .model({
    AddPrefixListEntry: AddPrefixListEntrySchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateManagedPrefixList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatemanagedprefixlistModel.GET_CreateManagedPrefixListQuery,
    headers: ActionCreatemanagedprefixlistModel.GET_CreateManagedPrefixListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a managed prefix list. You can specify one or more entries for the prefix list. Each entry consists of a CIDR block and an optional description.',
      operationId: 'GET_CreateManagedPrefixList',
    },
  })
  .post('/#Action=CreateManagedPrefixList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatemanagedprefixlistModel.POST_CreateManagedPrefixListQuery,
    headers: ActionCreatemanagedprefixlistModel.POST_CreateManagedPrefixListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a managed prefix list. You can specify one or more entries for the prefix list. Each entry consists of a CIDR block and an optional description.',
      operationId: 'POST_CreateManagedPrefixList',
    },
  })
