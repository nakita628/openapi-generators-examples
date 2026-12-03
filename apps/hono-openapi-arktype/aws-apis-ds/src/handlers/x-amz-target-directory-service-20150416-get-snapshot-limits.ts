import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  GetSnapshotLimitsResultSchema,
  GetSnapshotLimitsRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416GetSnapshotLimitsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits',
  describeRoute({
    operationId: 'GetSnapshotLimits',
    description: 'Obtains the manual snapshot limits for a directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSnapshotLimitsResultSchema) } },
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
      'x-amz-target': "'DirectoryService_20150416.GetSnapshotLimits'",
    }),
  ),
  validator('json', GetSnapshotLimitsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
