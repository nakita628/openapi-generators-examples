import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DomainListFileUrlSchema,
  FirewallDomainImportOperationSchema,
  FirewallDomainListStatusSchema,
  ImportFirewallDomainsRequestSchema,
  ImportFirewallDomainsResponseSchema,
  InternalServiceErrorExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverImportfirewalldomainsModel } from './model'

export const xAmzTargetRoute53resolverImportfirewalldomains = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DomainListFileUrl: DomainListFileUrlSchema,
    FirewallDomainImportOperation: FirewallDomainImportOperationSchema,
    FirewallDomainListStatus: FirewallDomainListStatusSchema,
    ImportFirewallDomainsRequest: ImportFirewallDomainsRequestSchema,
    ImportFirewallDomainsResponse: ImportFirewallDomainsResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.ImportFirewallDomains', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverImportfirewalldomainsModel.ImportFirewallDomainsHeaders,
    body: 'ImportFirewallDomainsRequest',
    response: {
      200: 'ImportFirewallDomainsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'LimitExceededException',
      484: 'ConflictException',
      485: 'InternalServiceErrorException',
      486: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Imports domain names from a file into a domain list, for use in a DNS firewall rule group. </p> <p>Each domain specification in your domain list must satisfy the following requirements: </p> <ul> <li> <p>It can optionally start with <code>*</code> (asterisk).</p> </li> <li> <p>With the exception of the optional starting asterisk, it must only contain the following characters: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (hyphen).</p> </li> <li> <p>It must be from 1-255 characters in length. </p> </li> </ul>',
      operationId: 'ImportFirewallDomains',
    },
  })
