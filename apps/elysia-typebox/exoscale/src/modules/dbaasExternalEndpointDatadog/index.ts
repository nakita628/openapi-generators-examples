import { Elysia } from 'elysia'
import {
  DbaasDatadogTagSchema,
  DbaasEndpointDatadogInputCreateSchema,
  DbaasEndpointDatadogInputUpdateSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  EnumDatadogSiteSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasExternalEndpointDatadogModel } from './model'

export const dbaasExternalEndpointDatadog = new Elysia()
  .model({
    DbaasDatadogTag: DbaasDatadogTagSchema,
    DbaasEndpointDatadogInputCreate: DbaasEndpointDatadogInputCreateSchema,
    DbaasEndpointDatadogInputUpdate: DbaasEndpointDatadogInputUpdateSchema,
    DbaasExternalEndpointDatadogOutput: DbaasExternalEndpointDatadogOutputSchema,
    EnumDatadogSite: EnumDatadogSiteSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
    Operation: OperationSchema,
  })
  .post('/dbaas-external-endpoint-datadog/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointDatadogModel.createDbaasExternalEndpointDatadogParams,
    body: 'DbaasEndpointDatadogInputCreate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Create DataDog external integration endpoint',
      operationId: 'create-dbaas-external-endpoint-datadog',
    },
  })
  .get('/dbaas-external-endpoint-datadog/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointDatadogModel.getDbaasExternalEndpointDatadogParams,
    response: { 200: 'DbaasExternalEndpointDatadogOutput' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get DataDog external endpoint settings',
      operationId: 'get-dbaas-external-endpoint-datadog',
    },
  })
  .put('/dbaas-external-endpoint-datadog/:endpoint-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointDatadogModel.updateDbaasExternalEndpointDatadogParams,
    body: 'DbaasEndpointDatadogInputUpdate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Update DataDog external integration endpoint',
      operationId: 'update-dbaas-external-endpoint-datadog',
    },
  })
  .delete('/dbaas-external-endpoint-datadog/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointDatadogModel.deleteDbaasExternalEndpointDatadogParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Delete DataDog external integration endpoint',
      operationId: 'delete-dbaas-external-endpoint-datadog',
    },
  })
