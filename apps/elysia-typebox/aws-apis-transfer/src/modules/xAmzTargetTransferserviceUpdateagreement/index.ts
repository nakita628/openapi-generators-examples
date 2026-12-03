import { Elysia } from 'elysia'
import {
  AgreementIdSchema,
  AgreementStatusTypeSchema,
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
  ThrottlingExceptionSchema,
  UpdateAgreementRequestSchema,
  UpdateAgreementResponseSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUpdateagreementModel } from './model'

export const xAmzTargetTransferserviceUpdateagreement = new Elysia()
  .model({
    AgreementId: AgreementIdSchema,
    AgreementStatusType: AgreementStatusTypeSchema,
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
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateAgreementRequest: UpdateAgreementRequestSchema,
    UpdateAgreementResponse: UpdateAgreementResponseSchema,
  })
  .post('/#X-Amz-Target=TransferService.UpdateAgreement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUpdateagreementModel.UpdateAgreementHeaders,
    body: 'UpdateAgreementRequest',
    response: {
      200: 'UpdateAgreementResponse',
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
        'Updates some of the parameters for an existing agreement. Provide the <code>AgreementId</code> and the <code>ServerId</code> for the agreement that you want to update, along with the new values for the parameters to update.',
      operationId: 'UpdateAgreement',
    },
  })
