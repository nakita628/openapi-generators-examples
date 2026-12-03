import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  StringSchema,
  GlobalReplicationGroupNotFoundFaultSchema,
  InvalidGlobalReplicationGroupStateFaultSchema,
  IncreaseNodeGroupsInGlobalReplicationGroupResultSchema,
  AllowedNodeGroupIdSchema,
} from '../components'

export const actionIncreaseNodeGroupsInGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    describeRoute({
      operationId: 'GET_IncreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Increase the number of node groups in the Global datastore',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(IncreaseNodeGroupsInGlobalReplicationGroupResultSchema),
            },
          },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        GlobalReplicationGroupId: 'string',
        NodeGroupCount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'RegionalConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                ReplicationGroupId: type(StringSchema).and(
                  type('unknown').describe('The name of the secondary cluster'),
                ),
                ReplicationGroupRegion: type(StringSchema).and(
                  type('unknown').describe('The Amazon region where the cluster is stored'),
                ),
                ReshardingConfiguration: type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type({
                          'NodeGroupId?': type(AllowedNodeGroupIdSchema).and(
                            type('unknown').describe(
                              'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                            ),
                          ),
                          'PreferredAvailabilityZones?': type(
                            type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(type(StringSchema).and('unknown')).array(),
                            ),
                          ).and(
                            type('unknown').describe(
                              'A list of preferred availability zones for the nodes in this cluster.',
                            ),
                          ),
                        }).describe(
                          'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
                        ),
                      ).and('unknown'),
                    ).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster. ',
                  ),
                ),
              }).describe('A list of the replication groups '),
            ).and('unknown'),
          ).array(),
        ),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'IncreaseNodeGroupsInGlobalReplicationGroup'",
        Version: "'2015-02-02'",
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
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    describeRoute({
      operationId: 'POST_IncreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Increase the number of node groups in the Global datastore',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(IncreaseNodeGroupsInGlobalReplicationGroupResultSchema),
            },
          },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'IncreaseNodeGroupsInGlobalReplicationGroup'", Version: "'2015-02-02'" }),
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
