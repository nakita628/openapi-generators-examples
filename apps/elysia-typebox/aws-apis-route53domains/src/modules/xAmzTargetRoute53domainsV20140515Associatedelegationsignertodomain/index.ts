import { Elysia } from 'elysia'
import {
  AssociateDelegationSignerToDomainRequestSchema,
  AssociateDelegationSignerToDomainResponseSchema,
  DnssecLimitExceededSchema,
  DnssecPublicKeySchema,
  DnssecSigningAttributesSchema,
  DomainNameSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  NullableIntegerSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515AssociatedelegationsignertodomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Associatedelegationsignertodomain = new Elysia()
  .model({
    AssociateDelegationSignerToDomainRequest: AssociateDelegationSignerToDomainRequestSchema,
    AssociateDelegationSignerToDomainResponse: AssociateDelegationSignerToDomainResponseSchema,
    DnssecLimitExceeded: DnssecLimitExceededSchema,
    DnssecPublicKey: DnssecPublicKeySchema,
    DnssecSigningAttributes: DnssecSigningAttributesSchema,
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    NullableInteger: NullableIntegerSchema,
    OperationId: OperationIdSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515AssociatedelegationsignertodomainModel.AssociateDelegationSignerToDomainHeaders,
      body: 'AssociateDelegationSignerToDomainRequest',
      response: {
        200: 'AssociateDelegationSignerToDomainResponse',
        480: 'DuplicateRequest',
        481: 'InvalidInput',
        482: 'OperationLimitExceeded',
        483: 'TLDRulesViolation',
        484: 'UnsupportedTLD',
        485: 'DnssecLimitExceeded',
      },
      detail: {
        tags: [],
        description:
          '<p> Creates a delegation signer (DS) record in the registry zone for this domain name.</p> <p>Note that creating DS record at the registry impacts DNSSEC validation of your DNS records. This action may render your domain name unavailable on the internet if the steps are completed in the wrong order, or with incorrect timing. For more information about DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec.html">Configuring DNSSEC signing</a> in the <i>Route 53 developer guide</i>.</p>',
        operationId: 'AssociateDelegationSignerToDomain',
      },
    },
  )
