import { Elysia } from 'elysia'
import {
  ClientIdSchema,
  ClientSecretSchema,
  InternalServerExceptionSchema,
  InvalidClientMetadataExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidScopeExceptionSchema,
  LongTimeStampTypeSchema,
  RegisterClientResponseSchema,
  ScopeSchema,
  URISchema,
} from '../../components/schemas'
import { ClientModel } from './model'

export const client = new Elysia()
  .model({
    ClientId: ClientIdSchema,
    ClientSecret: ClientSecretSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidClientMetadataException: InvalidClientMetadataExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidScopeException: InvalidScopeExceptionSchema,
    LongTimeStampType: LongTimeStampTypeSchema,
    RegisterClientResponse: RegisterClientResponseSchema,
    Scope: ScopeSchema,
    URI: URISchema,
  })
  .post('/client/register', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ClientModel.RegisterClientHeaders,
    body: ClientModel.RegisterClientBody,
    response: {
      200: 'RegisterClientResponse',
      480: 'InvalidRequestException',
      481: 'InvalidScopeException',
      482: 'InvalidClientMetadataException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Registers a client with IAM Identity Center. This allows clients to initiate device authorization. The output should be persisted for reuse through many authentication requests.',
      operationId: 'RegisterClient',
    },
  })
