import { Elysia } from 'elysia'
import {
  DbaasExternalIntegrationSchema,
  DbaasServiceTypeNameSchema,
  EnumExternalEndpointTypesSchema,
} from '../../components/schemas'
import { DbaasExternalIntegrationModel } from './model'

export const dbaasExternalIntegration = new Elysia()
  .model({
    DbaasExternalIntegration: DbaasExternalIntegrationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
  })
  .get('/dbaas-external-integration/:integration-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalIntegrationModel.getDbaasExternalIntegrationParams,
    response: { 200: 'DbaasExternalIntegration' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS external integration',
      operationId: 'get-dbaas-external-integration',
    },
  })
