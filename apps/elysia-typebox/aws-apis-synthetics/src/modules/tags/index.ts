import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  InternalFailureExceptionSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  TagMapSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
      483: 'ConflictException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Displays the tags associated with a canary or group.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
      483: 'ConflictException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified canary or group. </p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.</p> <p>Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters.</p> <p>You can use the <code>TagResource</code> action with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a canary or group.</p>",
      operationId: 'TagResource',
    },
  })
