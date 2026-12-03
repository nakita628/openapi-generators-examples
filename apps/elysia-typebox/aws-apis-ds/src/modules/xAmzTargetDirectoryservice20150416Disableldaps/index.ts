import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  DisableLDAPSRequestSchema,
  DisableLDAPSResultSchema,
  InvalidLDAPSStatusExceptionSchema,
  InvalidParameterExceptionSchema,
  LDAPSTypeSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DisableldapsModel } from './model'

export const xAmzTargetDirectoryservice20150416Disableldaps = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    DisableLDAPSRequest: DisableLDAPSRequestSchema,
    DisableLDAPSResult: DisableLDAPSResultSchema,
    InvalidLDAPSStatusException: InvalidLDAPSStatusExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LDAPSType: LDAPSTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DisableLDAPS', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DisableldapsModel.DisableLDAPSHeaders,
    body: 'DisableLDAPSRequest',
    response: {
      200: 'DisableLDAPSResult',
      480: 'DirectoryUnavailableException',
      481: 'DirectoryDoesNotExistException',
      482: 'InvalidLDAPSStatusException',
      483: 'UnsupportedOperationException',
      484: 'InvalidParameterException',
      485: 'ClientException',
      486: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Deactivates LDAP secure calls for the specified directory.',
      operationId: 'DisableLDAPS',
    },
  })
