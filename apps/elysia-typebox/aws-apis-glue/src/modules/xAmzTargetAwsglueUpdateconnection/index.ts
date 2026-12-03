import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  ConnectionInputSchema,
  ConnectionPropertiesSchema,
  ConnectionTypeSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InvalidInputExceptionSchema,
  MatchCriteriaSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PhysicalConnectionRequirementsSchema,
  SecurityGroupIdListSchema,
  UpdateConnectionRequestSchema,
  UpdateConnectionResponseSchema,
  ValueStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdateconnectionModel } from './model'

export const xAmzTargetAwsglueUpdateconnection = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    ConnectionInput: ConnectionInputSchema,
    ConnectionProperties: ConnectionPropertiesSchema,
    ConnectionType: ConnectionTypeSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MatchCriteria: MatchCriteriaSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PhysicalConnectionRequirements: PhysicalConnectionRequirementsSchema,
    SecurityGroupIdList: SecurityGroupIdListSchema,
    UpdateConnectionRequest: UpdateConnectionRequestSchema,
    UpdateConnectionResponse: UpdateConnectionResponseSchema,
    ValueString: ValueStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdateconnectionModel.UpdateConnectionHeaders,
    body: 'UpdateConnectionRequest',
    response: {
      200: 'UpdateConnectionResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
      484: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Updates a connection definition in the Data Catalog.',
      operationId: 'UpdateConnection',
    },
  })
