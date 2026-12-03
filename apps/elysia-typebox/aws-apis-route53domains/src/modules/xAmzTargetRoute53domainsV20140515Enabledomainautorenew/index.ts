import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  EnableDomainAutoRenewRequestSchema,
  EnableDomainAutoRenewResponseSchema,
  InvalidInputSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515EnabledomainautorenewModel } from './model'

export const xAmzTargetRoute53domainsV20140515Enabledomainautorenew = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    EnableDomainAutoRenewRequest: EnableDomainAutoRenewRequestSchema,
    EnableDomainAutoRenewResponse: EnableDomainAutoRenewResponseSchema,
    InvalidInput: InvalidInputSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515EnabledomainautorenewModel.EnableDomainAutoRenewHeaders,
      body: 'EnableDomainAutoRenewRequest',
      response: {
        200: 'EnableDomainAutoRenewResponse',
        480: 'InvalidInput',
        481: 'UnsupportedTLD',
        482: 'TLDRulesViolation',
      },
      detail: {
        tags: [],
        description:
          '<p>This operation configures Amazon Route 53 to automatically renew the specified domain before the domain registration expires. The cost of renewing your domain registration is billed to your Amazon Web Services account.</p> <p>The period during which you can renew a domain name varies by TLD. For a list of TLDs and their renewal policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains That You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>. Route 53 requires that you renew before the end of the renewal period so we can complete processing before the deadline.</p>',
        operationId: 'EnableDomainAutoRenew',
      },
    },
  )
