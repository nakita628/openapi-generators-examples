import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Number of managed Instances'),
        ),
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
              schema: resolver(
                v.partial(v.object({ 'instance-pools': v.array(InstancePoolSchema) })),
              ),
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
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable application consistent snapshots')),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Instance Pool description'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual', 'none']),
            v.description(
              "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
            ),
          ),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Instance Pool Labels'))),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Security Groups'),
          ),
        ),
        'elastic-ips': v.optional(
          v.pipe(
            v.pipe(
              v.array(ElasticIpRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instances Elastic IPs'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Instance Pool name'),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instances type')),
        'min-available': v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('Minimum number of running Instances'),
          ),
        ),
        'private-networks': v.optional(
          v.pipe(
            v.pipe(
              v.array(PrivateNetworkRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Private Networks'),
          ),
        ),
        template: v.pipe(TemplateRefSchema, v.description('Instances template')),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('Number of Instances'),
        ),
        'ssh-key': v.optional(v.pipe(SshKeyRefSchema, v.description('Instances SSH key'))),
        'instance-prefix': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description('Prefix to apply to Instances names (default: pool)'),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instances Cloud-init user-data'),
          ),
        ),
        'deploy-target': v.optional(
          v.pipe(DeployTargetRefSchema, v.description('Deploy Target to deploy Instances on')),
        ),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instances disk size in GiB'),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.pipe(
              v.array(SshKeyRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instances SSH Keys'),
          ),
        ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          'application-consistent-snapshot-enabled': v.pipe(
            v.boolean(),
            v.description('Enable application consistent snapshots'),
          ),
          'anti-affinity-groups': v.pipe(
            v.nullable(
              v.pipe(
                v.array(AntiAffinityGroupRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Anti-affinity Groups'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Instance Pool description'),
          ),
          'public-ip-assignment': v.pipe(
            v.picklist(['inet4', 'dual']),
            v.description('Determines public IP assignment of the Instances.'),
          ),
          labels: v.pipe(LabelsSchema, v.description('Instance Pool Labels')),
          'security-groups': v.pipe(
            v.nullable(
              v.pipe(
                v.array(SecurityGroupRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Security Groups'),
          ),
          'elastic-ips': v.pipe(
            v.nullable(v.array(ElasticIpRefSchema)),
            v.description('Instances Elastic IPs'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance Pool name'),
          ),
          'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instances type')),
          'min-available': v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            v.description('Minimum number of running Instances'),
          ),
          'private-networks': v.pipe(
            v.nullable(
              v.pipe(
                v.array(PrivateNetworkRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Private Networks'),
          ),
          template: v.pipe(TemplateRefSchema, v.description('Instances template')),
          'ssh-key': v.pipe(v.nullable(SshKeyRefSchema), v.description('Instances SSH key')),
          'instance-prefix': v.pipe(
            v.nullable(v.string()),
            v.description('Prefix to apply to Instances names (default: pool)'),
          ),
          'user-data': v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instances Cloud-init user-data'),
          ),
          'deploy-target': v.pipe(
            v.nullable(DeployTargetRefSchema),
            v.description('Instance Pool Deploy Target'),
          ),
          'ipv6-enabled': v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
          'disk-size': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(10n),
              v.maxValue(51200n),
            ),
            v.description('Instances disk size in GiB'),
          ),
          'ssh-keys': v.pipe(
            v.nullable(
              v.pipe(
                v.array(SshKeyRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instances SSH keys'),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.picklist([
          'anti-affinity-groups',
          'description',
          'labels',
          'security-groups',
          'elastic-ips',
          'private-networks',
          'ssh-key',
          'user-data',
          'deploy-target',
          'ipv6-enabled',
        ]),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          instances: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
