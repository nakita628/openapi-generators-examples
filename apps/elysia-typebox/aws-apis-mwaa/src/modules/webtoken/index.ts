import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateWebLoginTokenResponseSchema,
  HostnameSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { WebtokenModel } from './model'

export const webtoken = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateWebLoginTokenResponse: CreateWebLoginTokenResponseSchema,
    Hostname: HostnameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/webtoken/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebtokenModel.CreateWebLoginTokenParams,
    headers: WebtokenModel.CreateWebLoginTokenHeaders,
    response: {
      200: 'CreateWebLoginTokenResponse',
      480: 'AccessDeniedException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Creates a web login token for the Airflow Web UI. To learn more, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-web.html">Creating an Apache Airflow web login token</a>.',
      operationId: 'CreateWebLoginToken',
    },
  })
