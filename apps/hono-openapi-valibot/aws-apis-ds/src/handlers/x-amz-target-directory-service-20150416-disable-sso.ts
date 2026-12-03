import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DirectoryService_20150416.DisableSso'),
    }),
  ),
  validator('json', DisableSsoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
