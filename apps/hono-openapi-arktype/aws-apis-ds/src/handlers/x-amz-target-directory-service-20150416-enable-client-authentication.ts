import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidClientAuthStatusExceptionSchema,
  EnableClientAuthenticationResultSchema,
  EnableClientAuthenticationRequestSchema,
  NoAvailableCertificateExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416EnableClientAuthenticationHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication',
  describeRoute({
    operationId: 'EnableClientAuthentication',
    description: 'Enables alternative client authentication methods for the specified directory.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(EnableClientAuthenticationResultSchema) },
        },
      },
      '480': {
        description: 'DirectoryDoesNotExistException',
        content: { 'application/json': { schema: resolver(DirectoryDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '482': {
        description: 'InvalidClientAuthStatusException',
        content: {
          'application/json': { schema: resolver(InvalidClientAuthStatusExceptionSchema) },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'NoAvailableCertificateException',
        content: {
          'application/json': { schema: resolver(NoAvailableCertificateExceptionSchema) },
        },
      },
      '485': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '486': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DirectoryService_20150416.EnableClientAuthentication'",
    }),
  ),
  validator('json', EnableClientAuthenticationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
