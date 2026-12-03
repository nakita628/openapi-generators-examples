import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  DomainArnSchema,
  DomainDetailsSchema,
  DomainIdSchema,
  DomainListSchema,
  DomainNameSchema,
  DomainStatusSchema,
  LastModifiedTimeSchema,
  ListDomainsRequestSchema,
  ListDomainsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  String1024Schema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListdomainsModel } from './model'

export const xAmzTargetSagemakerListdomains = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    DomainArn: DomainArnSchema,
    DomainDetails: DomainDetailsSchema,
    DomainId: DomainIdSchema,
    DomainList: DomainListSchema,
    DomainName: DomainNameSchema,
    DomainStatus: DomainStatusSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListDomainsRequest: ListDomainsRequestSchema,
    ListDomainsResponse: ListDomainsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    String1024: String1024Schema,
  })
  .post('/#X-Amz-Target=SageMaker.ListDomains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListdomainsModel.ListDomainsQuery,
    headers: XAmzTargetSagemakerListdomainsModel.ListDomainsHeaders,
    body: 'ListDomainsRequest',
    response: { 200: 'ListDomainsResponse' },
    detail: { tags: [], description: 'Lists the domains.', operationId: 'ListDomains' },
  })
