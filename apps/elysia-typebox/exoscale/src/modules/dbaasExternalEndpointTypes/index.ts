import { Elysia } from 'elysia'
import { EnumExternalEndpointTypesSchema } from '../../components/schemas'
import { DbaasExternalEndpointTypesModel } from './model'

export const dbaasExternalEndpointTypes = new Elysia()
  .model({ EnumExternalEndpointTypes: EnumExternalEndpointTypesSchema })
  .get('/dbaas-external-endpoint-types', () => { throw new Error('Not implemented') }, {
    response: { 200: DbaasExternalEndpointTypesModel.listDbaasExternalEndpointTypesResponse200 },
    detail: {
      tags: ['dbaas'],
      description:
        '[BETA] List available external endpoint types and their schemas for DBaaS external integrations',
      operationId: 'list-dbaas-external-endpoint-types',
    },
  })
