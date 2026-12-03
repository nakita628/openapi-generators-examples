import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayId: v.string(),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Igmpv2Support: v.intersect([
                  Igmpv2SupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
                    ),
                  ),
                ]),
                StaticSourcesSupport: v.intersect([
                  StaticSourcesSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specify whether to enable support for statically configuring multicast group sources for a domain.',
                    ),
                  ),
                ]),
                AutoAcceptSharedAssociations: v.intersect([
                  AutoAcceptSharedAssociationsValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The options for the transit gateway multicast domain.'),
          ),
        ),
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
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateTransitGatewayMulticastDomain'),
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
      v.object({
        Action: v.literal('CreateTransitGatewayMulticastDomain'),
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
