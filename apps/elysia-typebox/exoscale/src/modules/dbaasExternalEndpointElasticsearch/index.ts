import { Elysia } from 'elysia'
import {
  DbaasEndpointElasticsearchInputCreateSchema,
  DbaasEndpointElasticsearchInputUpdateSchema,
  DbaasEndpointElasticsearchOptionalFieldsSchema,
  DbaasEndpointElasticsearchOutputSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasExternalEndpointElasticsearchModel } from './model'

export const dbaasExternalEndpointElasticsearch = new Elysia()
  .model({
    DbaasEndpointElasticsearchInputCreate: DbaasEndpointElasticsearchInputCreateSchema,
    DbaasEndpointElasticsearchInputUpdate: DbaasEndpointElasticsearchInputUpdateSchema,
    DbaasEndpointElasticsearchOptionalFields: DbaasEndpointElasticsearchOptionalFieldsSchema,
    DbaasEndpointElasticsearchOutput: DbaasEndpointElasticsearchOutputSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-external-endpoint-elasticsearch/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointElasticsearchModel.getDbaasExternalEndpointElasticsearchParams,
    response: { 200: 'DbaasEndpointElasticsearchOutput' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get ElasticSearch Logs external integration endpoint settings',
      operationId: 'get-dbaas-external-endpoint-elasticsearch',
    },
  })
  .put('/dbaas-external-endpoint-elasticsearch/:endpoint-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointElasticsearchModel.updateDbaasExternalEndpointElasticsearchParams,
    body: 'DbaasEndpointElasticsearchInputUpdate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Update ElasticSearch Logs external integration endpoint',
      operationId: 'update-dbaas-external-endpoint-elasticsearch',
    },
  })
  .delete('/dbaas-external-endpoint-elasticsearch/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointElasticsearchModel.deleteDbaasExternalEndpointElasticsearchParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Delete ElasticSearch logs external integration endpoint',
      operationId: 'delete-dbaas-external-endpoint-elasticsearch',
    },
  })
  .post('/dbaas-external-endpoint-elasticsearch/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointElasticsearchModel.createDbaasExternalEndpointElasticsearchParams,
    body: 'DbaasEndpointElasticsearchInputCreate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Create ElasticSearch Logs external integration endpoint',
      operationId: 'create-dbaas-external-endpoint-elasticsearch',
    },
  })
