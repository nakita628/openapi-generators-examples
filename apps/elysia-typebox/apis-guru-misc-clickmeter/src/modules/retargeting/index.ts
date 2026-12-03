import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoRetargetingRetargetingScriptSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../../components/schemas'
import { RetargetingModel } from './model'

export const retargeting = new Elysia()
  .model({
    ApiCoreDtoRetargetingRetargetingScript: ApiCoreDtoRetargetingRetargetingScriptSchema,
    ApiCoreResponsesCountResponce: ApiCoreResponsesCountResponceSchema,
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64:
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesEntityUriSystemInt64: ApiCoreResponsesEntityUriSystemInt64Schema,
  })
  .get('/retargeting', ({ query }) => { throw new Error('Not implemented') }, {
    query: RetargetingModel.Retargeting_GetQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Retargeting'],
      summary: 'List of all the retargeting scripts associated to the user',
      operationId: 'Retargeting_Get',
    },
  })
  .post('/retargeting', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoRetargetingRetargetingScript',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Retargeting'],
      summary: 'Creates a retargeting script',
      operationId: 'Retargeting_Put',
    },
  })
  .get('/retargeting/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Retargeting'],
      summary: 'Retrieve count of retargeting scripts',
      operationId: 'Retargeting_Count',
    },
  })
  .get('/retargeting/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RetargetingModel.getRetargetingByIdParams,
    response: {
      200: 'ApiCoreDtoRetargetingRetargetingScript',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Retargeting'],
      summary: 'Get a retargeting script object',
      operationId: 'getRetargetingById',
    },
  })
  .post('/retargeting/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RetargetingModel.Retargeting_PostParams,
    body: 'ApiCoreDtoRetargetingRetargetingScript',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Retargeting'],
      summary: 'Updates a retargeting script',
      operationId: 'Retargeting_Post',
    },
  })
  .delete('/retargeting/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RetargetingModel.Retargeting_DeleteParams,
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Retargeting'],
      summary: 'Deletes a retargeting script (and remove associations)',
      operationId: 'Retargeting_Delete',
    },
  })
  .get('/retargeting/:id/datapoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RetargetingModel.Retargeting_GetDatapointsParams,
    query: RetargetingModel.Retargeting_GetDatapointsQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Retargeting'],
      summary: 'List of all the datapoints associated to the retargeting script.',
      operationId: 'Retargeting_GetDatapoints',
    },
  })
  .get('/retargeting/:id/datapoints/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RetargetingModel.Retargeting_GetDatapointsCountParams,
    query: RetargetingModel.Retargeting_GetDatapointsCountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Retargeting'],
      summary: 'Count the datapoints associated to the retargeting script.',
      operationId: 'Retargeting_GetDatapointsCount',
    },
  })
