import { Elysia } from 'elysia'
import { BaseAPIResponseSchema, PublicFederatedServerSchema } from '../../components/schemas'
import { FederationModel } from './model'

export const federation = new Elysia()
  .model({
    BaseAPIResponse: BaseAPIResponseSchema,
    PublicFederatedServer: PublicFederatedServerSchema,
  })
  .get('/federation/servers', () => { throw new Error('Not implemented') }, {
    response: {
      200: FederationModel.GetFederatedServersResponse200,
      400: 'BaseAPIResponse',
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Federation'],
      summary: 'Get list of federated servers',
      operationId: 'GetFederatedServers',
    },
  })
