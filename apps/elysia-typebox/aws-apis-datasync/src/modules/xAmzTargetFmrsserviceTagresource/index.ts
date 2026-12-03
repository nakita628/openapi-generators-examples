import { Elysia } from 'elysia'
import {
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TaggableResourceArnSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceTagresourceModel } from './model'

export const xAmzTargetFmrsserviceTagresource = new Elysia()
  .model({
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TaggableResourceArn: TaggableResourceArnSchema,
  })
  .post('/#X-Amz-Target=FmrsService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Applies a <i>tag</i> to an Amazon Web Services resource. Tags are key-value pairs that can help you manage, filter, and search for your resources.</p> <p>These include DataSync resources, such as locations, tasks, and task executions.</p>',
      operationId: 'TagResource',
    },
  })
