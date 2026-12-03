import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedTimestampSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListSchemaVersionsInputSchema,
  ListSchemaVersionsResponseSchema,
  MaxResultsNumberSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaRegistryTokenStringSchema,
  SchemaVersionIdStringSchema,
  SchemaVersionListSchema,
  SchemaVersionListItemSchema,
  SchemaVersionStatusSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListschemaversionsModel } from './model'

export const xAmzTargetAwsglueListschemaversions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListSchemaVersionsInput: ListSchemaVersionsInputSchema,
    ListSchemaVersionsResponse: ListSchemaVersionsResponseSchema,
    MaxResultsNumber: MaxResultsNumberSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaRegistryTokenString: SchemaRegistryTokenStringSchema,
    SchemaVersionIdString: SchemaVersionIdStringSchema,
    SchemaVersionList: SchemaVersionListSchema,
    SchemaVersionListItem: SchemaVersionListItemSchema,
    SchemaVersionStatus: SchemaVersionStatusSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListSchemaVersions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListschemaversionsModel.ListSchemaVersionsQuery,
    headers: XAmzTargetAwsglueListschemaversionsModel.ListSchemaVersionsHeaders,
    body: 'ListSchemaVersionsInput',
    response: {
      200: 'ListSchemaVersionsResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of schema versions that you have created, with minimal information. Schema versions in Deleted status will not be included in the results. Empty results will be returned if there are no schema versions available.',
      operationId: 'ListSchemaVersions',
    },
  })
