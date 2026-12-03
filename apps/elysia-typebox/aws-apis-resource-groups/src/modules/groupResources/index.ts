import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  FailedResourceSchema,
  FailedResourceListSchema,
  ForbiddenExceptionSchema,
  GroupResourcesOutputSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  PendingResourceSchema,
  PendingResourceListSchema,
  ResourceArnSchema,
  ResourceArnListSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { GroupResourcesModel } from './model'

export const groupResources = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    FailedResource: FailedResourceSchema,
    FailedResourceList: FailedResourceListSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GroupResourcesOutput: GroupResourcesOutputSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    PendingResource: PendingResourceSchema,
    PendingResourceList: PendingResourceListSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnList: ResourceArnListSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/group-resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GroupResourcesModel.GroupResourcesHeaders,
    body: GroupResourcesModel.GroupResourcesBody,
    response: {
      200: 'GroupResourcesOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'MethodNotAllowedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        "<p>Adds the specified resources to the specified group.</p> <important> <p>You can use this operation with only resource groups that are configured with the following types:</p> <ul> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> </ul> <p>Other resource group type and resource types aren't currently supported by this operation.</p> </important> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GroupResources</code> </p> </li> </ul>",
      operationId: 'GroupResources',
    },
  })
