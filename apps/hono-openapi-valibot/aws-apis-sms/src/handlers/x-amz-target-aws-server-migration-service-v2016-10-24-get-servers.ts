import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  GetServersResponseSchema,
  GetServersRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024GetServersHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
  describeRoute({
    operationId: 'GetServers',
    description:
      '<p>Describes the servers in your server catalog.</p> <p>Before you can describe your servers, you must import them using <a>ImportServerCatalog</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetServersResponseSchema) } },
      },
      '480': {
        description: 'UnauthorizedOperationException',
        content: { 'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
        },
      },
      '483': {
        description: 'InternalError',
        content: { 'application/json': { schema: resolver(InternalErrorSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('AWSServerMigrationService_V2016_10_24.GetServers'),
    }),
  ),
  validator('json', GetServersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
