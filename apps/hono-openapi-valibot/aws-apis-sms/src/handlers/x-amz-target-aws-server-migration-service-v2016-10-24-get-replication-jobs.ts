import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  GetReplicationJobsResponseSchema,
  GetReplicationJobsRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024GetReplicationJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    describeRoute({
      operationId: 'GetReplicationJobs',
      description: 'Describes the specified replication job or all of your replication jobs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetReplicationJobsResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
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
        'x-amz-target': v.literal('AWSServerMigrationService_V2016_10_24.GetReplicationJobs'),
      }),
    ),
    validator('json', GetReplicationJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
