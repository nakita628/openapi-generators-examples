import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DisableRadiusResultSchema,
  DisableRadiusRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DisableRadiusHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DisableRadius',
  describeRoute({
    operationId: 'DisableRadius',
    description:
      'Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisableRadiusResultSchema) } },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('DirectoryService_20150416.DisableRadius'),
    }),
  ),
  validator('json', DisableRadiusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
