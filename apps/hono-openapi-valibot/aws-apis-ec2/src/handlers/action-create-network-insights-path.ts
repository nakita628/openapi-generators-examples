import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        SourceIp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/),
            v.minCodePoints(0),
            v.maxCodePoints(15),
          ),
        ),
        DestinationIp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/),
            v.minCodePoints(0),
            v.maxCodePoints(15),
          ),
        ),
        Source: v.string(),
        Destination: v.optional(v.string()),
        Protocol: v.picklist(['tcp', 'udp']),
        DestinationPort: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(65535),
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
        ClientToken: v.string(),
        FilterAtSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The source IPv4 address.')),
                ]),
                SourcePortRange: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        FromPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The first port in the range.')),
                        ]),
                        ToPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The last port in the range.')),
                        ]),
                      }),
                    ),
                    v.description('Describes a port range.'),
                  ),
                  v.pipe(v.any(), v.description('The source port range.')),
                ]),
                DestinationAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The destination IPv4 address.')),
                ]),
                DestinationPortRange: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        FromPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The first port in the range.')),
                        ]),
                        ToPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The last port in the range.')),
                        ]),
                      }),
                    ),
                    v.description('Describes a port range.'),
                  ),
                  v.pipe(v.any(), v.description('The destination port range.')),
                ]),
              }),
            ),
            v.description(
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
            ),
          ),
        ),
        FilterAtDestination: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The source IPv4 address.')),
                ]),
                SourcePortRange: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        FromPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The first port in the range.')),
                        ]),
                        ToPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The last port in the range.')),
                        ]),
                      }),
                    ),
                    v.description('Describes a port range.'),
                  ),
                  v.pipe(v.any(), v.description('The source port range.')),
                ]),
                DestinationAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The destination IPv4 address.')),
                ]),
                DestinationPortRange: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        FromPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The first port in the range.')),
                        ]),
                        ToPort: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(65535),
                          ),
                          v.pipe(v.any(), v.description('The last port in the range.')),
                        ]),
                      }),
                    ),
                    v.description('Describes a port range.'),
                  ),
                  v.pipe(v.any(), v.description('The destination port range.')),
                ]),
              }),
            ),
            v.description(
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
            ),
          ),
        ),
        Action: v.literal('CreateNetworkInsightsPath'),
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
      v.object({
        Action: v.literal('CreateNetworkInsightsPath'),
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
