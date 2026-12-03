import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DomainNameSchema,
  DomainSummarySchema,
  DomainSummaryListSchema,
  FilterConditionSchema,
  FilterConditionsSchema,
  InvalidInputSchema,
  ListDomainsAttributeNameSchema,
  ListDomainsRequestSchema,
  ListDomainsResponseSchema,
  OperatorSchema,
  PageMarkerSchema,
  PageMaxItemsSchema,
  SortConditionSchema,
  SortOrderSchema,
  TimestampSchema,
  ValueSchema,
  ValuesSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515ListdomainsModel } from './model'

export const xAmzTargetRoute53domainsV20140515Listdomains = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DomainName: DomainNameSchema,
    DomainSummary: DomainSummarySchema,
    DomainSummaryList: DomainSummaryListSchema,
    FilterCondition: FilterConditionSchema,
    FilterConditions: FilterConditionsSchema,
    InvalidInput: InvalidInputSchema,
    ListDomainsAttributeName: ListDomainsAttributeNameSchema,
    ListDomainsRequest: ListDomainsRequestSchema,
    ListDomainsResponse: ListDomainsResponseSchema,
    Operator: OperatorSchema,
    PageMarker: PageMarkerSchema,
    PageMaxItems: PageMaxItemsSchema,
    SortCondition: SortConditionSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
    Value: ValueSchema,
    Values: ValuesSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.ListDomains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53domainsV20140515ListdomainsModel.ListDomainsQuery,
    headers: XAmzTargetRoute53domainsV20140515ListdomainsModel.ListDomainsHeaders,
    body: 'ListDomainsRequest',
    response: { 200: 'ListDomainsResponse', 480: 'InvalidInput' },
    detail: {
      tags: [],
      description:
        'This operation returns all the domain names registered with Amazon Route 53 for the current Amazon Web Services account if no filtering conditions are used.',
      operationId: 'ListDomains',
    },
  })
