import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  DeleteConnectionOutputSchema,
  DeleteConnectionInputSchema,
} from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
    describeRoute({
      operationId: 'DeleteConnection',
      description: 'The connection to be deleted.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteConnectionOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection'",
      }),
    ),
    validator('json', DeleteConnectionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
