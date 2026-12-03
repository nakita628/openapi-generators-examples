import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  EnableLDAPSRequestSchema,
  EnableLDAPSResultSchema,
  InvalidLDAPSStatusExceptionSchema,
  InvalidParameterExceptionSchema,
  LDAPSTypeSchema,
  NoAvailableCertificateExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416EnableldapsModel } from './model'

export const xAmzTargetDirectoryservice20150416Enableldaps = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EnableLDAPSRequest: EnableLDAPSRequestSchema,
    EnableLDAPSResult: EnableLDAPSResultSchema,
    InvalidLDAPSStatusException: InvalidLDAPSStatusExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LDAPSType: LDAPSTypeSchema,
    NoAvailableCertificateException: NoAvailableCertificateExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.EnableLDAPS', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416EnableldapsModel.EnableLDAPSHeaders,
    body: 'EnableLDAPSRequest',
    response: {
      200: 'EnableLDAPSResult',
      480: 'DirectoryUnavailableException',
      481: 'DirectoryDoesNotExistException',
      482: 'NoAvailableCertificateException',
      483: 'InvalidLDAPSStatusException',
      484: 'UnsupportedOperationException',
      485: 'InvalidParameterException',
      486: 'ClientException',
      487: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Activates the switch for the specific directory to always use LDAP secure calls.',
      operationId: 'EnableLDAPS',
    },
  })
