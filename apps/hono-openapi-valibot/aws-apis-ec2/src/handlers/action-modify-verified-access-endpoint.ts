import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        VerifiedAccessEndpointId: v.string(),
        VerifiedAccessGroupId: v.optional(v.string()),
        LoadBalancerOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([SubnetIdSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('The IDs of the subnets.')),
                ]),
                Protocol: v.intersect([
                  VerifiedAccessEndpointProtocolSchema,
                  v.pipe(v.any(), v.description('The IP protocol.')),
                ]),
                Port: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(65535),
                  ),
                  v.pipe(v.any(), v.description('The IP port number.')),
                ]),
              }),
            ),
            v.description(
              'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
            ),
          ),
        ),
        NetworkInterfaceOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Protocol: v.intersect([
                  VerifiedAccessEndpointProtocolSchema,
                  v.pipe(v.any(), v.description('The IP protocol.')),
                ]),
                Port: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(65535),
                  ),
                  v.pipe(v.any(), v.description('The IP port number.')),
                ]),
              }),
            ),
            v.description('Options for a network-interface type Verified Access endpoint.'),
          ),
        ),
        Description: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyVerifiedAccessEndpoint'),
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
      v.object({
        Action: v.literal('ModifyVerifiedAccessEndpoint'),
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
