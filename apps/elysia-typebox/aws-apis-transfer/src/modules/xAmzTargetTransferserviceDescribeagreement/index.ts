import { Elysia } from 'elysia'
import {
  AgreementIdSchema,
  AgreementStatusTypeSchema,
  ArnSchema,
  DescribeAgreementRequestSchema,
  DescribeAgreementResponseSchema,
  DescribedAgreementSchema,
  DescriptionSchema,
  HomeDirectorySchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ProfileIdSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDescribeagreementModel } from './model'

export const xAmzTargetTransferserviceDescribeagreement = new Elysia()
  .model({
    AgreementId: AgreementIdSchema,
    AgreementStatusType: AgreementStatusTypeSchema,
    Arn: ArnSchema,
    DescribeAgreementRequest: DescribeAgreementRequestSchema,
    DescribeAgreementResponse: DescribeAgreementResponseSchema,
    DescribedAgreement: DescribedAgreementSchema,
    Description: DescriptionSchema,
    HomeDirectory: HomeDirectorySchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProfileId: ProfileIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=TransferService.DescribeAgreement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDescribeagreementModel.DescribeAgreementHeaders,
    body: 'DescribeAgreementRequest',
    response: {
      200: 'DescribeAgreementResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: "Describes the agreement that's identified by the <code>AgreementId</code>.",
      operationId: 'DescribeAgreement',
    },
  })
