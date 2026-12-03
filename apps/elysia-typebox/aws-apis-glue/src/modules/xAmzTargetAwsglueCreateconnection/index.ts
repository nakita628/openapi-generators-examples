import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  CatalogIdStringSchema,
  ConnectionInputSchema,
  ConnectionPropertiesSchema,
  ConnectionTypeSchema,
  CreateConnectionRequestSchema,
  CreateConnectionResponseSchema,
  DescriptionStringSchema,
  GlueEncryptionExceptionSchema,
  InvalidInputExceptionSchema,
  MatchCriteriaSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PhysicalConnectionRequirementsSchema,
  ResourceNumberLimitExceededExceptionSchema,
  SecurityGroupIdListSchema,
  TagValueSchema,
  TagsMapSchema,
  ValueStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreateconnectionModel } from './model'

export const xAmzTargetAwsglueCreateconnection = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    ConnectionInput: ConnectionInputSchema,
    ConnectionProperties: ConnectionPropertiesSchema,
    ConnectionType: ConnectionTypeSchema,
    CreateConnectionRequest: CreateConnectionRequestSchema,
    CreateConnectionResponse: CreateConnectionResponseSchema,
    DescriptionString: DescriptionStringSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MatchCriteria: MatchCriteriaSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PhysicalConnectionRequirements: PhysicalConnectionRequirementsSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    SecurityGroupIdList: SecurityGroupIdListSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    ValueString: ValueStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreateconnectionModel.CreateConnectionHeaders,
    body: 'CreateConnectionRequest',
    response: {
      200: 'CreateConnectionResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'ResourceNumberLimitExceededException',
      484: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Creates a connection definition in the Data Catalog.',
      operationId: 'CreateConnection',
    },
  })
