import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  ListTagsRequestSchema,
  ListTagsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaListtagsModel } from './model'

export const xAmzTargetAcmprivatecaListtags = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ListTagsRequest: ListTagsRequestSchema,
    ListTagsResponse: ListTagsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.ListTags', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAcmprivatecaListtagsModel.ListTagsQuery,
    headers: XAmzTargetAcmprivatecaListtagsModel.ListTagsHeaders,
    body: 'ListTagsRequest',
    response: {
      200: 'ListTagsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidArnException',
      482: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        'Lists the tags, if any, that are associated with your private CA or one that has been shared with you. Tags are labels that you can use to identify and organize your CAs. Each tag consists of a key and an optional value. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a> action to add one or more tags to your CA. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action to remove tags. ',
      operationId: 'ListTags',
    },
  })
