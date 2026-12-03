import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  DuplicateRequestSchema,
  FIAuthKeySchema,
  GlueIpSchema,
  GlueIpListSchema,
  HostNameSchema,
  InvalidInputSchema,
  NameserverSchema,
  NameserverListSchema,
  OperationIdSchema,
  OperationLimitExceededSchema,
  TLDRulesViolationSchema,
  UnsupportedTLDSchema,
  UpdateDomainNameserversRequestSchema,
  UpdateDomainNameserversResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515UpdatedomainnameserversModel } from './model'

export const xAmzTargetRoute53domainsV20140515Updatedomainnameservers = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    DuplicateRequest: DuplicateRequestSchema,
    FIAuthKey: FIAuthKeySchema,
    GlueIp: GlueIpSchema,
    GlueIpList: GlueIpListSchema,
    HostName: HostNameSchema,
    InvalidInput: InvalidInputSchema,
    Nameserver: NameserverSchema,
    NameserverList: NameserverListSchema,
    OperationId: OperationIdSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    TLDRulesViolation: TLDRulesViolationSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
    UpdateDomainNameserversRequest: UpdateDomainNameserversRequestSchema,
    UpdateDomainNameserversResponse: UpdateDomainNameserversResponseSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515UpdatedomainnameserversModel.UpdateDomainNameserversHeaders,
      body: 'UpdateDomainNameserversRequest',
      response: {
        200: 'UpdateDomainNameserversResponse',
        480: 'InvalidInput',
        481: 'DuplicateRequest',
        482: 'TLDRulesViolation',
        483: 'OperationLimitExceeded',
        484: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          '<p>This operation replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.</p>',
        operationId: 'UpdateDomainNameservers',
      },
    },
  )
