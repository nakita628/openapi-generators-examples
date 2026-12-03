import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'MatchPath?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'Source?': type(
                  type({
                    'PacketHeaderStatement?': type(
                      type({
                        'SourceAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source addresses.')),
                        'DestinationAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination addresses.')),
                        'SourcePorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source ports.')),
                        'DestinationPorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination ports.')),
                        'SourcePrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source prefix lists.')),
                        'DestinationPrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination prefix lists.')),
                        'Protocols?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(ProtocolSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The protocols.')),
                      }).describe('Describes a packet header statement.'),
                    ).and(type('unknown').describe('The packet header statement.')),
                    'ResourceStatement?': type(
                      type({
                        'Resources?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resources.')),
                        'ResourceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resource types.')),
                      }).describe('Describes a resource statement.'),
                    ).and(type('unknown').describe('The resource statement.')),
                  }).describe('Describes a path statement.'),
                ).and(type('unknown').describe('The source.')),
                'Destination?': type(
                  type({
                    'PacketHeaderStatement?': type(
                      type({
                        'SourceAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source addresses.')),
                        'DestinationAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination addresses.')),
                        'SourcePorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source ports.')),
                        'DestinationPorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination ports.')),
                        'SourcePrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source prefix lists.')),
                        'DestinationPrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination prefix lists.')),
                        'Protocols?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(ProtocolSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The protocols.')),
                      }).describe('Describes a packet header statement.'),
                    ).and(type('unknown').describe('The packet header statement.')),
                    'ResourceStatement?': type(
                      type({
                        'Resources?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resources.')),
                        'ResourceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resource types.')),
                      }).describe('Describes a resource statement.'),
                    ).and(type('unknown').describe('The resource statement.')),
                  }).describe('Describes a path statement.'),
                ).and(type('unknown').describe('The destination.')),
                'ThroughResources?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type({
                          'ResourceStatement?': type(
                            type({
                              'Resources?': type(
                                type('unknown').pipe(
                                  (data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  type(type(StringSchema).and('unknown')).array(),
                                ),
                              ).and(type('unknown').describe('The resources.')),
                              'ResourceTypes?': type(
                                type('unknown').pipe(
                                  (data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  type(type(StringSchema).and('unknown')).array(),
                                ),
                              ).and(type('unknown').describe('The resource types.')),
                            }).describe('Describes a resource statement.'),
                          ).and(type('unknown').describe('The resource statement.')),
                        }).describe('Describes a through resource statement.'),
                      ).and('unknown'),
                    ).array(),
                  ),
                ).and(type('unknown').describe('The through resources.')),
              }).describe('Describes a path.'),
            ).and('unknown'),
          ).array(),
        ),
        'ExcludePath?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'Source?': type(
                  type({
                    'PacketHeaderStatement?': type(
                      type({
                        'SourceAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source addresses.')),
                        'DestinationAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination addresses.')),
                        'SourcePorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source ports.')),
                        'DestinationPorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination ports.')),
                        'SourcePrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source prefix lists.')),
                        'DestinationPrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination prefix lists.')),
                        'Protocols?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(ProtocolSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The protocols.')),
                      }).describe('Describes a packet header statement.'),
                    ).and(type('unknown').describe('The packet header statement.')),
                    'ResourceStatement?': type(
                      type({
                        'Resources?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resources.')),
                        'ResourceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resource types.')),
                      }).describe('Describes a resource statement.'),
                    ).and(type('unknown').describe('The resource statement.')),
                  }).describe('Describes a path statement.'),
                ).and(type('unknown').describe('The source.')),
                'Destination?': type(
                  type({
                    'PacketHeaderStatement?': type(
                      type({
                        'SourceAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source addresses.')),
                        'DestinationAddresses?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination addresses.')),
                        'SourcePorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source ports.')),
                        'DestinationPorts?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination ports.')),
                        'SourcePrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The source prefix lists.')),
                        'DestinationPrefixLists?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The destination prefix lists.')),
                        'Protocols?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(ProtocolSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The protocols.')),
                      }).describe('Describes a packet header statement.'),
                    ).and(type('unknown').describe('The packet header statement.')),
                    'ResourceStatement?': type(
                      type({
                        'Resources?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resources.')),
                        'ResourceTypes?': type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type(StringSchema).and('unknown')).array(),
                          ),
                        ).and(type('unknown').describe('The resource types.')),
                      }).describe('Describes a resource statement.'),
                    ).and(type('unknown').describe('The resource statement.')),
                  }).describe('Describes a path statement.'),
                ).and(type('unknown').describe('The destination.')),
                'ThroughResources?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type({
                          'ResourceStatement?': type(
                            type({
                              'Resources?': type(
                                type('unknown').pipe(
                                  (data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  type(type(StringSchema).and('unknown')).array(),
                                ),
                              ).and(type('unknown').describe('The resources.')),
                              'ResourceTypes?': type(
                                type('unknown').pipe(
                                  (data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  type(type(StringSchema).and('unknown')).array(),
                                ),
                              ).and(type('unknown').describe('The resource types.')),
                            }).describe('Describes a resource statement.'),
                          ).and(type('unknown').describe('The resource statement.')),
                        }).describe('Describes a through resource statement.'),
                      ).and('unknown'),
                    ).array(),
                  ),
                ).and(type('unknown').describe('The through resources.')),
              }).describe('Describes a path.'),
            ).and('unknown'),
          ).array(),
        ),
        ClientToken: 'string',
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
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateNetworkInsightsAccessScope'",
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
      type({ Action: "'CreateNetworkInsightsAccessScope'", Version: "'2016-11-15'" }),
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
