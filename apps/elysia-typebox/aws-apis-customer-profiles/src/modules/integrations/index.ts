import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  IntegrationListSchema,
  InternalServerExceptionSchema,
  ListAccountIntegrationsResponseSchema,
  ListIntegrationItemSchema,
  ObjectTypeNamesSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  NameSchema,
  OptionalBooleanSchema,
  String1To255Schema,
  TimestampSchema,
  TokenSchema,
  TypeNameSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    IntegrationList: IntegrationListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAccountIntegrationsResponse: ListAccountIntegrationsResponseSchema,
    ListIntegrationItem: ListIntegrationItemSchema,
    ObjectTypeNames: ObjectTypeNamesSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Name: NameSchema,
    OptionalBoolean: OptionalBooleanSchema,
    String1To255: String1To255Schema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    TypeName: TypeNameSchema,
  })
  .post('/integrations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: IntegrationsModel.ListAccountIntegrationsQuery,
    headers: IntegrationsModel.ListAccountIntegrationsHeaders,
    body: IntegrationsModel.ListAccountIntegrationsBody,
    response: {
      200: 'ListAccountIntegrationsResponse',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists all of the integrations associated to a specific URI in the AWS account.',
      operationId: 'ListAccountIntegrations',
    },
  })
