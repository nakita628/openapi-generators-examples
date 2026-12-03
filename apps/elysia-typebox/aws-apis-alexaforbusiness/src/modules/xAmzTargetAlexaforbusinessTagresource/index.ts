import { Elysia } from 'elysia'
import {
  ArnSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessTagresourceModel } from './model'

export const xAmzTargetAlexaforbusinessTagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: { 200: 'TagResourceResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Adds metadata tags to a specified resource.',
      operationId: 'TagResource',
    },
  })
