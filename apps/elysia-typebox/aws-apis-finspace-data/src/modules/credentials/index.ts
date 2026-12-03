import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CredentialsSchema,
  GetProgrammaticAccessCredentialsResponseSchema,
  InternalServerExceptionSchema,
  SessionDurationSchema,
  StringValueLength1to2552Schema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  StringValueMaxLength1000Schema,
} from '../../components/schemas'
import { CredentialsModel } from './model'

export const credentials = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Credentials: CredentialsSchema,
    GetProgrammaticAccessCredentialsResponse: GetProgrammaticAccessCredentialsResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    SessionDuration: SessionDurationSchema,
    StringValueLength1to2552: StringValueLength1to2552Schema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    StringValueMaxLength1000: StringValueMaxLength1000Schema,
  })
  .get('/credentials/programmatic#environmentId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CredentialsModel.GetProgrammaticAccessCredentialsQuery,
    headers: CredentialsModel.GetProgrammaticAccessCredentialsHeaders,
    response: {
      200: 'GetProgrammaticAccessCredentialsResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Request programmatic credentials to use with FinSpace SDK.',
      operationId: 'GetProgrammaticAccessCredentials',
    },
  })
