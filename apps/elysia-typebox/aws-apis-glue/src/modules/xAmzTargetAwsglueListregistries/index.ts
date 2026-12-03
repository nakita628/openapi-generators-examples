import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedTimestampSchema,
  DescriptionStringSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListRegistriesInputSchema,
  ListRegistriesResponseSchema,
  MaxResultsNumberSchema,
  RegistryListDefinitionSchema,
  RegistryListItemSchema,
  RegistryStatusSchema,
  SchemaRegistryNameStringSchema,
  SchemaRegistryTokenStringSchema,
  UpdatedTimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListregistriesModel } from './model'

export const xAmzTargetAwsglueListregistries = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    DescriptionString: DescriptionStringSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListRegistriesInput: ListRegistriesInputSchema,
    ListRegistriesResponse: ListRegistriesResponseSchema,
    MaxResultsNumber: MaxResultsNumberSchema,
    RegistryListDefinition: RegistryListDefinitionSchema,
    RegistryListItem: RegistryListItemSchema,
    RegistryStatus: RegistryStatusSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaRegistryTokenString: SchemaRegistryTokenStringSchema,
    UpdatedTimestamp: UpdatedTimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListRegistries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListregistriesModel.ListRegistriesQuery,
    headers: XAmzTargetAwsglueListregistriesModel.ListRegistriesHeaders,
    body: 'ListRegistriesInput',
    response: {
      200: 'ListRegistriesResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of registries that you have created, with minimal registry information. Registries in the <code>Deleting</code> status will not be included in the results. Empty results will be returned if there are no registries available.',
      operationId: 'ListRegistries',
    },
  })
