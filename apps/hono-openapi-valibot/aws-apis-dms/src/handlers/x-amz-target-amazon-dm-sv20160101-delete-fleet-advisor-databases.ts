import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  DeleteFleetAdvisorDatabasesResponseSchema,
  DeleteFleetAdvisorDatabasesRequestSchema,
  InvalidOperationFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteFleetAdvisorDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
  describeRoute({
    operationId: 'DeleteFleetAdvisorDatabases',
    description: 'Deletes the specified Fleet Advisor collector databases.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteFleetAdvisorDatabasesResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidOperationFault',
        content: { 'application/json': { schema: resolver(InvalidOperationFaultSchema) } },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DeleteFleetAdvisorDatabases'),
    }),
  ),
  validator('json', DeleteFleetAdvisorDatabasesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
