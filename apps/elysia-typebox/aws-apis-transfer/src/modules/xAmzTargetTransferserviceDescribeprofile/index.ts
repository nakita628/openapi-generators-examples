import { Elysia } from 'elysia'
import {
  ArnSchema,
  As2IdSchema,
  CertificateIdSchema,
  CertificateIdsSchema,
  DescribeProfileRequestSchema,
  DescribeProfileResponseSchema,
  DescribedProfileSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ProfileIdSchema,
  ProfileTypeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDescribeprofileModel } from './model'

export const xAmzTargetTransferserviceDescribeprofile = new Elysia()
  .model({
    Arn: ArnSchema,
    As2Id: As2IdSchema,
    CertificateId: CertificateIdSchema,
    CertificateIds: CertificateIdsSchema,
    DescribeProfileRequest: DescribeProfileRequestSchema,
    DescribeProfileResponse: DescribeProfileResponseSchema,
    DescribedProfile: DescribedProfileSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProfileId: ProfileIdSchema,
    ProfileType: ProfileTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=TransferService.DescribeProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDescribeprofileModel.DescribeProfileHeaders,
    body: 'DescribeProfileRequest',
    response: {
      200: 'DescribeProfileResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Returns the details of the profile that's specified by the <code>ProfileId</code>.",
      operationId: 'DescribeProfile',
    },
  })
