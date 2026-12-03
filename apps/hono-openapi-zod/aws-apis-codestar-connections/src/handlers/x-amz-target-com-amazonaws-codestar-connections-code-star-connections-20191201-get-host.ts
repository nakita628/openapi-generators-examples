import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  GetHostOutputSchema,
  GetHostInputSchema,
} from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
    describeRoute({
      operationId: 'GetHost',
      description:
        'Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetHostOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceUnavailableException',
          content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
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
        'x-amz-target': z.literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
        ),
      }),
    ),
    validator('json', GetHostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
