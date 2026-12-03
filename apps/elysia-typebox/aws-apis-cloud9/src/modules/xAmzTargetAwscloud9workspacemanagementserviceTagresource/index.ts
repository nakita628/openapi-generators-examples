import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConcurrentAccessExceptionSchema,
  EnvironmentArnSchema,
  InternalServerErrorExceptionSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceTagresourceModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceTagresource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConcurrentAccessException: ConcurrentAccessExceptionSchema,
    EnvironmentArn: EnvironmentArnSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscloud9workspacemanagementserviceTagresourceModel.TagResourceHeaders,
      body: 'TagResourceRequest',
      response: {
        200: 'TagResourceResponse',
        480: 'NotFoundException',
        481: 'InternalServerErrorException',
        482: 'BadRequestException',
        483: 'ConcurrentAccessException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds tags to an Cloud9 development environment.</p> <important> <p>Tags that you add to an Cloud9 environment by using this method will NOT be automatically propagated to underlying resources.</p> </important>',
        operationId: 'TagResource',
      },
    },
  )
