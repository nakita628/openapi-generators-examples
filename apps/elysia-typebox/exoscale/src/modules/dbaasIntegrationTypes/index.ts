import { Elysia } from 'elysia'
import { DbaasIntegrationTypeSchema } from '../../components/schemas'
import { DbaasIntegrationTypesModel } from './model'

export const dbaasIntegrationTypes = new Elysia()
  .model({ DbaasIntegrationType: DbaasIntegrationTypeSchema })
  .get('/dbaas-integration-types', () => { throw new Error('Not implemented') }, {
    response: { 200: DbaasIntegrationTypesModel.listDbaasIntegrationTypesResponse200 },
    detail: {
      tags: ['dbaas'],
      description: '[BETA] Get DBaaS integration types',
      operationId: 'list-dbaas-integration-types',
    },
  })
