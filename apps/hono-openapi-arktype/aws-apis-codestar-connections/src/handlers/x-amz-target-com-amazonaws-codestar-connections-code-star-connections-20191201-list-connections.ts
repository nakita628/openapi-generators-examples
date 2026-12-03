import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListConnectionsOutputSchema, ListConnectionsInputSchema } from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
    describeRoute({
      operationId: 'ListConnections',
      description: 'Lists the connections associated with your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListConnectionsOutputSchema) } },
        },
      },
    }),
    validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections'",
      }),
    ),
    validator('json', ListConnectionsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
