import { Elysia } from 'elysia'
import {
  CurrentExpiryYearSchema,
  DomainNameSchema,
  DuplicateRequestSchema,
  DurationInYearsSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  RenewDomainRequestSchema,
  RenewDomainResponseSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515RenewdomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Renewdomain = new Elysia()
  .model({
    CurrentExpiryYear: CurrentExpiryYearSchema,
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    DurationInYears: DurationInYearsSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    RenewDomainRequest: RenewDomainRequestSchema,
    RenewDomainResponse: RenewDomainResponseSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.RenewDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515RenewdomainModel.RenewDomainHeaders,
    body: 'RenewDomainRequest',
    response: {
      200: 'RenewDomainResponse',
      480: 'InvalidInput',
      481: 'UnsupportedTLD',
      482: 'DuplicateRequest',
      483: 'TLDRulesViolation',
      484: 'OperationLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation renews a domain for the specified number of years. The cost of renewing your domain is billed to your Amazon Web Services account.</p> <p>We recommend that you renew your domain several weeks before the expiration date. Some TLD registries delete domains before the expiration date if you haven\'t renewed far enough in advance. For more information about renewing domain registration, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-renew.html">Renewing Registration for a Domain</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
      operationId: 'RenewDomain',
    },
  })
