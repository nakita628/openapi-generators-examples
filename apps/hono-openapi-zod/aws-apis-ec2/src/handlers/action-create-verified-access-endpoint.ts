import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        VerifiedAccessGroupId: z.string(),
        EndpointType: z.enum(['load-balancer', 'network-interface']),
        AttachmentType: z.literal('vpc'),
        DomainCertificateArn: z.string(),
        ApplicationDomain: z.string(),
        EndpointDomainPrefix: z.string(),
        SecurityGroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        LoadBalancerOptions: z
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
            LoadBalancerArn: z
              .intersection(
                LoadBalancerArnSchema,
                z.any().meta({ description: 'The ARN of the load balancer.' }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SubnetIdSchema, z.any())),
                ),
                z.any().meta({ description: 'The IDs of the subnets.' }),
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
            NetworkInterfaceId: z
              .intersection(
                NetworkInterfaceIdSchema,
                z.any().meta({ description: 'The ID of the network interface.' }),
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
          .meta({ description: 'Options for a network interface-type endpoint.' })
          .exactOptional(),
        Description: z.string().exactOptional(),
        PolicyDocument: z.string().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('CreateVerifiedAccessEndpoint'),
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
      z.object({
        Action: z.literal('CreateVerifiedAccessEndpoint'),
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
