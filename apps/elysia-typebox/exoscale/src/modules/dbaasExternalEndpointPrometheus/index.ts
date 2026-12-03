import { Elysia } from 'elysia'
import {
  DbaasEndpointExternalPrometheusOutputSchema,
  DbaasEndpointPrometheusPayloadSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasExternalEndpointPrometheusModel } from './model'

export const dbaasExternalEndpointPrometheus = new Elysia()
  .model({
    DbaasEndpointExternalPrometheusOutput: DbaasEndpointExternalPrometheusOutputSchema,
    DbaasEndpointPrometheusPayload: DbaasEndpointPrometheusPayloadSchema,
    EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-external-endpoint-prometheus/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointPrometheusModel.getDbaasExternalEndpointPrometheusParams,
    response: { 200: 'DbaasEndpointExternalPrometheusOutput' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get Prometheus external integration endpoint settings',
      operationId: 'get-dbaas-external-endpoint-prometheus',
    },
  })
  .put('/dbaas-external-endpoint-prometheus/:endpoint-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointPrometheusModel.updateDbaasExternalEndpointPrometheusParams,
    body: 'DbaasEndpointPrometheusPayload',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Update Prometheus external integration endpoint',
      operationId: 'update-dbaas-external-endpoint-prometheus',
    },
  })
  .delete('/dbaas-external-endpoint-prometheus/:endpoint-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointPrometheusModel.deleteDbaasExternalEndpointPrometheusParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Delete Prometheus external integration endpoint',
      operationId: 'delete-dbaas-external-endpoint-prometheus',
    },
  })
  .post('/dbaas-external-endpoint-prometheus/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointPrometheusModel.createDbaasExternalEndpointPrometheusParams,
    body: 'DbaasEndpointPrometheusPayload',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Create Prometheus external integration endpoint',
      operationId: 'create-dbaas-external-endpoint-prometheus',
    },
  })
