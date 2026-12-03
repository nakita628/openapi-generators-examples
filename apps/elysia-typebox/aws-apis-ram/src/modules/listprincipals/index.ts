import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListPrincipalsResponseSchema,
  MalformedArnExceptionSchema,
  PrincipalSchema,
  PrincipalListSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { ListprincipalsModel } from './model'

export const listprincipals = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListPrincipalsResponse: ListPrincipalsResponseSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    Principal: PrincipalSchema,
    PrincipalList: PrincipalListSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/listprincipals', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListprincipalsModel.ListPrincipalsQuery,
    headers: ListprincipalsModel.ListPrincipalsHeaders,
    body: ListprincipalsModel.ListPrincipalsBody,
    response: {
      200: 'ListPrincipalsResponse',
      480: 'MalformedArnException',
      481: 'UnknownResourceException',
      482: 'InvalidNextTokenException',
      483: 'InvalidParameterException',
      484: 'ServerInternalException',
      485: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Lists the principals that you are sharing resources with or that are sharing resources with you.',
      operationId: 'ListPrincipals',
    },
  })
