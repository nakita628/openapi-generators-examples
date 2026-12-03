import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  RegisterCertificateResultSchema,
  RegisterCertificateRequestSchema,
  InvalidCertificateExceptionSchema,
  CertificateLimitExceededExceptionSchema,
  CertificateAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416RegisterCertificateHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RegisterCertificate',
  describeRoute({
    operationId: 'RegisterCertificate',
    description: 'Registers a certificate for a secure LDAP or client certificate authentication.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RegisterCertificateResultSchema) } },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'DirectoryDoesNotExistException',
        content: { 'application/json': { schema: resolver(DirectoryDoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'InvalidCertificateException',
        content: { 'application/json': { schema: resolver(InvalidCertificateExceptionSchema) } },
      },
      '483': {
        description: 'CertificateLimitExceededException',
        content: {
          'application/json': { schema: resolver(CertificateLimitExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'CertificateAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(CertificateAlreadyExistsExceptionSchema) },
        },
      },
      '485': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '486': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '487': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '488': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.RegisterCertificate'),
    }),
  ),
  validator('json', RegisterCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
