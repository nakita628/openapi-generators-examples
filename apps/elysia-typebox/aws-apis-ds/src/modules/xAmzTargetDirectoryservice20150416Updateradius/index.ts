import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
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
  UpdateRadiusRequestSchema,
  UpdateRadiusResultSchema,
  UseSameUsernameSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416UpdateradiusModel } from './model'

export const xAmzTargetDirectoryservice20150416Updateradius = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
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
    UpdateRadiusRequest: UpdateRadiusRequestSchema,
    UpdateRadiusResult: UpdateRadiusResultSchema,
    UseSameUsername: UseSameUsernameSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.UpdateRadius', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416UpdateradiusModel.UpdateRadiusHeaders,
    body: 'UpdateRadiusRequest',
    response: {
      200: 'UpdateRadiusResult',
      480: 'InvalidParameterException',
      481: 'EntityDoesNotExistException',
      482: 'ClientException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Updates the Remote Authentication Dial In User Service (RADIUS) server information for an AD Connector or Microsoft AD directory.',
      operationId: 'UpdateRadius',
    },
  })
