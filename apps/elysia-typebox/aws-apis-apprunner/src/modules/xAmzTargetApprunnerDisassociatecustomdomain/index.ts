import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  CertificateValidationRecordSchema,
  CertificateValidationRecordListSchema,
  CertificateValidationRecordStatusSchema,
  CustomDomainSchema,
  CustomDomainAssociationStatusSchema,
  DisassociateCustomDomainRequestSchema,
  DisassociateCustomDomainResponseSchema,
  DomainNameSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidStateExceptionSchema,
  NullableBooleanSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  VpcDNSTargetSchema,
  VpcDNSTargetListSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDisassociatecustomdomainModel } from './model'

export const xAmzTargetApprunnerDisassociatecustomdomain = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    CertificateValidationRecord: CertificateValidationRecordSchema,
    CertificateValidationRecordList: CertificateValidationRecordListSchema,
    CertificateValidationRecordStatus: CertificateValidationRecordStatusSchema,
    CustomDomain: CustomDomainSchema,
    CustomDomainAssociationStatus: CustomDomainAssociationStatusSchema,
    DisassociateCustomDomainRequest: DisassociateCustomDomainRequestSchema,
    DisassociateCustomDomainResponse: DisassociateCustomDomainResponseSchema,
    DomainName: DomainNameSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    VpcDNSTarget: VpcDNSTargetSchema,
    VpcDNSTargetList: VpcDNSTargetListSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DisassociateCustomDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerDisassociatecustomdomainModel.DisassociateCustomDomainHeaders,
    body: 'DisassociateCustomDomainRequest',
    response: {
      200: 'DisassociateCustomDomainResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
      483: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disassociate a custom domain name from an App Runner service.</p> <p>Certificates tracking domain validity are associated with a custom domain and are stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide">AWS Certificate Manager (ACM)</a>. These certificates aren\'t deleted as part of this action. App Runner delays certificate deletion for 30 days after a domain is disassociated from your service.</p>',
      operationId: 'DisassociateCustomDomain',
    },
  })
