import { Elysia } from 'elysia'
import {
  CertificateArnSchema,
  CertificateConflictExceptionSchema,
  CertificateIdSchema,
  CertificateStateExceptionSchema,
  CertificateValidationExceptionSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  RegisterCertificateResponseSchema,
  RegisterCertificateWithoutCAResponseSchema,
  ResourceAlreadyExistsExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { CertificateModel } from './model'

export const certificate = new Elysia()
  .model({
    CertificateArn: CertificateArnSchema,
    CertificateConflictException: CertificateConflictExceptionSchema,
    CertificateId: CertificateIdSchema,
    CertificateStateException: CertificateStateExceptionSchema,
    CertificateValidationException: CertificateValidationExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    RegisterCertificateResponse: RegisterCertificateResponseSchema,
    RegisterCertificateWithoutCAResponse: RegisterCertificateWithoutCAResponseSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/certificate/register', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: CertificateModel.RegisterCertificateQuery,
    headers: CertificateModel.RegisterCertificateHeaders,
    body: CertificateModel.RegisterCertificateBody,
    response: {
      200: 'RegisterCertificateResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'InvalidRequestException',
      482: 'CertificateValidationException',
      483: 'CertificateStateException',
      484: 'CertificateConflictException',
      485: 'ThrottlingException',
      486: 'UnauthorizedException',
      487: 'ServiceUnavailableException',
      488: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers a device certificate with IoT in the same <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate mode</a> as the signing CA. If you have more than one CA certificate that has the same subject field, you must specify the CA certificate that was used to sign the device certificate being registered.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterCertificate</a> action.</p>',
      operationId: 'RegisterCertificate',
    },
  })
  .post('/certificate/register-no-ca', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CertificateModel.RegisterCertificateWithoutCAHeaders,
    body: CertificateModel.RegisterCertificateWithoutCABody,
    response: {
      200: 'RegisterCertificateWithoutCAResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'InvalidRequestException',
      482: 'CertificateStateException',
      483: 'CertificateValidationException',
      484: 'ThrottlingException',
      485: 'UnauthorizedException',
      486: 'ServiceUnavailableException',
      487: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Register a certificate that does not have a certificate authority (CA). For supported certificates, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html#x509-cert-algorithms"> Certificate signing algorithms supported by IoT</a>. ',
      operationId: 'RegisterCertificateWithoutCA',
    },
  })
