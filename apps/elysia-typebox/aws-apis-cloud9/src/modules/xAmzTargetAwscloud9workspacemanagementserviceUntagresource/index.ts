import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConcurrentAccessExceptionSchema,
  EnvironmentArnSchema,
  InternalServerErrorExceptionSchema,
  NotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceUntagresourceModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceUntagresource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConcurrentAccessException: ConcurrentAccessExceptionSchema,
    EnvironmentArn: EnvironmentArnSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscloud9workspacemanagementserviceUntagresourceModel.UntagResourceHeaders,
      body: 'UntagResourceRequest',
      response: {
        200: 'UntagResourceResponse',
        480: 'NotFoundException',
        481: 'InternalServerErrorException',
        482: 'BadRequestException',
        483: 'ConcurrentAccessException',
      },
      detail: {
        tags: [],
        description: 'Removes tags from an Cloud9 development environment.',
        operationId: 'UntagResource',
      },
    },
  )
