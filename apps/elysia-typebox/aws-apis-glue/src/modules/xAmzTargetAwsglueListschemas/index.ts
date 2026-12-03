import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedTimestampSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListSchemasInputSchema,
  ListSchemasResponseSchema,
  MaxResultsNumberSchema,
  RegistryIdSchema,
  SchemaListDefinitionSchema,
  SchemaListItemSchema,
  SchemaRegistryNameStringSchema,
  SchemaRegistryTokenStringSchema,
  SchemaStatusSchema,
  UpdatedTimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListschemasModel } from './model'

export const xAmzTargetAwsglueListschemas = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListSchemasInput: ListSchemasInputSchema,
    ListSchemasResponse: ListSchemasResponseSchema,
    MaxResultsNumber: MaxResultsNumberSchema,
    RegistryId: RegistryIdSchema,
    SchemaListDefinition: SchemaListDefinitionSchema,
    SchemaListItem: SchemaListItemSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaRegistryTokenString: SchemaRegistryTokenStringSchema,
    SchemaStatus: SchemaStatusSchema,
    UpdatedTimestamp: UpdatedTimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListSchemas', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListschemasModel.ListSchemasQuery,
    headers: XAmzTargetAwsglueListschemasModel.ListSchemasHeaders,
    body: 'ListSchemasInput',
    response: {
      200: 'ListSchemasResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of schemas with minimal details. Schemas in Deleting status will not be included in the results. Empty results will be returned if there are no schemas available.</p> <p>When the <code>RegistryId</code> is not provided, all the schemas across registries will be part of the API response.</p>',
      operationId: 'ListSchemas',
    },
  })
