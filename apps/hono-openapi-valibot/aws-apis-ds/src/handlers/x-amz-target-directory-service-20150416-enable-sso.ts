import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  AuthenticationFailedExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  EnableSsoResultSchema,
  EnableSsoRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416EnableSsoHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableSso',
  describeRoute({
    operationId: 'EnableSso',
    description:
      'Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(EnableSsoResultSchema) } },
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
      'x-amz-target': v.literal('DirectoryService_20150416.EnableSso'),
    }),
  ),
  validator('json', EnableSsoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
