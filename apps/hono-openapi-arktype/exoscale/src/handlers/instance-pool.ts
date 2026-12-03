import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PrivateNetworkRefSchema,
  AntiAffinityGroupRefSchema,
  TemplateRefSchema,
  LabelsSchema,
  ElasticIpRefSchema,
  SshKeyRefSchema,
  SecurityGroupRefSchema,
  OperationSchema,
  InstancePoolSchema,
  DeployTargetRefSchema,
  InstanceTypeRefSchema,
} from '../components'

export const instancePoolHandler = new Hono()
  .put(
    '/instance-pool/:id:scale',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Scale an Instance Pool',
      operationId: 'scale-instance-pool',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Number of managed Instances'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance-pool',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(type({ 'instance-pools?': type(InstancePoolSchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: 'List Instance Pools',
      operationId: 'list-instance-pools',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance-pool',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create an Instance Pool',
      operationId: 'create-instance-pool',
    }),
    validator(
      'json',
      type({
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable application consistent snapshots',
        ),
        'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Pool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool description'),
        'public-ip-assignment?': type("'inet4' | 'dual' | 'none'").describe(
          "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
        ),
        'labels?': LabelsSchema.describe('Instance Pool Labels'),
        'security-groups?': type(SecurityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Pool Security Groups'),
        'elastic-ips?': type(ElasticIpRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instances Elastic IPs'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool name'),
        'instance-type': InstanceTypeRefSchema.describe('Instances type'),
        'min-available?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Minimum number of running Instances'),
        'private-networks?': type(PrivateNetworkRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Pool Private Networks'),
        template: TemplateRefSchema.describe('Instances template'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Number of Instances'),
        'ssh-key?': SshKeyRefSchema.describe('Instances SSH key'),
        'instance-prefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Prefix to apply to Instances names (default: pool)'),
        'user-data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
          )
          .describe('Instances Cloud-init user-data'),
        'deploy-target?': DeployTargetRefSchema.describe('Deploy Target to deploy Instances on'),
        'ipv6-enabled?': type('boolean').describe(
          'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        ),
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instances disk size in GiB'),
        'ssh-keys?': type(SshKeyRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instances SSH Keys'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance-pool/:id',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(InstancePoolSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Instance Pool details',
      operationId: 'get-instance-pool',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance-pool/:id',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update an Instance Pool',
      operationId: 'update-instance-pool',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable application consistent snapshots',
        ),
        'anti-affinity-groups?': type(
          type(AntiAffinityGroupRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instance Pool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool description'),
        'public-ip-assignment?': type("'inet4' | 'dual'").describe(
          'Determines public IP assignment of the Instances.',
        ),
        'labels?': LabelsSchema.describe('Instance Pool Labels'),
        'security-groups?': type(
          type(SecurityGroupRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instance Pool Security Groups'),
        'elastic-ips?': type(type(ElasticIpRefSchema).array())
          .or('null')
          .describe('Instances Elastic IPs'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool name'),
        'instance-type?': InstanceTypeRefSchema.describe('Instances type'),
        'min-available?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Minimum number of running Instances'),
        'private-networks?': type(
          type(PrivateNetworkRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instance Pool Private Networks'),
        'template?': TemplateRefSchema.describe('Instances template'),
        'ssh-key?': type(SshKeyRefSchema).or('null').describe('Instances SSH key'),
        'instance-prefix?': type('string | null').describe(
          'Prefix to apply to Instances names (default: pool)',
        ),
        'user-data?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('Instances Cloud-init user-data'),
        'deploy-target?': type(DeployTargetRefSchema)
          .or('null')
          .describe('Instance Pool Deploy Target'),
        'ipv6-enabled?': type('boolean').describe(
          'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        ),
        'disk-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instances disk size in GiB'),
        'ssh-keys?': type(
          type(SshKeyRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instances SSH keys'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance-pool/:id',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete an Instance Pool',
      operationId: 'delete-instance-pool',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance-pool/:id/:field',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset an Instance Pool field to its default value',
      operationId: 'reset-instance-pool-field',
    }),
    validator(
      'param',
      type({
        id: 'string.uuid',
        field:
          "'anti-affinity-groups' | 'description' | 'labels' | 'security-groups' | 'elastic-ips' | 'private-networks' | 'ssh-key' | 'user-data' | 'deploy-target' | 'ipv6-enabled'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance-pool/:id:evict',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        'This operation evicts the specified Compute instances member from the Instance Pool, shrinking it to `&lt;current pool size&gt; - &lt;# evicted members&gt;`.',
      summary: 'Evict Instance Pool members',
      operationId: 'evict-instance-pool-members',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ 'instances?': 'string.uuid[]' })),
    (c) => { throw new Error('Not implemented') },
  )
