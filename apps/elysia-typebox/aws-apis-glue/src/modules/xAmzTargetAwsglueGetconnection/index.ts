import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CatalogIdStringSchema,
  ConnectionSchema,
  ConnectionPropertiesSchema,
  ConnectionTypeSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GetConnectionRequestSchema,
  GetConnectionResponseSchema,
  GlueEncryptionExceptionSchema,
  InvalidInputExceptionSchema,
  MatchCriteriaSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PhysicalConnectionRequirementsSchema,
  SecurityGroupIdListSchema,
  TimestampSchema,
  ValueStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetconnectionModel } from './model'

export const xAmzTargetAwsglueGetconnection = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CatalogIdString: CatalogIdStringSchema,
    Connection: ConnectionSchema,
    ConnectionProperties: ConnectionPropertiesSchema,
    ConnectionType: ConnectionTypeSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetConnectionRequest: GetConnectionRequestSchema,
    GetConnectionResponse: GetConnectionResponseSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MatchCriteria: MatchCriteriaSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PhysicalConnectionRequirements: PhysicalConnectionRequirementsSchema,
    SecurityGroupIdList: SecurityGroupIdListSchema,
    Timestamp: TimestampSchema,
    ValueString: ValueStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetconnectionModel.GetConnectionHeaders,
    body: 'GetConnectionRequest',
    response: {
      200: 'GetConnectionResponse',
      480: 'EntityNotFoundException',
      481: 'OperationTimeoutException',
      482: 'InvalidInputException',
      483: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a connection definition from the Data Catalog.',
      operationId: 'GetConnection',
    },
  })
