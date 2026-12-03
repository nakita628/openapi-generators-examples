import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, TagSchema, ProtocolSchema, ResourceTypeSchema } from '../components'

export const actionCreateNetworkInsightsAccessScopeHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsAccessScope',
    sValidator(
      'query',
      z.object({
        MatchPath: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Source: z
                      .intersection(
                        z
                          .object({
                            PacketHeaderStatement: z
                              .intersection(
                                z
                                  .object({
                                    SourceAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source addresses.' }),
                                      )
                                      .exactOptional(),
                                    DestinationAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination addresses.' }),
                                      )
                                      .exactOptional(),
                                    SourcePorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source ports.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination ports.' }),
                                      )
                                      .exactOptional(),
                                    SourcePrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z
                                          .any()
                                          .meta({ description: 'The destination prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    Protocols: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(ProtocolSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The protocols.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a packet header statement.' }),
                                z.any().meta({ description: 'The packet header statement.' }),
                              )
                              .exactOptional(),
                            ResourceStatement: z
                              .intersection(
                                z
                                  .object({
                                    Resources: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resources.' }),
                                      )
                                      .exactOptional(),
                                    ResourceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resource types.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a resource statement.' }),
                                z.any().meta({ description: 'The resource statement.' }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Describes a path statement.' }),
                        z.any().meta({ description: 'The source.' }),
                      )
                      .exactOptional(),
                    Destination: z
                      .intersection(
                        z
                          .object({
                            PacketHeaderStatement: z
                              .intersection(
                                z
                                  .object({
                                    SourceAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source addresses.' }),
                                      )
                                      .exactOptional(),
                                    DestinationAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination addresses.' }),
                                      )
                                      .exactOptional(),
                                    SourcePorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source ports.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination ports.' }),
                                      )
                                      .exactOptional(),
                                    SourcePrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z
                                          .any()
                                          .meta({ description: 'The destination prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    Protocols: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(ProtocolSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The protocols.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a packet header statement.' }),
                                z.any().meta({ description: 'The packet header statement.' }),
                              )
                              .exactOptional(),
                            ResourceStatement: z
                              .intersection(
                                z
                                  .object({
                                    Resources: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resources.' }),
                                      )
                                      .exactOptional(),
                                    ResourceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resource types.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a resource statement.' }),
                                z.any().meta({ description: 'The resource statement.' }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Describes a path statement.' }),
                        z.any().meta({ description: 'The destination.' }),
                      )
                      .exactOptional(),
                    ThroughResources: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.intersection(
                              z
                                .object({
                                  ResourceStatement: z
                                    .intersection(
                                      z
                                        .object({
                                          Resources: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.intersection(StringSchema, z.any())),
                                              ),
                                              z.any().meta({ description: 'The resources.' }),
                                            )
                                            .exactOptional(),
                                          ResourceTypes: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.intersection(StringSchema, z.any())),
                                              ),
                                              z.any().meta({ description: 'The resource types.' }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({ description: 'Describes a resource statement.' }),
                                      z.any().meta({ description: 'The resource statement.' }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({ description: 'Describes a through resource statement.' }),
                              z.any(),
                            ),
                          ),
                        ),
                        z.any().meta({ description: 'The through resources.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a path.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        ExcludePath: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Source: z
                      .intersection(
                        z
                          .object({
                            PacketHeaderStatement: z
                              .intersection(
                                z
                                  .object({
                                    SourceAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source addresses.' }),
                                      )
                                      .exactOptional(),
                                    DestinationAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination addresses.' }),
                                      )
                                      .exactOptional(),
                                    SourcePorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source ports.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination ports.' }),
                                      )
                                      .exactOptional(),
                                    SourcePrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z
                                          .any()
                                          .meta({ description: 'The destination prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    Protocols: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(ProtocolSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The protocols.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a packet header statement.' }),
                                z.any().meta({ description: 'The packet header statement.' }),
                              )
                              .exactOptional(),
                            ResourceStatement: z
                              .intersection(
                                z
                                  .object({
                                    Resources: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resources.' }),
                                      )
                                      .exactOptional(),
                                    ResourceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resource types.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a resource statement.' }),
                                z.any().meta({ description: 'The resource statement.' }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Describes a path statement.' }),
                        z.any().meta({ description: 'The source.' }),
                      )
                      .exactOptional(),
                    Destination: z
                      .intersection(
                        z
                          .object({
                            PacketHeaderStatement: z
                              .intersection(
                                z
                                  .object({
                                    SourceAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source addresses.' }),
                                      )
                                      .exactOptional(),
                                    DestinationAddresses: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination addresses.' }),
                                      )
                                      .exactOptional(),
                                    SourcePorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source ports.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPorts: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The destination ports.' }),
                                      )
                                      .exactOptional(),
                                    SourcePrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The source prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    DestinationPrefixLists: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z
                                          .any()
                                          .meta({ description: 'The destination prefix lists.' }),
                                      )
                                      .exactOptional(),
                                    Protocols: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(ProtocolSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The protocols.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a packet header statement.' }),
                                z.any().meta({ description: 'The packet header statement.' }),
                              )
                              .exactOptional(),
                            ResourceStatement: z
                              .intersection(
                                z
                                  .object({
                                    Resources: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resources.' }),
                                      )
                                      .exactOptional(),
                                    ResourceTypes: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.intersection(StringSchema, z.any())),
                                        ),
                                        z.any().meta({ description: 'The resource types.' }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Describes a resource statement.' }),
                                z.any().meta({ description: 'The resource statement.' }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Describes a path statement.' }),
                        z.any().meta({ description: 'The destination.' }),
                      )
                      .exactOptional(),
                    ThroughResources: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.intersection(
                              z
                                .object({
                                  ResourceStatement: z
                                    .intersection(
                                      z
                                        .object({
                                          Resources: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.intersection(StringSchema, z.any())),
                                              ),
                                              z.any().meta({ description: 'The resources.' }),
                                            )
                                            .exactOptional(),
                                          ResourceTypes: z
                                            .intersection(
                                              z.preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.intersection(StringSchema, z.any())),
                                              ),
                                              z.any().meta({ description: 'The resource types.' }),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({ description: 'Describes a resource statement.' }),
                                      z.any().meta({ description: 'The resource statement.' }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({ description: 'Describes a through resource statement.' }),
                              z.any(),
                            ),
                          ),
                        ),
                        z.any().meta({ description: 'The through resources.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a path.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        ClientToken: z.string(),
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
        Action: z.literal('CreateNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
    '/#Action=CreateNetworkInsightsAccessScope',
    sValidator(
      'query',
      z.object({
        Action: z.literal('CreateNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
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
