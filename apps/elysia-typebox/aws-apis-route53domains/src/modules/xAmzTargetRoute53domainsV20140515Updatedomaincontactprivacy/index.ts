import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DomainNameSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
  UpdateDomainContactPrivacyRequestSchema,
  UpdateDomainContactPrivacyResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515UpdatedomaincontactprivacyModel } from './model'

export const xAmzTargetRoute53domainsV20140515Updatedomaincontactprivacy = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
    UpdateDomainContactPrivacyRequest: UpdateDomainContactPrivacyRequestSchema,
    UpdateDomainContactPrivacyResponse: UpdateDomainContactPrivacyResponseSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515UpdatedomaincontactprivacyModel.UpdateDomainContactPrivacyHeaders,
      body: 'UpdateDomainContactPrivacyRequest',
      response: {
        200: 'UpdateDomainContactPrivacyResponse',
        480: 'InvalidInput',
        481: 'DuplicateRequest',
        482: 'TLDRulesViolation',
        483: 'OperationLimitExceeded',
        484: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          '<p>This operation updates the specified domain contact\'s privacy setting. When privacy protection is enabled, contact information such as email address is replaced either with contact information for Amazon Registrar (for .com, .net, and .org domains) or with contact information for our registrar associate, Gandi.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>This operation affects only the contact information for the specified contact type (administrative, registrant, or technical). If the request succeeds, Amazon Route 53 returns an operation ID that you can use with <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to track the progress and completion of the action. If the request doesn\'t complete successfully, the domain registrant will be notified by email.</p> <important> <p>By disabling the privacy service via API, you consent to the publication of the contact information provided for this domain via the public WHOIS database. You certify that you are the registrant of this domain name and have the authority to make this decision. You may withdraw your consent at any time by enabling privacy protection using either <code>UpdateDomainContactPrivacy</code> or the Route 53 console. Enabling privacy protection removes the contact information provided for this domain from the WHOIS database. For more information on our privacy practices, see <a href="https://aws.amazon.com/privacy/">https://aws.amazon.com/privacy/</a>.</p> </important>',
        operationId: 'UpdateDomainContactPrivacy',
      },
    },
  )
