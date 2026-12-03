import { Elysia } from 'elysia'
import {
  CreateAccessRequestSchema,
  CreateAccessResponseSchema,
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
} from '../../components/schemas'
import { XAmzTargetTransferserviceCreateaccessModel } from './model'

export const xAmzTargetTransferserviceCreateaccess = new Elysia()
  .model({
    CreateAccessRequest: CreateAccessRequestSchema,
    CreateAccessResponse: CreateAccessResponseSchema,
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
  })
  .post('/#X-Amz-Target=TransferService.CreateAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceCreateaccessModel.CreateAccessHeaders,
    body: 'CreateAccessRequest',
    response: {
      200: 'CreateAccessResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceExistsException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Used by administrators to choose which groups in the directory should have access to upload and download files over the enabled protocols using Transfer Family. For example, a Microsoft Active Directory might contain 50,000 users, but only a small fraction might need the ability to transfer files to the server. An administrator can use <code>CreateAccess</code> to limit the access to the correct set of users who need this ability.',
      operationId: 'CreateAccess',
    },
  })
