import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  UnsupportedOperationExceptionSchema,
  CreateLogSubscriptionResultSchema,
  CreateLogSubscriptionRequestSchema,
  InsufficientPermissionsExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416CreateLogSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription',
  describeRoute({
    operationId: 'CreateLogSubscription',
    description:
      'Creates a subscription to forward real-time Directory Service domain controller security logs to the specified Amazon CloudWatch log group in your Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateLogSubscriptionResultSchema) } },
      },
      '480': {
        description: 'EntityAlreadyExistsException',
        content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '483': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': { schema: resolver(InsufficientPermissionsExceptionSchema) },
        },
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
      'x-amz-target': z.literal('DirectoryService_20150416.CreateLogSubscription'),
    }),
  ),
  validator('json', CreateLogSubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
