import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  CreateNetworkInsightsAccessScopeResultSchema,
  TagSchema,
  ProtocolSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateNetworkInsightsAccessScopeHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsAccessScope',
    describeRoute({
      operationId: 'GET_CreateNetworkInsightsAccessScope',
      description:
        '<p>Creates a Network Access Scope.</p> <p>Amazon Web Services Network Access Analyzer enables cloud networking and cloud operations teams to verify that their networks on Amazon Web Services conform to their network security and governance objectives. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/">Amazon Web Services Network Access Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateNetworkInsightsAccessScopeResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MatchPath: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Source: v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              PacketHeaderStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      SourceAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source addresses.')),
                                      ]),
                                      DestinationAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination addresses.'),
                                        ),
                                      ]),
                                      SourcePorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source ports.')),
                                      ]),
                                      DestinationPorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The destination ports.')),
                                      ]),
                                      SourcePrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source prefix lists.')),
                                      ]),
                                      DestinationPrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination prefix lists.'),
                                        ),
                                      ]),
                                      Protocols: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([ProtocolSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The protocols.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a packet header statement.'),
                                ),
                                v.pipe(v.any(), v.description('The packet header statement.')),
                              ]),
                              ResourceStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Resources: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resources.')),
                                      ]),
                                      ResourceTypes: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resource types.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a resource statement.'),
                                ),
                                v.pipe(v.any(), v.description('The resource statement.')),
                              ]),
                            }),
                          ),
                          v.description('Describes a path statement.'),
                        ),
                        v.pipe(v.any(), v.description('The source.')),
                      ]),
                      Destination: v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              PacketHeaderStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      SourceAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source addresses.')),
                                      ]),
                                      DestinationAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination addresses.'),
                                        ),
                                      ]),
                                      SourcePorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source ports.')),
                                      ]),
                                      DestinationPorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The destination ports.')),
                                      ]),
                                      SourcePrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source prefix lists.')),
                                      ]),
                                      DestinationPrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination prefix lists.'),
                                        ),
                                      ]),
                                      Protocols: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([ProtocolSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The protocols.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a packet header statement.'),
                                ),
                                v.pipe(v.any(), v.description('The packet header statement.')),
                              ]),
                              ResourceStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Resources: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resources.')),
                                      ]),
                                      ResourceTypes: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resource types.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a resource statement.'),
                                ),
                                v.pipe(v.any(), v.description('The resource statement.')),
                              ]),
                            }),
                          ),
                          v.description('Describes a path statement.'),
                        ),
                        v.pipe(v.any(), v.description('The destination.')),
                      ]),
                      ThroughResources: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.intersect([
                              v.pipe(
                                v.partial(
                                  v.object({
                                    ResourceStatement: v.intersect([
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            Resources: v.intersect([
                                              v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.intersect([StringSchema, v.any()])),
                                              ),
                                              v.pipe(v.any(), v.description('The resources.')),
                                            ]),
                                            ResourceTypes: v.intersect([
                                              v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.intersect([StringSchema, v.any()])),
                                              ),
                                              v.pipe(v.any(), v.description('The resource types.')),
                                            ]),
                                          }),
                                        ),
                                        v.description('Describes a resource statement.'),
                                      ),
                                      v.pipe(v.any(), v.description('The resource statement.')),
                                    ]),
                                  }),
                                ),
                                v.description('Describes a through resource statement.'),
                              ),
                              v.any(),
                            ]),
                          ),
                        ),
                        v.pipe(v.any(), v.description('The through resources.')),
                      ]),
                    }),
                  ),
                  v.description('Describes a path.'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        ExcludePath: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Source: v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              PacketHeaderStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      SourceAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source addresses.')),
                                      ]),
                                      DestinationAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination addresses.'),
                                        ),
                                      ]),
                                      SourcePorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source ports.')),
                                      ]),
                                      DestinationPorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The destination ports.')),
                                      ]),
                                      SourcePrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source prefix lists.')),
                                      ]),
                                      DestinationPrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination prefix lists.'),
                                        ),
                                      ]),
                                      Protocols: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([ProtocolSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The protocols.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a packet header statement.'),
                                ),
                                v.pipe(v.any(), v.description('The packet header statement.')),
                              ]),
                              ResourceStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Resources: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resources.')),
                                      ]),
                                      ResourceTypes: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resource types.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a resource statement.'),
                                ),
                                v.pipe(v.any(), v.description('The resource statement.')),
                              ]),
                            }),
                          ),
                          v.description('Describes a path statement.'),
                        ),
                        v.pipe(v.any(), v.description('The source.')),
                      ]),
                      Destination: v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              PacketHeaderStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      SourceAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source addresses.')),
                                      ]),
                                      DestinationAddresses: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination addresses.'),
                                        ),
                                      ]),
                                      SourcePorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source ports.')),
                                      ]),
                                      DestinationPorts: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The destination ports.')),
                                      ]),
                                      SourcePrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The source prefix lists.')),
                                      ]),
                                      DestinationPrefixLists: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description('The destination prefix lists.'),
                                        ),
                                      ]),
                                      Protocols: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([ProtocolSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The protocols.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a packet header statement.'),
                                ),
                                v.pipe(v.any(), v.description('The packet header statement.')),
                              ]),
                              ResourceStatement: v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Resources: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resources.')),
                                      ]),
                                      ResourceTypes: v.intersect([
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.intersect([StringSchema, v.any()])),
                                        ),
                                        v.pipe(v.any(), v.description('The resource types.')),
                                      ]),
                                    }),
                                  ),
                                  v.description('Describes a resource statement.'),
                                ),
                                v.pipe(v.any(), v.description('The resource statement.')),
                              ]),
                            }),
                          ),
                          v.description('Describes a path statement.'),
                        ),
                        v.pipe(v.any(), v.description('The destination.')),
                      ]),
                      ThroughResources: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.intersect([
                              v.pipe(
                                v.partial(
                                  v.object({
                                    ResourceStatement: v.intersect([
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            Resources: v.intersect([
                                              v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.intersect([StringSchema, v.any()])),
                                              ),
                                              v.pipe(v.any(), v.description('The resources.')),
                                            ]),
                                            ResourceTypes: v.intersect([
                                              v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.intersect([StringSchema, v.any()])),
                                              ),
                                              v.pipe(v.any(), v.description('The resource types.')),
                                            ]),
                                          }),
                                        ),
                                        v.description('Describes a resource statement.'),
                                      ),
                                      v.pipe(v.any(), v.description('The resource statement.')),
                                    ]),
                                  }),
                                ),
                                v.description('Describes a through resource statement.'),
                              ),
                              v.any(),
                            ]),
                          ),
                        ),
                        v.pipe(v.any(), v.description('The through resources.')),
                      ]),
                    }),
                  ),
                  v.description('Describes a path.'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        ClientToken: v.string(),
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
        Action: v.literal('CreateNetworkInsightsAccessScope'),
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
    '/#Action=CreateNetworkInsightsAccessScope',
    describeRoute({
      operationId: 'POST_CreateNetworkInsightsAccessScope',
      description:
        '<p>Creates a Network Access Scope.</p> <p>Amazon Web Services Network Access Analyzer enables cloud networking and cloud operations teams to verify that their networks on Amazon Web Services conform to their network security and governance objectives. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/">Amazon Web Services Network Access Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateNetworkInsightsAccessScopeResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateNetworkInsightsAccessScope'),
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
