import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ServiceId: v.string(),
        VpcEndpointId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([VpcEndpointIdSchema, v.any()])),
        ),
        Action: v.literal('AcceptVpcEndpointConnections'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        Action: v.literal('AcceptVpcEndpointConnections'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
