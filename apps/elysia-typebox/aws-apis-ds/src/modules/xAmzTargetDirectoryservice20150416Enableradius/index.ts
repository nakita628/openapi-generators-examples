import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
  EnableRadiusRequestSchema,
  EnableRadiusResultSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  PortNumberSchema,
  RadiusAuthenticationProtocolSchema,
  RadiusDisplayLabelSchema,
  RadiusRetriesSchema,
  RadiusSettingsSchema,
  RadiusSharedSecretSchema,
  RadiusTimeoutSchema,
  ServerSchema,
  ServersSchema,
  ServiceExceptionSchema,
  UseSameUsernameSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416EnableradiusModel } from './model'

export const xAmzTargetDirectoryservice20150416Enableradius = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EnableRadiusRequest: EnableRadiusRequestSchema,
    EnableRadiusResult: EnableRadiusResultSchema,
    EntityAlreadyExistsException: EntityAlreadyExistsExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PortNumber: PortNumberSchema,
    RadiusAuthenticationProtocol: RadiusAuthenticationProtocolSchema,
    RadiusDisplayLabel: RadiusDisplayLabelSchema,
    RadiusRetries: RadiusRetriesSchema,
    RadiusSettings: RadiusSettingsSchema,
    RadiusSharedSecret: RadiusSharedSecretSchema,
    RadiusTimeout: RadiusTimeoutSchema,
    Server: ServerSchema,
    Servers: ServersSchema,
    ServiceException: ServiceExceptionSchema,
    UseSameUsername: UseSameUsernameSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.EnableRadius', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416EnableradiusModel.EnableRadiusHeaders,
    body: 'EnableRadiusRequest',
    response: {
      200: 'EnableRadiusResult',
      480: 'InvalidParameterException',
      481: 'EntityAlreadyExistsException',
      482: 'EntityDoesNotExistException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Enables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.',
      operationId: 'EnableRadius',
    },
  })
