import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateNetworkInsightsPathResultSchema,
  IpAddressSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateNetworkInsightsPathHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsPath',
    describeRoute({
      operationId: 'GET_CreateNetworkInsightsPath',
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateNetworkInsightsPathResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SourceIp: z
          .string()
          .regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .min(0)
          .max(15)
          .exactOptional(),
        DestinationIp: z
          .string()
          .regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .min(0)
          .max(15)
          .exactOptional(),
        Source: z.string(),
        Destination: z.string().exactOptional(),
        Protocol: z.enum(['tcp', 'udp']),
        DestinationPort: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(65535),
          )
          .exactOptional(),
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
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string(),
        FilterAtSource: z
          .object({
            SourceAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The source IPv4 address.' }),
              )
              .exactOptional(),
            SourcePortRange: z
              .intersection(
                z
                  .object({
                    FromPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The first port in the range.' }),
                      )
                      .exactOptional(),
                    ToPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The last port in the range.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a port range.' }),
                z.any().meta({ description: 'The source port range.' }),
              )
              .exactOptional(),
            DestinationAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The destination IPv4 address.' }),
              )
              .exactOptional(),
            DestinationPortRange: z
              .intersection(
                z
                  .object({
                    FromPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The first port in the range.' }),
                      )
                      .exactOptional(),
                    ToPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The last port in the range.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a port range.' }),
                z.any().meta({ description: 'The destination port range.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
          })
          .exactOptional(),
        FilterAtDestination: z
          .object({
            SourceAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The source IPv4 address.' }),
              )
              .exactOptional(),
            SourcePortRange: z
              .intersection(
                z
                  .object({
                    FromPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The first port in the range.' }),
                      )
                      .exactOptional(),
                    ToPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The last port in the range.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a port range.' }),
                z.any().meta({ description: 'The source port range.' }),
              )
              .exactOptional(),
            DestinationAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The destination IPv4 address.' }),
              )
              .exactOptional(),
            DestinationPortRange: z
              .intersection(
                z
                  .object({
                    FromPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The first port in the range.' }),
                      )
                      .exactOptional(),
                    ToPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0).max(65535),
                        ),
                        z.any().meta({ description: 'The last port in the range.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a port range.' }),
                z.any().meta({ description: 'The destination port range.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
          })
          .exactOptional(),
        Action: z.literal('CreateNetworkInsightsPath'),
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
    '/#Action=CreateNetworkInsightsPath',
    describeRoute({
      operationId: 'POST_CreateNetworkInsightsPath',
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateNetworkInsightsPathResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('CreateNetworkInsightsPath'),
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
