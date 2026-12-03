import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  AccessDeniedExceptionSchema,
  DisableClientAuthenticationResultSchema,
  DisableClientAuthenticationRequestSchema,
  InvalidClientAuthStatusExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DisableClientAuthenticationHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
  describeRoute({
    operationId: 'DisableClientAuthentication',
    description: 'Disables alternative client authentication methods for the specified directory. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisableClientAuthenticationResultSchema) },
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
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '485': {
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
      'x-amz-target': z.literal('DirectoryService_20150416.DisableClientAuthentication'),
    }),
  ),
  validator('json', DisableClientAuthenticationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
