import { Elysia } from 'elysia'
import {
  ErrorMessageSchema,
  GraphErrorSchema,
  OdataErrorSchema,
  ServicePrincipalObjectResultSchema,
} from '../../components/schemas'
import { ServiceprincipalsbyappidModel } from './model'

export const serviceprincipalsbyappid = new Elysia()
  .model({
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    OdataError: OdataErrorSchema,
    ServicePrincipalObjectResult: ServicePrincipalObjectResultSchema,
  })
  .get('/:tenantID/servicePrincipalsByAppId/:applicationID/objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsbyappidModel.Applications_GetServicePrincipalsIdByAppIdParams,
    query: ServiceprincipalsbyappidModel.Applications_GetServicePrincipalsIdByAppIdQuery,
    response: { 200: 'ServicePrincipalObjectResult', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalsByAppId'],
      description: 'Gets an object id for a given application id from the current tenant.',
      operationId: 'Applications_GetServicePrincipalsIdByAppId',
    },
  })
