import { Elysia } from 'elysia'
import {
  DbaasExternalEndpointSchema,
  EnumExternalEndpointTypesSchema,
} from '../../components/schemas'
import { DbaasExternalEndpointsModel } from './model'

export const dbaasExternalEndpoints = new Elysia()
  .model({
    DbaasExternalEndpoint: DbaasExternalEndpointSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
  })
  .get('/dbaas-external-endpoints', () => { throw new Error('Not implemented') }, {
    response: { 200: DbaasExternalEndpointsModel.listDbaasExternalEndpointsResponse200 },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] List available external endpoints for integrations',
      operationId: 'list-dbaas-external-endpoints',
    },
  })
