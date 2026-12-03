import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  AuthenticationFailedExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  DisableSsoResultSchema,
  DisableSsoRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DisableSsoHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DisableSso',
  describeRoute({
    operationId: 'DisableSso',
    description: 'Disables single-sign on for a directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisableSsoResultSchema) } },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': { schema: resolver(InsufficientPermissionsExceptionSchema) },
        },
      },
      '482': {
        description: 'AuthenticationFailedException',
        content: { 'application/json': { schema: resolver(AuthenticationFailedExceptionSchema) } },
      },
      '483': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': z.literal('DirectoryService_20150416.DisableSso'),
    }),
  ),
  validator('json', DisableSsoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
