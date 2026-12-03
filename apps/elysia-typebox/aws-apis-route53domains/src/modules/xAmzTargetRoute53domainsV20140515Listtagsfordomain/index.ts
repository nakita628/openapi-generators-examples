import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  InvalidInputSchema,
  ListTagsForDomainRequestSchema,
  ListTagsForDomainResponseSchema,
  OperationLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515ListtagsfordomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Listtagsfordomain = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    ListTagsForDomainRequest: ListTagsForDomainRequestSchema,
    ListTagsForDomainResponse: ListTagsForDomainResponseSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515ListtagsfordomainModel.ListTagsForDomainHeaders,
    body: 'ListTagsForDomainRequest',
    response: {
      200: 'ListTagsForDomainResponse',
      480: 'InvalidInput',
      481: 'OperationLimitExceeded',
      482: 'UnsupportedTLD',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation returns all of the tags that are associated with the specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
      operationId: 'ListTagsForDomain',
    },
  })
