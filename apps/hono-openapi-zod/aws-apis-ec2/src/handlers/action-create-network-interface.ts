import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupIdSchema,
  CreateNetworkInterfaceResultSchema,
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateNetworkInterfaceHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInterface',
    describeRoute({
      operationId: 'GET_CreateNetworkInterface',
      description:
        '<p>Creates a network interface in the specified subnet.</p> <p>The number of IP addresses you can assign to a network interface varies by instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#AvailableIpPerENI">IP Addresses Per ENI Per Instance Type</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>For more information about network interfaces, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic network interfaces</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateNetworkInterfaceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Description: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        SecurityGroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        Ipv6AddressCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Ipv6Addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(InstanceIpv6AddressSchema, z.any())),
          )
          .exactOptional(),
        PrivateIpAddress: z.string().exactOptional(),
        PrivateIpAddresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Primary: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary.',
                          }),
                      )
                      .exactOptional(),
                    PrivateIpAddress: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The private IPv4 address.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Describes a secondary private IPv4 address for a network interface.',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        SecondaryPrivateIpAddressCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Ipv4Prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(Ipv4PrefixSpecificationRequestSchema, z.any())),
          )
          .exactOptional(),
        Ipv4PrefixCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Ipv6Prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(Ipv6PrefixSpecificationRequestSchema, z.any())),
          )
          .exactOptional(),
        Ipv6PrefixCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        InterfaceType: z.enum(['efa', 'branch', 'trunk']).exactOptional(),
        SubnetId: z.string(),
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
        Action: z.literal('CreateNetworkInterface'),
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
    '/#Action=CreateNetworkInterface',
    describeRoute({
      operationId: 'POST_CreateNetworkInterface',
      description:
        '<p>Creates a network interface in the specified subnet.</p> <p>The number of IP addresses you can assign to a network interface varies by instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#AvailableIpPerENI">IP Addresses Per ENI Per Instance Type</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>For more information about network interfaces, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic network interfaces</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateNetworkInterfaceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateNetworkInterface'), Version: z.literal('2016-11-15') }),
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
