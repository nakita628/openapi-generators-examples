import { Elysia } from 'elysia'
import {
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
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  SecondaryGidsSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateUserRequestSchema,
  UpdateUserResponseSchema,
  UserNameSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUpdateuserModel } from './model'

export const xAmzTargetTransferserviceUpdateuser = new Elysia()
  .model({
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
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    SecondaryGids: SecondaryGidsSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateUserRequest: UpdateUserRequestSchema,
    UpdateUserResponse: UpdateUserResponseSchema,
    UserName: UserNameSchema,
  })
  .post('/#X-Amz-Target=TransferService.UpdateUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUpdateuserModel.UpdateUserHeaders,
    body: 'UpdateUserRequest',
    response: {
      200: 'UpdateUserResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns new properties to a user. Parameters you pass modify any or all of the following: the home directory, role, and policy for the <code>UserName</code> and <code>ServerId</code> you specify.</p> <p>The response returns the <code>ServerId</code> and the <code>UserName</code> for the updated user.</p>',
      operationId: 'UpdateUser',
    },
  })
