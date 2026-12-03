import { Elysia } from 'elysia'
import {
  DeleteTagsForDomainRequestSchema,
  DeleteTagsForDomainResponseSchema,
  DomainNameSchema,
  InvalidInputSchema,
  OperationLimitExceededSchema,
  TagKeySchema,
  TagKeyListSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515DeletetagsfordomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Deletetagsfordomain = new Elysia()
  .model({
    DeleteTagsForDomainRequest: DeleteTagsForDomainRequestSchema,
    DeleteTagsForDomainResponse: DeleteTagsForDomainResponseSchema,
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515DeletetagsfordomainModel.DeleteTagsForDomainHeaders,
    body: 'DeleteTagsForDomainRequest',
    response: {
      200: 'DeleteTagsForDomainResponse',
      480: 'InvalidInput',
      481: 'OperationLimitExceeded',
      482: 'UnsupportedTLD',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation deletes the specified tags for a domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
      operationId: 'DeleteTagsForDomain',
    },
  })
