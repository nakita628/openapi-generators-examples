import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  EnvironmentArnSchema,
  InternalServerErrorExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwscloud9workspacemanagementserviceListtagsforresourceModel } from './model'

export const xAmzTargetAwscloud9workspacemanagementserviceListtagsforresource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    EnvironmentArn: EnvironmentArnSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscloud9workspacemanagementserviceListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'NotFoundException',
        481: 'InternalServerErrorException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description: 'Gets a list of the tags associated with an Cloud9 development environment.',
        operationId: 'ListTagsForResource',
      },
    },
  )
