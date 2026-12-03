import { Elysia } from 'elysia'
import {
  InvalidArnExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709ListtagsforresourceModel } from './model'

export const xAmzTargetCodepipeline20150709Listtagsforresource = new Elysia()
  .model({
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodePipeline_20150709.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetCodepipeline20150709ListtagsforresourceModel.ListTagsForResourceQuery,
      headers: XAmzTargetCodepipeline20150709ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceInput',
      response: {
        200: 'ListTagsForResourceOutput',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InvalidNextTokenException',
        483: 'InvalidArnException',
      },
      detail: {
        tags: [],
        description:
          'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
        operationId: 'ListTagsForResource',
      },
    },
  )
