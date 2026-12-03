import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CustomDomainSchema,
  EngineAttributeSchema,
  EngineAttributeNameSchema,
  EngineAttributeValueSchema,
  EngineAttributesSchema,
  IntegerSchema,
  InvalidStateExceptionSchema,
  MaintenanceStatusSchema,
  ResourceNotFoundExceptionSchema,
  ServerSchema,
  ServerNameSchema,
  ServerStatusSchema,
  StringSchema,
  StringsSchema,
  TimeWindowDefinitionSchema,
  TimestampSchema,
  UpdateServerRequestSchema,
  UpdateServerResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101UpdateserverModel } from './model'

export const xAmzTargetOpsworkscmV20161101Updateserver = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CustomDomain: CustomDomainSchema,
    EngineAttribute: EngineAttributeSchema,
    EngineAttributeName: EngineAttributeNameSchema,
    EngineAttributeValue: EngineAttributeValueSchema,
    EngineAttributes: EngineAttributesSchema,
    Integer: IntegerSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    MaintenanceStatus: MaintenanceStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Server: ServerSchema,
    ServerName: ServerNameSchema,
    ServerStatus: ServerStatusSchema,
    String: StringSchema,
    Strings: StringsSchema,
    TimeWindowDefinition: TimeWindowDefinitionSchema,
    Timestamp: TimestampSchema,
    UpdateServerRequest: UpdateServerRequestSchema,
    UpdateServerResponse: UpdateServerResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101UpdateserverModel.UpdateServerHeaders,
    body: 'UpdateServerRequest',
    response: {
      200: 'UpdateServerResponse',
      480: 'InvalidStateException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Updates settings for a server. </p> <p> This operation is synchronous. </p>',
      operationId: 'UpdateServer',
    },
  })
