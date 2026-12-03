import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSchema,
  CreateVerifiedAccessEndpointResultSchema,
  VerifiedAccessEndpointProtocolSchema,
  LoadBalancerArnSchema,
  NetworkInterfaceIdSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'GET_CreateVerifiedAccessEndpoint',
      description:
        'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        VerifiedAccessGroupId: v.string(),
        EndpointType: v.picklist(['load-balancer', 'network-interface']),
        AttachmentType: v.literal('vpc'),
        DomainCertificateArn: v.string(),
        ApplicationDomain: v.string(),
        EndpointDomainPrefix: v.string(),
        SecurityGroupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
          ),
        ),
        LoadBalancerOptions: v.optional(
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
                LoadBalancerArn: v.intersect([
                  LoadBalancerArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the load balancer.')),
                ]),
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
                NetworkInterfaceId: v.intersect([
                  NetworkInterfaceIdSchema,
                  v.pipe(v.any(), v.description('The ID of the network interface.')),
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
            v.description('Options for a network interface-type endpoint.'),
          ),
        ),
        Description: v.optional(v.string()),
        PolicyDocument: v.optional(v.string()),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateVerifiedAccessEndpoint'),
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
    '/#Action=CreateVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'POST_CreateVerifiedAccessEndpoint',
      description:
        'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateVerifiedAccessEndpoint'),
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
