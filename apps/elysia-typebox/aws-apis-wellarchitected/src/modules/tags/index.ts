import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ListTagsForResourceOutputSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagResourceOutputSchema,
  TagValueSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagResourceOutput: TagResourceOutputSchema,
    TagValue: TagValueSchema,
  })
  .get('/tags/:WorkloadArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>List the tags for a resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:WorkloadArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceOutput',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more tags to the specified resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>',
      operationId: 'TagResource',
    },
  })
