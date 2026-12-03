import { Elysia } from 'elysia'
import {
  DeleteRegistrationCodeResponseSchema,
  GetRegistrationCodeResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  RegistrationCodeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { RegistrationcodeModel } from './model'

export const registrationcode = new Elysia()
  .model({
    DeleteRegistrationCodeResponse: DeleteRegistrationCodeResponseSchema,
    GetRegistrationCodeResponse: GetRegistrationCodeResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    RegistrationCode: RegistrationCodeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/registrationcode', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RegistrationcodeModel.GetRegistrationCodeHeaders,
    response: {
      200: 'GetRegistrationCodeResponse',
      480: 'ThrottlingException',
      481: 'UnauthorizedException',
      482: 'ServiceUnavailableException',
      483: 'InternalFailureException',
      484: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a registration code used to register a CA certificate with IoT.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetRegistrationCode</a> action.</p>',
      operationId: 'GetRegistrationCode',
    },
  })
  .delete('/registrationcode', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RegistrationcodeModel.DeleteRegistrationCodeHeaders,
    response: {
      200: 'DeleteRegistrationCodeResponse',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a CA certificate registration code.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteRegistrationCode</a> action.</p>',
      operationId: 'DeleteRegistrationCode',
    },
  })
