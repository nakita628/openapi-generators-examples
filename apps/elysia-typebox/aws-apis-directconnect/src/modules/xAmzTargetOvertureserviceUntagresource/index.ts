import { Elysia } from 'elysia'
import {
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  ResourceArnSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceUntagresourceModel } from './model'

export const xAmzTargetOvertureserviceUntagresource = new Elysia()
  .model({
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    ResourceArn: ResourceArnSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=OvertureService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description: 'Removes one or more tags from the specified Direct Connect resource.',
      operationId: 'UntagResource',
    },
  })
