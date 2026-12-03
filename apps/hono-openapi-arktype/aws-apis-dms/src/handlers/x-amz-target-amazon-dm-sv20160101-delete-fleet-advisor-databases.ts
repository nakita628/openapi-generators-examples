import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteFleetAdvisorDatabases'",
    }),
  ),
  validator('json', DeleteFleetAdvisorDatabasesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
