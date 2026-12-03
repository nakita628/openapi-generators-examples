import { Elysia } from 'elysia'
import {
  AgreementIdSchema,
  AgreementStatusTypeSchema,
  CreateAgreementRequestSchema,
  CreateAgreementResponseSchema,
  DescriptionSchema,
  HomeDirectorySchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ProfileIdSchema,
  ResourceExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceCreateagreementModel } from './model'

export const xAmzTargetTransferserviceCreateagreement = new Elysia()
  .model({
    AgreementId: AgreementIdSchema,
    AgreementStatusType: AgreementStatusTypeSchema,
    CreateAgreementRequest: CreateAgreementRequestSchema,
    CreateAgreementResponse: CreateAgreementResponseSchema,
    Description: DescriptionSchema,
    HomeDirectory: HomeDirectorySchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProfileId: ProfileIdSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.CreateAgreement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceCreateagreementModel.CreateAgreementHeaders,
    body: 'CreateAgreementRequest',
    response: {
      200: 'CreateAgreementResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceExistsException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an agreement. An agreement is a bilateral trading partner agreement, or partnership, between an Transfer Family server and an AS2 process. The agreement defines the file and message transfer relationship between the server and the AS2 process. To define an agreement, Transfer Family combines a server, local profile, partner profile, certificate, and other attributes.</p> <p>The partner is identified with the <code>PartnerProfileId</code>, and the AS2 process is identified with the <code>LocalProfileId</code>.</p>',
      operationId: 'CreateAgreement',
    },
  })
