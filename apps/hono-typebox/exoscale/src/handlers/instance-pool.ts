import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PrivateNetworkRefSchema,
  AntiAffinityGroupRefSchema,
  TemplateRefSchema,
  LabelsSchema,
  ElasticIpRefSchema,
  SshKeyRefSchema,
  SecurityGroupRefSchema,
  DeployTargetRefSchema,
  InstanceTypeRefSchema,
} from '../components'

export const instancePoolHandler = new Hono()
  .put(
    '/instance-pool/:id:scale',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        size: Type.Integer({ minimum: 0, description: 'Number of managed Instances' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/instance-pool', (c) => { throw new Error('Not implemented') })
  .post(
    '/instance-pool',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance-pool/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance-pool/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
          Type.Integer({ minimum: 10, maximum: 51200, description: 'Instances disk size in GiB' }),
        ),
        'ssh-keys': Type.Optional(
          Type.Union([
            Type.Array(SshKeyRefSchema, { uniqueItems: true, description: 'Instances SSH keys' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance-pool/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance-pool/:id/:field',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance-pool/:id:evict',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ instances: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
