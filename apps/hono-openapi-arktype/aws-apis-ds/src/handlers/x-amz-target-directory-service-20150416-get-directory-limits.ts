import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DirectoryService_20150416.GetDirectoryLimits'",
    }),
  ),
  validator('json', GetDirectoryLimitsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
