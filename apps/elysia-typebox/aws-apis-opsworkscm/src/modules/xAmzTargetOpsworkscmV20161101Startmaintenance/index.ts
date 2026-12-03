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
  StartMaintenanceRequestSchema,
  StartMaintenanceResponseSchema,
  StringSchema,
  StringsSchema,
  TimeWindowDefinitionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101StartmaintenanceModel } from './model'

export const xAmzTargetOpsworkscmV20161101Startmaintenance = new Elysia()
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
    StartMaintenanceRequest: StartMaintenanceRequestSchema,
    StartMaintenanceResponse: StartMaintenanceResponseSchema,
    String: StringSchema,
    Strings: StringsSchema,
    TimeWindowDefinition: TimeWindowDefinitionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101StartmaintenanceModel.StartMaintenanceHeaders,
    body: 'StartMaintenanceRequest',
    response: {
      200: 'StartMaintenanceResponse',
      480: 'InvalidStateException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Manually starts server maintenance. This command can be useful if an earlier maintenance attempt failed, and the underlying cause of maintenance failure has been resolved. The server is in an <code>UNDER_MAINTENANCE</code> state while maintenance is in progress. </p> <p> Maintenance can only be started on servers in <code>HEALTHY</code> and <code>UNHEALTHY</code> states. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      operationId: 'StartMaintenance',
    },
  })
