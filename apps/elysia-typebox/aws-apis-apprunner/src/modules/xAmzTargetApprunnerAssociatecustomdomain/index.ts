import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  AssociateCustomDomainRequestSchema,
  AssociateCustomDomainResponseSchema,
  CertificateValidationRecordSchema,
  CertificateValidationRecordListSchema,
  CertificateValidationRecordStatusSchema,
  CustomDomainSchema,
  CustomDomainAssociationStatusSchema,
  DomainNameSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidStateExceptionSchema,
  NullableBooleanSchema,
  StringSchema,
  VpcDNSTargetSchema,
  VpcDNSTargetListSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerAssociatecustomdomainModel } from './model'

export const xAmzTargetApprunnerAssociatecustomdomain = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    AssociateCustomDomainRequest: AssociateCustomDomainRequestSchema,
    AssociateCustomDomainResponse: AssociateCustomDomainResponseSchema,
    CertificateValidationRecord: CertificateValidationRecordSchema,
    CertificateValidationRecordList: CertificateValidationRecordListSchema,
    CertificateValidationRecordStatus: CertificateValidationRecordStatusSchema,
    CustomDomain: CustomDomainSchema,
    CustomDomainAssociationStatus: CustomDomainAssociationStatusSchema,
    DomainName: DomainNameSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    String: StringSchema,
    VpcDNSTarget: VpcDNSTargetSchema,
    VpcDNSTargetList: VpcDNSTargetListSchema,
  })
  .post('/#X-Amz-Target=AppRunner.AssociateCustomDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerAssociatecustomdomainModel.AssociateCustomDomainHeaders,
    body: 'AssociateCustomDomainRequest',
    response: {
      200: 'AssociateCustomDomainResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Associate your own domain name with the App Runner subdomain URL of your App Runner service.</p> <p>After you call <code>AssociateCustomDomain</code> and receive a successful response, use the information in the <a>CustomDomain</a> record that\'s returned to add CNAME records to your Domain Name System (DNS). For each mapped domain name, add a mapping to the target App Runner subdomain and one or more certificate validation records. App Runner then performs DNS validation to verify that you own or control the domain name that you associated. App Runner tracks domain validity in a certificate stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide">AWS Certificate Manager (ACM)</a>.</p>',
      operationId: 'AssociateCustomDomain',
    },
  })
