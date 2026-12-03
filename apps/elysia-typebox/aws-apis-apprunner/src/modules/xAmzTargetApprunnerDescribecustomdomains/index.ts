import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  CertificateValidationRecordSchema,
  CertificateValidationRecordListSchema,
  CertificateValidationRecordStatusSchema,
  CustomDomainSchema,
  CustomDomainAssociationStatusSchema,
  CustomDomainListSchema,
  DescribeCustomDomainsMaxResultsSchema,
  DescribeCustomDomainsRequestSchema,
  DescribeCustomDomainsResponseSchema,
  DomainNameSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  NullableBooleanSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  VpcDNSTargetSchema,
  VpcDNSTargetListSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDescribecustomdomainsModel } from './model'

export const xAmzTargetApprunnerDescribecustomdomains = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    CertificateValidationRecord: CertificateValidationRecordSchema,
    CertificateValidationRecordList: CertificateValidationRecordListSchema,
    CertificateValidationRecordStatus: CertificateValidationRecordStatusSchema,
    CustomDomain: CustomDomainSchema,
    CustomDomainAssociationStatus: CustomDomainAssociationStatusSchema,
    CustomDomainList: CustomDomainListSchema,
    DescribeCustomDomainsMaxResults: DescribeCustomDomainsMaxResultsSchema,
    DescribeCustomDomainsRequest: DescribeCustomDomainsRequestSchema,
    DescribeCustomDomainsResponse: DescribeCustomDomainsResponseSchema,
    DomainName: DomainNameSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    VpcDNSTarget: VpcDNSTargetSchema,
    VpcDNSTargetList: VpcDNSTargetListSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DescribeCustomDomains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetApprunnerDescribecustomdomainsModel.DescribeCustomDomainsQuery,
    headers: XAmzTargetApprunnerDescribecustomdomainsModel.DescribeCustomDomainsHeaders,
    body: 'DescribeCustomDomainsRequest',
    response: {
      200: 'DescribeCustomDomainsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Return a description of custom domain names that are associated with an App Runner service.',
      operationId: 'DescribeCustomDomains',
    },
  })
