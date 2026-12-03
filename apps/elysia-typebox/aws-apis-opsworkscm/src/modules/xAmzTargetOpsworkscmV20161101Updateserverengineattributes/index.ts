import { Elysia } from 'elysia'
import {
  AttributeNameSchema,
  AttributeValueSchema,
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
  UpdateServerEngineAttributesRequestSchema,
  UpdateServerEngineAttributesResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101UpdateserverengineattributesModel } from './model'

export const xAmzTargetOpsworkscmV20161101Updateserverengineattributes = new Elysia()
  .model({
    AttributeName: AttributeNameSchema,
    AttributeValue: AttributeValueSchema,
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
    UpdateServerEngineAttributesRequest: UpdateServerEngineAttributesRequestSchema,
    UpdateServerEngineAttributesResponse: UpdateServerEngineAttributesResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworkscmV20161101UpdateserverengineattributesModel.UpdateServerEngineAttributesHeaders,
      body: 'UpdateServerEngineAttributesRequest',
      response: {
        200: 'UpdateServerEngineAttributesResponse',
        480: 'InvalidStateException',
        481: 'ResourceNotFoundException',
        482: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          "<p> Updates engine-specific attributes on a specified server. The server enters the <code>MODIFYING</code> state when this operation is in progress. Only one update can occur at a time. You can use this command to reset a Chef server's public key (<code>CHEF_PIVOTAL_KEY</code>) or a Puppet server's admin password (<code>PUPPET_ADMIN_PASSWORD</code>). </p> <p> This operation is asynchronous. </p> <p> This operation can only be called for servers in <code>HEALTHY</code> or <code>UNHEALTHY</code> states. Otherwise, an <code>InvalidStateException</code> is raised. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>",
        operationId: 'UpdateServerEngineAttributes',
      },
    },
  )
