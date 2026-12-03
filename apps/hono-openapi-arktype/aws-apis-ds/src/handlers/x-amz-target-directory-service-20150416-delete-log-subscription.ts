import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DeleteLogSubscriptionResultSchema,
  DeleteLogSubscriptionRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DeleteLogSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription',
  describeRoute({
    operationId: 'DeleteLogSubscription',
    description: 'Deletes the specified log subscription.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteLogSubscriptionResultSchema) } },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '482': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': "'DirectoryService_20150416.DeleteLogSubscription'",
    }),
  ),
  validator('json', DeleteLogSubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
