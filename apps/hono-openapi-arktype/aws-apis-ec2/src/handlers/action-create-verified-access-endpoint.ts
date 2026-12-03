import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        VerifiedAccessGroupId: 'string',
        EndpointType: "'load-balancer' | 'network-interface'",
        AttachmentType: "'vpc'",
        DomainCertificateArn: 'string',
        ApplicationDomain: 'string',
        EndpointDomainPrefix: 'string',
        'SecurityGroupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SecurityGroupIdSchema).and('unknown')).array(),
        ),
        'LoadBalancerOptions?': type({
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 65535'),
          ).and(type('unknown').describe('The IP port number.')),
          'LoadBalancerArn?': type(LoadBalancerArnSchema).and(
            type('unknown').describe('The ARN of the load balancer.'),
          ),
          'SubnetIds?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(SubnetIdSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('The IDs of the subnets.')),
        }).describe(
          'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
        ),
        'NetworkInterfaceOptions?': type({
          'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
            type('unknown').describe('The ID of the network interface.'),
          ),
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 65535'),
          ).and(type('unknown').describe('The IP port number.')),
        }).describe('Options for a network interface-type endpoint.'),
        'Description?': 'string',
        'PolicyDocument?': 'string',
        'TagSpecification?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ResourceType?': type(ResourceTypeSchema).and(
                  type('unknown').describe('The type of resource to tag on creation.'),
                ),
                'Tags?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(TagSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('The tags to apply to the resource.')),
              }).describe(
                "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
              ),
            ).and('unknown'),
          ).array(),
        ),
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateVerifiedAccessEndpoint'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
    validator('query', type({ Action: "'CreateVerifiedAccessEndpoint'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
