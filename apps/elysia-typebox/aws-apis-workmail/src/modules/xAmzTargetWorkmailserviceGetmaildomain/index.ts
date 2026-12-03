import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DnsRecordSchema,
  DnsRecordVerificationStatusSchema,
  DnsRecordsSchema,
  GetMailDomainRequestSchema,
  GetMailDomainResponseSchema,
  InvalidParameterExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  StringSchema,
  WorkMailDomainNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetmaildomainModel } from './model'

export const xAmzTargetWorkmailserviceGetmaildomain = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DnsRecord: DnsRecordSchema,
    DnsRecordVerificationStatus: DnsRecordVerificationStatusSchema,
    DnsRecords: DnsRecordsSchema,
    GetMailDomainRequest: GetMailDomainRequestSchema,
    GetMailDomainResponse: GetMailDomainResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MailDomainNotFoundException: MailDomainNotFoundExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    String: StringSchema,
    WorkMailDomainName: WorkMailDomainNameSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetMailDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceGetmaildomainModel.GetMailDomainHeaders,
    body: 'GetMailDomainRequest',
    response: {
      200: 'GetMailDomainResponse',
      480: 'MailDomainNotFoundException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Gets details for a mail domain, including domain records required to configure your domain with recommended security.',
      operationId: 'GetMailDomain',
    },
  })
