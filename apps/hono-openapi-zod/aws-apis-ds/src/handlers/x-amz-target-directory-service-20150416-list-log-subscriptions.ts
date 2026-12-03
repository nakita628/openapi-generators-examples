import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListLogSubscriptionsResultSchema,
  ListLogSubscriptionsRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416ListLogSubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
  describeRoute({
    operationId: 'ListLogSubscriptions',
    description: 'Lists the active log subscriptions for the Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListLogSubscriptionsResultSchema) } },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
    'query',
    z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('DirectoryService_20150416.ListLogSubscriptions'),
    }),
  ),
  validator('json', ListLogSubscriptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
