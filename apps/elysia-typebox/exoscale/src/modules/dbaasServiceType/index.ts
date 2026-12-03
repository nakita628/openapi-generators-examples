import { Elysia } from 'elysia'
import {
  DbaasBackupConfigSchema,
  DbaasPlanSchema,
  DbaasServiceTypeSchema,
  DbaasServiceTypeNameSchema,
} from '../../components/schemas'
import { DbaasServiceTypeModel } from './model'

export const dbaasServiceType = new Elysia()
  .model({
    DbaasBackupConfig: DbaasBackupConfigSchema,
    DbaasPlan: DbaasPlanSchema,
    DbaasServiceType: DbaasServiceTypeSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
  })
  .get('/dbaas-service-type', () => { throw new Error('Not implemented') }, {
    response: { 200: DbaasServiceTypeModel.listDbaasServiceTypesResponse200 },
    detail: {
      tags: ['dbaas'],
      summary: 'DBaaS Service Types',
      description: 'List available service types for DBaaS',
      operationId: 'list-dbaas-service-types',
    },
  })
  .get('/dbaas-service-type/:service-type-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasServiceTypeModel.getDbaasServiceTypeParams,
    response: { 200: 'DbaasServiceType' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS service type',
      description: 'Get a DBaaS service type',
      operationId: 'get-dbaas-service-type',
    },
  })
