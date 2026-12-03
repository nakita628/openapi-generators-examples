import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, AllowedNodeGroupIdSchema } from '../components'

export const actionIncreaseNodeGroupsInGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    sValidator(
      'query',
      v.object({
        GlobalReplicationGroupId: v.string(),
        NodeGroupCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        RegionalConfigurations: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.object({
                    ReplicationGroupId: v.intersect([
                      StringSchema,
                      v.pipe(v.any(), v.description('The name of the secondary cluster')),
                    ]),
                    ReplicationGroupRegion: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('The Amazon region where the cluster is stored'),
                      ),
                    ]),
                    ReshardingConfiguration: v.intersect([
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
                                  NodeGroupId: v.intersect([
                                    AllowedNodeGroupIdSchema,
                                    v.pipe(
                                      v.any(),
                                      v.description(
                                        'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                                      ),
                                    ),
                                  ]),
                                  PreferredAvailabilityZones: v.intersect([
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
                                      v.description(
                                        'A list of preferred availability zones for the nodes in this cluster.',
                                      ),
                                    ),
                                  ]),
                                }),
                              ),
                              v.description(
                                'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
                              ),
                            ),
                            v.any(),
                          ]),
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
                        ),
                      ),
                    ]),
                  }),
                  v.description('A list of the replication groups '),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        ApplyImmediately: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        Action: v.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    sValidator(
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
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    sValidator(
      'query',
      v.object({
        Action: v.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    sValidator(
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
