import { Elysia } from 'elysia'
import {
  DatasetSchema,
  DatasetsSchema,
  EmptySchema,
  ErrorSchema,
  PatchDatasetIdSchema,
  PostDatasetsSchema,
} from '../../components/schemas'
import { DatasetsModel } from './model'

export const datasets = new Elysia()
  .model({
    Dataset: DatasetSchema,
    Datasets: DatasetsSchema,
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchDatasetId: PatchDatasetIdSchema,
    PostDatasets: PostDatasetsSchema,
  })
  .get('/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatasetsModel.getDatasetsQuery,
    response: {
      200: 'Datasets',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getDatasets',
      security: [{ OAuth2: ['api.lucidtech.ai/datasets:read'] }],
    },
  })
  .post('/datasets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DatasetsModel.postDatasetsHeaders,
    body: 'PostDatasets',
    response: {
      200: 'Dataset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postDatasets',
      security: [{ OAuth2: ['api.lucidtech.ai/datasets:write'] }],
    },
  })
  .options('/datasets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsDatasets' },
  })
  .get('/datasets/:datasetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.getDatasetsByDatasetIdParams,
    response: {
      200: 'Dataset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getDatasetsByDatasetId',
      security: [{ OAuth2: ['api.lucidtech.ai/datasets:read'] }],
    },
  })
  .delete('/datasets/:datasetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.deleteDatasetsByDatasetIdParams,
    response: {
      200: 'Dataset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteDatasetsByDatasetId',
      security: [{ OAuth2: ['api.lucidtech.ai/datasets:read'] }],
    },
  })
  .options('/datasets/:datasetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.optionsDatasetsByDatasetIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsDatasetsByDatasetId' },
  })
  .patch('/datasets/:datasetId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.patchDatasetsByDatasetIdParams,
    headers: DatasetsModel.patchDatasetsByDatasetIdHeaders,
    body: 'PatchDatasetId',
    response: {
      200: 'Dataset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchDatasetsByDatasetId',
      security: [{ OAuth2: ['api.lucidtech.ai/datasets:write'] }],
    },
  })
