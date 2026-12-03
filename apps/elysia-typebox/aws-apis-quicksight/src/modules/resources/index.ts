import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalFailureExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  StatusCodeSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusCode: StatusCodeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .get('/resources/:ResourceArn/tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.ListTagsForResourceParams,
    headers: ResourcesModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags assigned to a resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/resources/:ResourceArn/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.TagResourceParams,
    headers: ResourcesModel.TagResourceHeaders,
    body: ResourcesModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'LimitExceededException',
      481: 'AccessDeniedException',
      482: 'InvalidParameterValueException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified Amazon QuickSight resource. </p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values. You can use the <code>TagResource</code> operation with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a resource. Amazon QuickSight supports tagging on data set, data source, dashboard, and template. </p> <p>Tagging for Amazon QuickSight works in a similar way to tagging for other Amazon Web Services services, except for the following:</p> <ul> <li> <p>You can't use tags to track costs for Amazon QuickSight. This isn't possible because you can't tag the resources that Amazon QuickSight costs are based on, for example Amazon QuickSight storage capacity (SPICE), number of users, type of users, and usage metrics.</p> </li> <li> <p>Amazon QuickSight doesn't currently support the tag editor for Resource Groups.</p> </li> </ul>",
      operationId: 'TagResource',
    },
  })
  .delete('/resources/:ResourceArn/tags#keys', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.UntagResourceParams,
    query: ResourcesModel.UntagResourceQuery,
    headers: ResourcesModel.UntagResourceHeaders,
    response: {
      200: 'UntagResourceResponse',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Removes a tag or tags from a resource.',
      operationId: 'UntagResource',
    },
  })
