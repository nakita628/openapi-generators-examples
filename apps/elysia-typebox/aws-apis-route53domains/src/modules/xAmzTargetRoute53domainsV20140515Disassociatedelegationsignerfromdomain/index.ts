import { Elysia } from 'elysia'
import {
  DisassociateDelegationSignerFromDomainRequestSchema,
  DisassociateDelegationSignerFromDomainResponseSchema,
  DomainNameSchema,
  DuplicateRequestSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  StringSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515DisassociatedelegationsignerfromdomainModel } from './model'

export const xAmzTargetRoute53domainsV20140515Disassociatedelegationsignerfromdomain = new Elysia()
  .model({
    DisassociateDelegationSignerFromDomainRequest:
      DisassociateDelegationSignerFromDomainRequestSchema,
    DisassociateDelegationSignerFromDomainResponse:
      DisassociateDelegationSignerFromDomainResponseSchema,
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    String: StringSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515DisassociatedelegationsignerfromdomainModel.DisassociateDelegationSignerFromDomainHeaders,
      body: 'DisassociateDelegationSignerFromDomainRequest',
      response: {
        200: 'DisassociateDelegationSignerFromDomainResponse',
        480: 'DuplicateRequest',
        481: 'InvalidInput',
        482: 'OperationLimitExceeded',
        483: 'TLDRulesViolation',
        484: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          'Deletes a delegation signer (DS) record in the registry zone for this domain name.',
        operationId: 'DisassociateDelegationSignerFromDomain',
      },
    },
  )
