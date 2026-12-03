import { Elysia } from 'elysia'
import { EnumExternalEndpointTypesSchema, OperationSchema } from '../../components/schemas'
import { DbaasExternalEndpointModel } from './model'

export const dbaasExternalEndpoint = new Elysia()
  .model({ EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema, Operation: OperationSchema })
  .put('/dbaas-external-endpoint/:source-service-name/attach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointModel.attachDbaasServiceToEndpointParams,
    body: DbaasExternalEndpointModel.attachDbaasServiceToEndpointBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description:
        '[BETA] Create a new DBaaS connection between a DBaaS service and an external service',
      operationId: 'attach-dbaas-service-to-endpoint',
    },
  })
  .put('/dbaas-external-endpoint/:source-service-name/detach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasExternalEndpointModel.detachDbaasServiceFromEndpointParams,
    body: DbaasExternalEndpointModel.detachDbaasServiceFromEndpointBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Detach a DBaaS external integration from a service',
      operationId: 'detach-dbaas-service-from-endpoint',
    },
  })
