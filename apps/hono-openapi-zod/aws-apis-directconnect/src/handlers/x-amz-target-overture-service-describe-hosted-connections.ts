import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConnectionsSchema,
  DescribeHostedConnectionsRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeHostedConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeHostedConnections',
  describeRoute({
    operationId: 'DescribeHostedConnections',
    description:
      '<p>Lists the hosted connections that have been provisioned on the specified interconnect or link aggregation group (LAG).</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ConnectionsSchema) } },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: { 'application/json': { schema: resolver(DirectConnectClientExceptionSchema) } },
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
      'x-amz-target': z.literal('OvertureService.DescribeHostedConnections'),
    }),
  ),
  validator('json', DescribeHostedConnectionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
