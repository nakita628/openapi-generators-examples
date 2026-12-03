import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
  DisableRadiusRequestSchema,
  DisableRadiusResultSchema,
  EntityDoesNotExistExceptionSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DisableradiusModel } from './model'

export const xAmzTargetDirectoryservice20150416Disableradius = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DisableRadiusRequest: DisableRadiusRequestSchema,
    DisableRadiusResult: DisableRadiusResultSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DisableRadius', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DisableradiusModel.DisableRadiusHeaders,
    body: 'DisableRadiusRequest',
    response: {
      200: 'DisableRadiusResult',
      480: 'EntityDoesNotExistException',
      481: 'ClientException',
      482: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.',
      operationId: 'DisableRadius',
    },
  })
