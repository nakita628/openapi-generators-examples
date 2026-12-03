import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AcceptVpcEndpointConnectionsResultSchema, VpcEndpointIdSchema } from '../components'

export const actionAcceptVpcEndpointConnectionsHandler = new Hono()
  .get(
    '/#Action=AcceptVpcEndpointConnections',
    describeRoute({
      operationId: 'GET_AcceptVpcEndpointConnections',
      description: 'Accepts connection requests to your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AcceptVpcEndpointConnectionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ServiceId: z.string(),
        VpcEndpointId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(VpcEndpointIdSchema, z.any())),
        ),
        Action: z.literal('AcceptVpcEndpointConnections'),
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
    '/#Action=AcceptVpcEndpointConnections',
    describeRoute({
      operationId: 'POST_AcceptVpcEndpointConnections',
      description: 'Accepts connection requests to your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AcceptVpcEndpointConnectionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('AcceptVpcEndpointConnections'),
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
