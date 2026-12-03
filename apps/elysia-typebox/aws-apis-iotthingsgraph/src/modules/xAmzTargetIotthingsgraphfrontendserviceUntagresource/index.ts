import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceArnSchema,
  TagKeySchema,
  TagKeyListSchema,
  ThrottlingExceptionSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceUntagresourceModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceUntagresource = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceArn: ResourceArnSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotthingsgraphfrontendserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidRequestException',
      481: 'ResourceAlreadyExistsException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Removes a tag from the specified resource.',
      operationId: 'UntagResource',
    },
  })
