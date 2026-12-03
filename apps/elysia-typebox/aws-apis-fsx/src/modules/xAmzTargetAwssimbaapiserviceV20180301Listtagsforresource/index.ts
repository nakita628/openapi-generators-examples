import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NotServiceResourceErrorSchema,
  ResourceARNSchema,
  ResourceDoesNotSupportTaggingSchema,
  ResourceNotFoundSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301ListtagsforresourceModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Listtagsforresource = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    InternalServerError: InternalServerErrorSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NotServiceResourceError: NotServiceResourceErrorSchema,
    ResourceARN: ResourceARNSchema,
    ResourceDoesNotSupportTagging: ResourceDoesNotSupportTaggingSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwssimbaapiserviceV20180301ListtagsforresourceModel.ListTagsForResourceQuery,
      headers:
        XAmzTargetAwssimbaapiserviceV20180301ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'BadRequest',
        481: 'InternalServerError',
        482: 'ResourceNotFound',
        483: 'NotServiceResourceError',
        484: 'ResourceDoesNotSupportTagging',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists tags for Amazon FSx resources.</p> <p>When retrieving all tags, you can optionally specify the <code>MaxResults</code> parameter to limit the number of tags in a response. If more tags remain, Amazon FSx returns a <code>NextToken</code> value in the response. In this case, send a later request with the <code>NextToken</code> request parameter set to the value of <code>NextToken</code> from the last response.</p> <p>This action is used in an iterative process to retrieve a list of your tags. <code>ListTagsForResource</code> is called first without a <code>NextToken</code>value. Then the action continues to be called with the <code>NextToken</code> parameter set to the value of the last <code>NextToken</code> value until a response has no <code>NextToken</code>.</p> <p>When using this action, keep the following in mind:</p> <ul> <li> <p>The implementation might return fewer than <code>MaxResults</code> file system descriptions while still including a <code>NextToken</code> value.</p> </li> <li> <p>The order of tags returned in the response of one <code>ListTagsForResource</code> call and the order of tags returned across the responses of a multi-call iteration is unspecified.</p> </li> </ul>',
        operationId: 'ListTagsForResource',
      },
    },
  )
