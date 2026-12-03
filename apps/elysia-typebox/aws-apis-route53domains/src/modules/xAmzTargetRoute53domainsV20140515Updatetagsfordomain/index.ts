import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  InvalidInputSchema,
  OperationLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UnsupportedTLDSchema,
  UpdateTagsForDomainRequestSchema,
  UpdateTagsForDomainResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515UpdatetagsfordomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Updatetagsfordomain = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
    UpdateTagsForDomainRequest: UpdateTagsForDomainRequestSchema,
    UpdateTagsForDomainResponse: UpdateTagsForDomainResponseSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515UpdatetagsfordomainModel.UpdateTagsForDomainHeaders,
    body: 'UpdateTagsForDomainRequest',
    response: {
      200: 'UpdateTagsForDomainResponse',
      480: 'InvalidInput',
      481: 'OperationLimitExceeded',
      482: 'UnsupportedTLD',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation adds or updates tags for a specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
      operationId: 'UpdateTagsForDomain',
    },
  })
