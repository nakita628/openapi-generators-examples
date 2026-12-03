import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RejectVpcPeeringConnectionResultSchema } from '../components'

export const actionRejectVpcPeeringConnectionHandler = new Hono()
  .get(
    '/#Action=RejectVpcPeeringConnection',
    describeRoute({
      operationId: 'GET_RejectVpcPeeringConnection',
      description:
        'Rejects a VPC peering connection request. The VPC peering connection must be in the <code>pending-acceptance</code> state. Use the <a>DescribeVpcPeeringConnections</a> request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use <a>DeleteVpcPeeringConnection</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RejectVpcPeeringConnectionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        VpcPeeringConnectionId: z.string(),
        Action: z.literal('RejectVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RejectVpcPeeringConnection',
    describeRoute({
      operationId: 'POST_RejectVpcPeeringConnection',
      description:
        'Rejects a VPC peering connection request. The VPC peering connection must be in the <code>pending-acceptance</code> state. Use the <a>DescribeVpcPeeringConnections</a> request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use <a>DeleteVpcPeeringConnection</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RejectVpcPeeringConnectionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('RejectVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
