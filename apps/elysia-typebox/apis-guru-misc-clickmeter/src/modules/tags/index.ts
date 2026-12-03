import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreRequestsPatchBodySchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  SystemObjectSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    ApiCoreDtoTagsTag: ApiCoreDtoTagsTagSchema,
    ApiCoreRequestsGenericTextPatch: ApiCoreRequestsGenericTextPatchSchema,
    ApiCoreRequestsPatchBody: ApiCoreRequestsPatchBodySchema,
    ApiCoreResponsesCountResponce: ApiCoreResponsesCountResponceSchema,
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64:
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesEntityUriSystemInt64: ApiCoreResponsesEntityUriSystemInt64Schema,
    SystemObject: SystemObjectSchema,
  })
  .get('/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.Tags_GetQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Tags'],
      summary: 'List of all the groups associated to the user filtered by this tag.',
      operationId: 'Tags_Get',
    },
  })
  .post('/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoTagsTag',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Tags'], summary: 'Create a tag', operationId: 'Tags_Put' },
  })
  .get('/tags/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.Tags_CountQuery,
    response: { 200: 'SystemObject', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'List of all the groups associated to the user filtered by this tag.',
      operationId: 'Tags_Count',
    },
  })
  .get('/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagsByTagIdParams,
    response: { 200: 'ApiCoreDtoTagsTag', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Tags'], summary: 'Retrieve a tag', operationId: 'getTagsByTagId' },
  })
  .delete('/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_DeleteParams,
    response: { 200: 'SystemObject', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Tags'], summary: 'Delete a tag', operationId: 'Tags_Delete' },
  })
  .get('/tags/:tagId/datapoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_GetDatapointsParams,
    query: TagsModel.Tags_GetDatapointsQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Tags'],
      summary: 'List of all the datapoints associated to the user filtered by this tag',
      operationId: 'Tags_GetDatapoints',
    },
  })
  .delete('/tags/:tagId/datapoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_DeleteRelatedDatapointsParams,
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Delete the association of this tag with all datapoints',
      operationId: 'Tags_DeleteRelatedDatapoints',
    },
  })
  .get('/tags/:tagId/datapoints/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_GetDatapointsCountParams,
    query: TagsModel.Tags_GetDatapointsCountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Count the datapoints associated to the user filtered by this tag',
      operationId: 'Tags_GetDatapointsCount',
    },
  })
  .put('/tags/:tagId/datapoints/patch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_PatchDataPointParams,
    body: 'ApiCoreRequestsPatchBody',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Tags'],
      summary: 'Associate/Deassociate a tag with a datapoint',
      operationId: 'Tags_PatchDataPoint',
    },
  })
  .get('/tags/:tagId/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_GetGroupsParams,
    query: TagsModel.Tags_GetGroupsQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Tags'],
      summary: 'List of all the groups associated to the user filtered by this tag.',
      operationId: 'Tags_GetGroups',
    },
  })
  .delete('/tags/:tagId/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_DeleteRelatedGroupsParams,
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Delete the association of this tag with all groups',
      operationId: 'Tags_DeleteRelatedGroups',
    },
  })
  .get('/tags/:tagId/groups/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_GetGroupsCountParams,
    query: TagsModel.Tags_GetGroupsCountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Count the groups associated to the user filtered by this tag',
      operationId: 'Tags_GetGroupsCount',
    },
  })
  .put('/tags/:tagId/groups/patch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_PatchGroupParams,
    body: 'ApiCoreRequestsPatchBody',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Tags'],
      summary: 'Associate/Deassociate a tag with a group',
      operationId: 'Tags_PatchGroup',
    },
  })
  .put('/tags/:tagId/name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.Tags_PatchTagNameParams,
    body: 'ApiCoreRequestsGenericTextPatch',
    response: { 200: 'ApiCoreResponsesEntityUriSystemInt64', 401: t.Void(), 500: t.Void() },
    detail: { tags: ['Tags'], summary: 'Fast patch a tag name', operationId: 'Tags_PatchTagName' },
  })
