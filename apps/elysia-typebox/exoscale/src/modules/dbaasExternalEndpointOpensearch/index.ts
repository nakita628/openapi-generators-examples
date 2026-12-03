import { Elysia } from 'elysia'
import {
  DbaasEndpointOpensearchInputCreateSchema,
  DbaasEndpointOpensearchInputUpdateSchema,
  DbaasEndpointOpensearchOptionalFieldsSchema,
  DbaasEndpointOpensearchOutputSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasExternalEndpointOpensearchModel } from './model'

export const dbaasExternalEndpointOpensearch = new Elysia()
  .model({
    DbaasEndpointOpensearchInputCreate: DbaasEndpointOpensearchInputCreateSchema,
    DbaasEndpointOpensearchInputUpdate: DbaasEndpointOpensearchInputUpdateSchema,
    DbaasEndpointOpensearchOptionalFields: DbaasEndpointOpensearchOptionalFieldsSchema,
    DbaasEndpointOpensearchOutput: DbaasEndpointOpensearchOutputSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-external-endpoint-opensearch/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointOpensearchModel.getDbaasExternalEndpointOpensearchParams,
    response: { 200: 'DbaasEndpointOpensearchOutput' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
      operationId: 'get-dbaas-external-endpoint-opensearch',
    },
  })
  .put('/dbaas-external-endpoint-opensearch/:endpoint-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointOpensearchModel.updateDbaasExternalEndpointOpensearchParams,
    body: 'DbaasEndpointOpensearchInputUpdate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Update OpenSearch Logs external integration endpoint',
      operationId: 'update-dbaas-external-endpoint-opensearch',
    },
  })
  .delete('/dbaas-external-endpoint-opensearch/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointOpensearchModel.deleteDbaasExternalEndpointOpensearchParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Delete OpenSearch logs external integration endpoint',
      operationId: 'delete-dbaas-external-endpoint-opensearch',
    },
  })
  .post('/dbaas-external-endpoint-opensearch/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointOpensearchModel.createDbaasExternalEndpointOpensearchParams,
    body: 'DbaasEndpointOpensearchInputCreate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Create OpenSearch Logs external integration endpoint',
      operationId: 'create-dbaas-external-endpoint-opensearch',
    },
  })
