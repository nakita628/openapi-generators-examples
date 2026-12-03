import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DomainNameSchema,
  InvalidParameterExceptionSchema,
  ListMailDomainsRequestSchema,
  ListMailDomainsResponseSchema,
  MailDomainSummarySchema,
  MailDomainsSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListmaildomainsModel } from './model'

export const xAmzTargetWorkmailserviceListmaildomains = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DomainName: DomainNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListMailDomainsRequest: ListMailDomainsRequestSchema,
    ListMailDomainsResponse: ListMailDomainsResponseSchema,
    MailDomainSummary: MailDomainSummarySchema,
    MailDomains: MailDomainsSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListMailDomains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListmaildomainsModel.ListMailDomainsQuery,
    headers: XAmzTargetWorkmailserviceListmaildomainsModel.ListMailDomainsHeaders,
    body: 'ListMailDomainsRequest',
    response: {
      200: 'ListMailDomainsResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Lists the mail domains in a given WorkMail organization.',
      operationId: 'ListMailDomains',
    },
  })
