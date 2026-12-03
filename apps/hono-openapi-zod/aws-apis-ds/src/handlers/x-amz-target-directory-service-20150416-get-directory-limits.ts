import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  GetDirectoryLimitsResultSchema,
  GetDirectoryLimitsRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416GetDirectoryLimitsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits',
  describeRoute({
    operationId: 'GetDirectoryLimits',
    description: 'Obtains directory limit information for the current Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDirectoryLimitsResultSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.GetDirectoryLimits'),
    }),
  ),
  validator('json', GetDirectoryLimitsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
