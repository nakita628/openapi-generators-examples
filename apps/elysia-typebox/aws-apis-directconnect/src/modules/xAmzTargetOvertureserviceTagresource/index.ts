import { Elysia } from 'elysia'
import {
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  DuplicateTagKeysExceptionSchema,
  ResourceArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceTagresourceModel } from './model'

export const xAmzTargetOvertureserviceTagresource = new Elysia()
  .model({
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    DuplicateTagKeysException: DuplicateTagKeysExceptionSchema,
    ResourceArn: ResourceArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=OvertureService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'DuplicateTagKeysException',
      481: 'TooManyTagsException',
      482: 'DirectConnectServerException',
      483: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified tags to the specified Direct Connect resource. Each resource can have a maximum of 50 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the resource, this action updates its value.</p>',
      operationId: 'TagResource',
    },
  })
