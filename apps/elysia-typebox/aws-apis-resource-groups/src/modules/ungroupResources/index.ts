import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  FailedResourceSchema,
  FailedResourceListSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NotFoundExceptionSchema,
  PendingResourceSchema,
  PendingResourceListSchema,
  ResourceArnSchema,
  ResourceArnListSchema,
  TooManyRequestsExceptionSchema,
  UngroupResourcesOutputSchema,
} from '../../components/schemas'
import { UngroupResourcesModel } from './model'

export const ungroupResources = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    FailedResource: FailedResourceSchema,
    FailedResourceList: FailedResourceListSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    PendingResource: PendingResourceSchema,
    PendingResourceList: PendingResourceListSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnList: ResourceArnListSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UngroupResourcesOutput: UngroupResourcesOutputSchema,
  })
  .post('/ungroup-resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UngroupResourcesModel.UngroupResourcesHeaders,
    body: UngroupResourcesModel.UngroupResourcesBody,
    response: {
      200: 'UngroupResourcesOutput',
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
        "<p>Removes the specified resources from the specified group. This operation works only with static groups that you populated using the <a>GroupResources</a> operation. It doesn't work with any resource groups that are automatically populated by tag-based or CloudFormation stack-based queries.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UngroupResources</code> </p> </li> </ul>",
      operationId: 'UngroupResources',
    },
  })
