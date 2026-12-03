import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const instancePoolHandler = new Hono()
  .put(
    '/instance-pool/:id:scale',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Scale an Instance Pool',
      operationId: 'scale-instance-pool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Integer({ minimum: 0, description: 'Number of managed Instances' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ 'instance-pools': Type.Optional(Type.Array(InstancePoolSchema)) }),
                ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create an Instance Pool',
      operationId: 'create-instance-pool',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'application-consistent-snapshot-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable application consistent snapshots' }),
          ),
          'anti-affinity-groups': Type.Optional(
            Type.Array(AntiAffinityGroupRefSchema, {
              uniqueItems: true,
              description: 'Instance Pool Anti-affinity Groups',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Instance Pool description' }),
          ),
          'public-ip-assignment': Type.Optional(
            Type.Union([Type.Literal('inet4'), Type.Literal('dual'), Type.Literal('none')], {
              description:
                "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
            }),
          ),
          labels: Type.Optional(LabelsSchema),
          'security-groups': Type.Optional(
            Type.Array(SecurityGroupRefSchema, {
              uniqueItems: true,
              description: 'Instance Pool Security Groups',
            }),
          ),
          'elastic-ips': Type.Optional(
            Type.Array(ElasticIpRefSchema, {
              uniqueItems: true,
              description: 'Instances Elastic IPs',
            }),
          ),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Instance Pool name' }),
          'instance-type': InstanceTypeRefSchema,
          'min-available': Type.Optional(
            Type.Integer({ minimum: 0, description: 'Minimum number of running Instances' }),
          ),
          'private-networks': Type.Optional(
            Type.Array(PrivateNetworkRefSchema, {
              uniqueItems: true,
              description: 'Instance Pool Private Networks',
            }),
          ),
          template: TemplateRefSchema,
          size: Type.Integer({ exclusiveMinimum: 0, description: 'Number of Instances' }),
          'ssh-key': Type.Optional(SshKeyRefSchema),
          'instance-prefix': Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 30,
              description: 'Prefix to apply to Instances names (default: pool)',
            }),
          ),
          'user-data': Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 32768,
              description: 'Instances Cloud-init user-data',
            }),
          ),
          'deploy-target': Type.Optional(DeployTargetRefSchema),
          'ipv6-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' }),
          ),
          'disk-size': Type.Integer({
            minimum: 10,
            maximum: 51200,
            description: 'Instances disk size in GiB',
          }),
          'ssh-keys': Type.Optional(
            Type.Array(SshKeyRefSchema, { uniqueItems: true, description: 'Instances SSH Keys' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstancePoolSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Instance Pool details',
      operationId: 'get-instance-pool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance-pool/:id',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update an Instance Pool',
      operationId: 'update-instance-pool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'application-consistent-snapshot-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable application consistent snapshots' }),
          ),
          'anti-affinity-groups': Type.Optional(
            Type.Union([
              Type.Array(AntiAffinityGroupRefSchema, {
                uniqueItems: true,
                description: 'Instance Pool Anti-affinity Groups',
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Instance Pool description' }),
          ),
          'public-ip-assignment': Type.Optional(
            Type.Union([Type.Literal('inet4'), Type.Literal('dual')], {
              description: 'Determines public IP assignment of the Instances.',
            }),
          ),
          labels: Type.Optional(LabelsSchema),
          'security-groups': Type.Optional(
            Type.Union([
              Type.Array(SecurityGroupRefSchema, {
                uniqueItems: true,
                description: 'Instance Pool Security Groups',
              }),
              Type.Null(),
            ]),
          ),
          'elastic-ips': Type.Optional(
            Type.Union([
              Type.Array(ElasticIpRefSchema, { description: 'Instances Elastic IPs' }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Instance Pool name' }),
          ),
          'instance-type': Type.Optional(InstanceTypeRefSchema),
          'min-available': Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 0, description: 'Minimum number of running Instances' }),
              Type.Null(),
            ]),
          ),
          'private-networks': Type.Optional(
            Type.Union([
              Type.Array(PrivateNetworkRefSchema, {
                uniqueItems: true,
                description: 'Instance Pool Private Networks',
              }),
              Type.Null(),
            ]),
          ),
          template: Type.Optional(TemplateRefSchema),
          'ssh-key': Type.Optional(Type.Union([SshKeyRefSchema, Type.Null()])),
          'instance-prefix': Type.Optional(
            Type.Union([
              Type.String({ description: 'Prefix to apply to Instances names (default: pool)' }),
              Type.Null(),
            ]),
          ),
          'user-data': Type.Optional(
            Type.Union([
              Type.String({ minLength: 1, description: 'Instances Cloud-init user-data' }),
              Type.Null(),
            ]),
          ),
          'deploy-target': Type.Optional(Type.Union([DeployTargetRefSchema, Type.Null()])),
          'ipv6-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' }),
          ),
          'disk-size': Type.Optional(
            Type.Integer({
              minimum: 10,
              maximum: 51200,
              description: 'Instances disk size in GiB',
            }),
          ),
          'ssh-keys': Type.Optional(
            Type.Union([
              Type.Array(SshKeyRefSchema, { uniqueItems: true, description: 'Instances SSH keys' }),
              Type.Null(),
            ]),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an Instance Pool',
      operationId: 'delete-instance-pool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance-pool/:id/:field',
    describeRoute({
      tags: ['instance-pool'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset an Instance Pool field to its default value',
      operationId: 'reset-instance-pool-field',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          field: Type.Union([
            Type.Literal('anti-affinity-groups'),
            Type.Literal('description'),
            Type.Literal('labels'),
            Type.Literal('security-groups'),
            Type.Literal('elastic-ips'),
            Type.Literal('private-networks'),
            Type.Literal('ssh-key'),
            Type.Literal('user-data'),
            Type.Literal('deploy-target'),
            Type.Literal('ipv6-enabled'),
          ]),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        'This operation evicts the specified Compute instances member from the Instance Pool, shrinking it to `&lt;current pool size&gt; - &lt;# evicted members&gt;`.',
      summary: 'Evict Instance Pool members',
      operationId: 'evict-instance-pool-members',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ instances: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
