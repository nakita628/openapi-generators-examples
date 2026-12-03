import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OvertureService.DescribeHostedConnections'),
    }),
  ),
  validator('json', DescribeHostedConnectionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
