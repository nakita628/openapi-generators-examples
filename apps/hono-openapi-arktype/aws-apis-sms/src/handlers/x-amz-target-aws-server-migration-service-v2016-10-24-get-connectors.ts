import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnauthorizedOperationExceptionSchema,
  GetConnectorsResponseSchema,
  GetConnectorsRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024GetConnectorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
  describeRoute({
    operationId: 'GetConnectors',
    description: 'Describes the connectors registered with the Server Migration Service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetConnectorsResponseSchema) } },
      },
      '480': {
        description: 'UnauthorizedOperationException',
        content: { 'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'AWSServerMigrationService_V2016_10_24.GetConnectors'",
    }),
  ),
  validator('json', GetConnectorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
