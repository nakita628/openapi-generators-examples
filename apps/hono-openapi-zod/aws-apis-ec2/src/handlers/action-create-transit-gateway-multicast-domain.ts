import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  CreateTransitGatewayMulticastDomainResultSchema,
  Igmpv2SupportValueSchema,
  StaticSourcesSupportValueSchema,
  AutoAcceptSharedAssociationsValueSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayMulticastDomain',
    describeRoute({
      operationId: 'GET_CreateTransitGatewayMulticastDomain',
      description:
        '<p>Creates a multicast domain using the specified transit gateway.</p> <p>The transit gateway must be in the available state before you create a domain. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGateways.html">DescribeTransitGateways</a> to see the state of transit gateway.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateTransitGatewayMulticastDomainResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TransitGatewayId: z.string(),
        Options: z
          .object({
            Igmpv2Support: z
              .intersection(
                Igmpv2SupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
                  }),
              )
              .exactOptional(),
            StaticSourcesSupport: z
              .intersection(
                StaticSourcesSupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify whether to enable support for statically configuring multicast group sources for a domain.',
                  }),
              )
              .exactOptional(),
            AutoAcceptSharedAssociations: z
              .intersection(
                AutoAcceptSharedAssociationsValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The options for the transit gateway multicast domain.' })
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
        Action: z.literal('CreateTransitGatewayMulticastDomain'),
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
    '/#Action=CreateTransitGatewayMulticastDomain',
    describeRoute({
      operationId: 'POST_CreateTransitGatewayMulticastDomain',
      description:
        '<p>Creates a multicast domain using the specified transit gateway.</p> <p>The transit gateway must be in the available state before you create a domain. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGateways.html">DescribeTransitGateways</a> to see the state of transit gateway.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateTransitGatewayMulticastDomainResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('CreateTransitGatewayMulticastDomain'),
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
