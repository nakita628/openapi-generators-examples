import { Elysia } from 'elysia'
import {
  ExternalIdSchema,
  HomeDirectorySchema,
  HomeDirectoryMapEntrySchema,
  HomeDirectoryMappingsSchema,
  HomeDirectoryTypeSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  MapEntrySchema,
  MapTargetSchema,
  PolicySchema,
  PosixIdSchema,
  PosixProfileSchema,
  ResourceExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  SecondaryGidsSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateAccessRequestSchema,
  UpdateAccessResponseSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUpdateaccessModel } from './model'

export const xAmzTargetTransferserviceUpdateaccess = new Elysia()
  .model({
    ExternalId: ExternalIdSchema,
    HomeDirectory: HomeDirectorySchema,
    HomeDirectoryMapEntry: HomeDirectoryMapEntrySchema,
    HomeDirectoryMappings: HomeDirectoryMappingsSchema,
    HomeDirectoryType: HomeDirectoryTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MapEntry: MapEntrySchema,
    MapTarget: MapTargetSchema,
    Policy: PolicySchema,
    PosixId: PosixIdSchema,
    PosixProfile: PosixProfileSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    SecondaryGids: SecondaryGidsSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateAccessRequest: UpdateAccessRequestSchema,
    UpdateAccessResponse: UpdateAccessResponseSchema,
  })
  .post('/#X-Amz-Target=TransferService.UpdateAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUpdateaccessModel.UpdateAccessHeaders,
    body: 'UpdateAccessRequest',
    response: {
      200: 'UpdateAccessResponse',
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
        'Allows you to update parameters for the access specified in the <code>ServerID</code> and <code>ExternalID</code> parameters.',
      operationId: 'UpdateAccess',
    },
  })
