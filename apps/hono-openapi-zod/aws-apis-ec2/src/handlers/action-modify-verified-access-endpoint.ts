import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SubnetIdSchema,
  VerifiedAccessEndpointProtocolSchema,
  ModifyVerifiedAccessEndpointResultSchema,
} from '../components'

export const actionModifyVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessEndpoint',
      description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VerifiedAccessEndpointId: z.string(),
        VerifiedAccessGroupId: z.string().exactOptional(),
        LoadBalancerOptions: z
          .object({
            SubnetIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SubnetIdSchema, z.any())),
                ),
                z.any().meta({ description: 'The IDs of the subnets.' }),
              )
              .exactOptional(),
            Protocol: z
              .intersection(
                VerifiedAccessEndpointProtocolSchema,
                z.any().meta({ description: 'The IP protocol.' }),
              )
              .exactOptional(),
            Port: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(65535),
                ),
                z.any().meta({ description: 'The IP port number.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
          })
          .exactOptional(),
        NetworkInterfaceOptions: z
          .object({
            Protocol: z
              .intersection(
                VerifiedAccessEndpointProtocolSchema,
                z.any().meta({ description: 'The IP protocol.' }),
              )
              .exactOptional(),
            Port: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(65535),
                ),
                z.any().meta({ description: 'The IP port number.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options for a network-interface type Verified Access endpoint.' })
          .exactOptional(),
        Description: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessEndpoint'),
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
    '/#Action=ModifyVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessEndpoint',
      description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVerifiedAccessEndpoint'),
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
