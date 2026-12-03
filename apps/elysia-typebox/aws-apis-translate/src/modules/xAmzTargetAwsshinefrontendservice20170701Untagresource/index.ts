import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshinefrontendservice20170701UntagresourceModel } from './model'

export const xAmzTargetAwsshinefrontendservice20170701Untagresource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsshinefrontendservice20170701UntagresourceModel.UntagResourceHeaders,
      body: 'UntagResourceRequest',
      response: {
        200: 'UntagResourceResponse',
        480: 'InvalidParameterValueException',
        481: 'ConcurrentModificationException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Removes a specific tag associated with an Amazon Translate resource. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
        operationId: 'UntagResource',
      },
    },
  )
