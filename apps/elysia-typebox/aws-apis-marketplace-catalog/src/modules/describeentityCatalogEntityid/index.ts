import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  DateTimeISO8601Schema,
  DescribeEntityResponseSchema,
  EntityTypeSchema,
  IdentifierSchema,
  InternalServiceExceptionSchema,
  JsonSchema,
  ResourceNotFoundExceptionSchema,
  ResourceNotSupportedExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribeentityCatalogEntityidModel } from './model'

export const describeentityCatalogEntityid = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTimeISO8601: DateTimeISO8601Schema,
    DescribeEntityResponse: DescribeEntityResponseSchema,
    EntityType: EntityTypeSchema,
    Identifier: IdentifierSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    Json: JsonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceNotSupportedException: ResourceNotSupportedExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/DescribeEntity#catalog&entityId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DescribeentityCatalogEntityidModel.DescribeEntityQuery,
    headers: DescribeentityCatalogEntityidModel.DescribeEntityHeaders,
    response: {
      200: 'DescribeEntityResponse',
      480: 'InternalServiceException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ResourceNotSupportedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Returns the metadata and content of the entity.',
      operationId: 'DescribeEntity',
    },
  })
