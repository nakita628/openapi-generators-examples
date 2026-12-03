import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatecoippoolModel } from './model'

export const actionCreatecoippool = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateCoipPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecoippoolModel.GET_CreateCoipPoolQuery,
    headers: ActionCreatecoippoolModel.GET_CreateCoipPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Creates a pool of customer-owned IP (CoIP) addresses. ',
      operationId: 'GET_CreateCoipPool',
    },
  })
  .post('/#Action=CreateCoipPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecoippoolModel.POST_CreateCoipPoolQuery,
    headers: ActionCreatecoippoolModel.POST_CreateCoipPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Creates a pool of customer-owned IP (CoIP) addresses. ',
      operationId: 'POST_CreateCoipPool',
    },
  })
