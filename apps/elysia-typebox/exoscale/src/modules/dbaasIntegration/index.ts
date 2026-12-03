import { Elysia } from 'elysia'
import {
  DbaasIntegrationSchema,
  DbaasServiceNameSchema,
  EnumIntegrationTypesSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasIntegrationModel } from './model'

export const dbaasIntegration = new Elysia()
  .model({
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    EnumIntegrationTypes: EnumIntegrationTypesSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-integration/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasIntegrationModel.getDbaasIntegrationParams,
    response: { 200: 'DbaasIntegration' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS Integration',
      operationId: 'get-dbaas-integration',
    },
  })
  .put('/dbaas-integration/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasIntegrationModel.updateDbaasIntegrationParams,
    body: DbaasIntegrationModel.updateDbaasIntegrationBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Update a existing DBaaS integration',
      operationId: 'update-dbaas-integration',
    },
  })
  .delete('/dbaas-integration/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasIntegrationModel.deleteDbaasIntegrationParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Delete a DBaaS Integration',
      operationId: 'delete-dbaas-integration',
    },
  })
  .post('/dbaas-integration', ({ body }) => { throw new Error('Not implemented') }, {
    body: DbaasIntegrationModel.createDbaasIntegrationBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Create a new DBaaS integration between two services',
      operationId: 'create-dbaas-integration',
    },
  })
