import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
        ),
      }),
    ),
    validator('json', ListConnectionsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
