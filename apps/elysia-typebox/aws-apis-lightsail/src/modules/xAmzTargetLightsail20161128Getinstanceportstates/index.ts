import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetInstancePortStatesRequestSchema,
  GetInstancePortStatesResultSchema,
  InstancePortStateSchema,
  InstancePortStateListSchema,
  InvalidInputExceptionSchema,
  NetworkProtocolSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  PortSchema,
  PortStateSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  StringListSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetinstanceportstatesModel } from './model'

export const xAmzTargetLightsail20161128Getinstanceportstates = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetInstancePortStatesRequest: GetInstancePortStatesRequestSchema,
    GetInstancePortStatesResult: GetInstancePortStatesResultSchema,
    InstancePortState: InstancePortStateSchema,
    InstancePortStateList: InstancePortStateListSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NetworkProtocol: NetworkProtocolSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    Port: PortSchema,
    PortState: PortStateSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    StringList: StringListSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetInstancePortStates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetinstanceportstatesModel.GetInstancePortStatesHeaders,
    body: 'GetInstancePortStatesRequest',
    response: {
      200: 'GetInstancePortStatesResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'OperationFailureException',
      484: 'AccessDeniedException',
      485: 'AccountSetupInProgressException',
      486: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        'Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
      operationId: 'GetInstancePortStates',
    },
  })
