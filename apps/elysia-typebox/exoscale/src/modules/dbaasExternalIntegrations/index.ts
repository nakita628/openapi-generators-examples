import { Elysia } from 'elysia'
import {
  DbaasExternalIntegrationSchema,
  DbaasServiceTypeNameSchema,
  EnumExternalEndpointTypesSchema,
} from '../../components/schemas'
import { DbaasExternalIntegrationsModel } from './model'

export const dbaasExternalIntegrations = new Elysia()
  .model({
    DbaasExternalIntegration: DbaasExternalIntegrationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
  })
  .get('/dbaas-external-integrations/:service-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalIntegrationsModel.listDbaasExternalIntegrationsParams,
    response: { 200: DbaasExternalIntegrationsModel.listDbaasExternalIntegrationsResponse200 },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] List all DBaaS connections between services and external endpoints',
      operationId: 'list-dbaas-external-integrations',
    },
  })
