import { Elysia } from 'elysia'
import {
  DbaasIntegrationSchema,
  DbaasServiceCommonSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceTypeNameSchema,
  EnumServiceStateSchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasServiceModel } from './model'

export const dbaasService = new Elysia()
  .model({
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasServiceCommon: DbaasServiceCommonSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    EnumServiceState: EnumServiceStateSchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-service', () => { throw new Error('Not implemented') }, {
    response: { 200: DbaasServiceModel.listDbaasServicesResponse200 },
    detail: {
      tags: ['dbaas'],
      summary: 'List DBaaS services',
      description: 'List DBaaS services',
      operationId: 'list-dbaas-services',
    },
  })
  .delete('/dbaas-service/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasServiceModel.deleteDbaasServiceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS service',
      description: 'Delete a DBaaS service',
      operationId: 'delete-dbaas-service',
    },
  })
