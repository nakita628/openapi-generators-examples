import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DomainNameSchema,
  DomainSuggestionSchema,
  DomainSuggestionsListSchema,
  GetDomainSuggestionsRequestSchema,
  GetDomainSuggestionsResponseSchema,
  IntegerSchema,
  InvalidInputSchema,
  StringSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515GetdomainsuggestionsModel } from './model'

export const xAmzTargetRoute53domainsV20140515Getdomainsuggestions = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DomainName: DomainNameSchema,
    DomainSuggestion: DomainSuggestionSchema,
    DomainSuggestionsList: DomainSuggestionsListSchema,
    GetDomainSuggestionsRequest: GetDomainSuggestionsRequestSchema,
    GetDomainSuggestionsResponse: GetDomainSuggestionsResponseSchema,
    Integer: IntegerSchema,
    InvalidInput: InvalidInputSchema,
    String: StringSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515GetdomainsuggestionsModel.GetDomainSuggestionsHeaders,
    body: 'GetDomainSuggestionsRequest',
    response: { 200: 'GetDomainSuggestionsResponse', 480: 'InvalidInput', 481: 'UnsupportedTLD' },
    detail: {
      tags: [],
      description: 'The GetDomainSuggestions operation returns a list of suggested domain names.',
      operationId: 'GetDomainSuggestions',
    },
  })
