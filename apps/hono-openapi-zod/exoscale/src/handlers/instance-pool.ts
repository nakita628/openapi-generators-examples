import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'Number of managed Instances' }),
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
                z.object({ 'instance-pools': z.array(InstancePoolSchema).exactOptional() }),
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
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable application consistent snapshots' })
          .exactOptional(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Pool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Instance Pool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual', 'none'])
          .meta({
            description:
              "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
          })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Instance Pool Labels' }).exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Pool Security Groups' })
          .exactOptional(),
        'elastic-ips': z
          .array(ElasticIpRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instances Elastic IPs' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Instance Pool name' }),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Instances type' }),
        'min-available': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'Minimum number of running Instances' })
          .exactOptional(),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Pool Private Networks' })
          .exactOptional(),
        template: TemplateRefSchema.meta({ description: 'Instances template' }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Number of Instances' }),
        'ssh-key': SshKeyRefSchema.meta({ description: 'Instances SSH key' }).exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
          .exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instances Cloud-init user-data' })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.meta({
          description: 'Deploy Target to deploy Instances on',
        }).exactOptional(),
        'ipv6-enabled': z
          .boolean()
          .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instances disk size in GiB' }),
        'ssh-keys': z
          .array(SshKeyRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instances SSH Keys' })
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable application consistent snapshots' })
          .exactOptional(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instance Pool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Instance Pool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({ description: 'Determines public IP assignment of the Instances.' })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Instance Pool Labels' }).exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instance Pool Security Groups' })
          .exactOptional(),
        'elastic-ips': z
          .array(ElasticIpRefSchema)
          .nullable()
          .meta({ description: 'Instances Elastic IPs' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Instance Pool name' })
          .exactOptional(),
        'instance-type': InstanceTypeRefSchema.meta({
          description: 'Instances type',
        }).exactOptional(),
        'min-available': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .nullable()
          .meta({ description: 'Minimum number of running Instances' })
          .exactOptional(),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instance Pool Private Networks' })
          .exactOptional(),
        template: TemplateRefSchema.meta({ description: 'Instances template' }).exactOptional(),
        'ssh-key': SshKeyRefSchema.nullable()
          .meta({ description: 'Instances SSH key' })
          .exactOptional(),
        'instance-prefix': z
          .string()
          .nullable()
          .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
          .exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instances Cloud-init user-data' })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.nullable()
          .meta({ description: 'Instance Pool Deploy Target' })
          .exactOptional(),
        'ipv6-enabled': z
          .boolean()
          .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instances disk size in GiB' })
          .exactOptional(),
        'ssh-keys': z
          .array(SshKeyRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instances SSH keys' })
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
      z.object({
        id: z.uuid(),
        field: z.enum([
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
    validator('param', z.object({ id: z.uuid() })),
    validator('json', z.object({ instances: z.array(z.uuid()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
