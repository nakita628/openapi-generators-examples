import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionAllocatehostsModel } from './model'

export const actionAllocatehosts = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=AllocateHosts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAllocatehostsModel.GET_AllocateHostsQuery,
    headers: ActionAllocatehostsModel.GET_AllocateHostsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate.',
      operationId: 'GET_AllocateHosts',
    },
  })
  .post('/#Action=AllocateHosts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAllocatehostsModel.POST_AllocateHostsQuery,
    headers: ActionAllocatehostsModel.POST_AllocateHostsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate.',
      operationId: 'POST_AllocateHosts',
    },
  })
