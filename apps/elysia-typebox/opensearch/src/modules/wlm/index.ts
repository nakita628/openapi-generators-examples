import { Elysia } from 'elysia'
import {
  WlmCommonQueryGroupCreateSchema,
  WlmCommonQueryGroupResponseSchema,
  WlmCommonQueryGroupUpdateSchema,
  WlmCommonResiliencyModeSchema,
  WlmCommonResourceLimitsSchemaSchema,
} from '../../components/schemas'
import { WlmModel } from './model'

export const wlm = new Elysia()
  .model({
    WlmCommonQueryGroupCreate: WlmCommonQueryGroupCreateSchema,
    WlmCommonQueryGroupResponse: WlmCommonQueryGroupResponseSchema,
    WlmCommonQueryGroupUpdate: WlmCommonQueryGroupUpdateSchema,
    WlmCommonResiliencyMode: WlmCommonResiliencyModeSchema,
    WlmCommonResourceLimitsSchema: WlmCommonResourceLimitsSchemaSchema,
  })
  .get('/_wlm/query_group', ({ query }) => { throw new Error('Not implemented') }, {
    query: WlmModel.wlmGetQueryGroup0Query,
    response: { 200: WlmModel.wlmGetQueryGroup0Response200 },
    detail: {
      tags: [],
      description:
        'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
      operationId: 'wlm.get_query_group.0',
    },
  })
  .put('/_wlm/query_group', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WlmModel.wlmCreateQueryGroup0Query,
    body: 'WlmCommonQueryGroupCreate',
    response: { 200: 'WlmCommonQueryGroupResponse' },
    detail: {
      tags: [],
      description:
        'Creates a new query group and sets the resource limits for the new query group.',
      operationId: 'wlm.create_query_group.0',
    },
  })
  .get('/_wlm/query_group/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WlmModel.wlmGetQueryGroup1Params,
    query: WlmModel.wlmGetQueryGroup1Query,
    response: { 200: WlmModel.wlmGetQueryGroup1Response200 },
    detail: {
      tags: [],
      description:
        'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
      operationId: 'wlm.get_query_group.1',
    },
  })
  .put('/_wlm/query_group/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WlmModel.wlmUpdateQueryGroup0Params,
    query: WlmModel.wlmUpdateQueryGroup0Query,
    body: 'WlmCommonQueryGroupUpdate',
    response: { 200: 'WlmCommonQueryGroupResponse' },
    detail: {
      tags: [],
      description: 'Updates the specified query group.',
      operationId: 'wlm.update_query_group.0',
    },
  })
  .delete('/_wlm/query_group/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WlmModel.wlmDeleteQueryGroup0Params,
    query: WlmModel.wlmDeleteQueryGroup0Query,
    response: { 200: WlmModel.wlmDeleteQueryGroup0Response200 },
    detail: {
      tags: [],
      description: 'Deletes the specified query group.',
      operationId: 'wlm.delete_query_group.0',
    },
  })
