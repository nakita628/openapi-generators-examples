import { Elysia, t } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
  })
  .get('/tags/:resource-arn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags associated with the specified resource ARN.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resource-arn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Adds or updates the tags associated with the resource ARN. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per\n resource.',
      operationId: 'TagResource',
    },
  })
