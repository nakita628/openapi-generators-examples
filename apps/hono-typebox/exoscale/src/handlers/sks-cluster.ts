import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PrivateNetworkRefSchema,
  SksNodepoolLabelsSchema,
  AntiAffinityGroupRefSchema,
  NvidiaMigProfilesSchema,
  SksAuditUpdateSchema,
  SecurityGroupRefSchema,
  SksOidcSchema,
  KubeletImageGcSchema,
  NetworkingSchema,
  DeployTargetRefSchema,
  SksClusterLabelsSchema,
  InstanceTypeRefSchema,
  SksNodepoolTaintsSchema,
  SksAuditCreateSchema,
} from '../components'

export const sksClusterHandler = new Hono()
  .get(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'sks-nodepool-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'sks-nodepool-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        'anti-affinity-groups': Type.Optional(
          Type.Array(AntiAffinityGroupRefSchema, {
            maxItems: 8,
            uniqueItems: true,
            description: 'Nodepool Anti-affinity Groups',
          }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Nodepool description' }),
        ),
        'public-ip-assignment': Type.Optional(
          Type.Union([Type.Literal('inet4'), Type.Literal('dual')], {
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
          }),
        ),
        labels: Type.Optional(SksNodepoolLabelsSchema),
        taints: Type.Optional(SksNodepoolTaintsSchema),
        'security-groups': Type.Optional(
          Type.Array(SecurityGroupRefSchema, {
            maxItems: 16,
            uniqueItems: true,
            description: 'Nodepool Security Groups',
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'Nodepool name, lowercase only',
          }),
        ),
        'instance-type': Type.Optional(InstanceTypeRefSchema),
        'private-networks': Type.Optional(
          Type.Array(PrivateNetworkRefSchema, {
            maxItems: 16,
            uniqueItems: true,
            description: 'Nodepool Private Networks',
          }),
        ),
        'kubelet-image-gc': Type.Optional(KubeletImageGcSchema),
        'instance-prefix': Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 30,
            description:
              'Prefix to apply to managed instances names (default: pool), lowercase only',
          }),
        ),
        'deploy-target': Type.Optional(Type.Union([DeployTargetRefSchema, Type.Null()])),
        'disk-size': Type.Optional(
          Type.Integer({
            minimum: 20,
            maximum: 51200,
            description: 'Nodepool instances disk size in GiB',
          }),
        ),
        'nvidia-mig-profiles': Type.Optional(Type.Union([NvidiaMigProfilesSchema, Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'sks-nodepool-id': Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id/authority/:authority/cert',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        authority: Type.Union([
          Type.Literal('control-plane'),
          Type.Literal('aggregation'),
          Type.Literal('kubelet'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id:scale',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'sks-nodepool-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ size: Type.Integer({ minimum: 0, description: 'Number of instances' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/upgrade-service-level',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-csi-credentials',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id:evict',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        'sks-nodepool-id': Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        instances: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sks-cluster', (c) => { throw new Error('Not implemented') })
  .post(
    '/sks-cluster',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 255, description: 'Cluster description' }),
            Type.Null(),
          ]),
        ),
        labels: Type.Optional(SksClusterLabelsSchema),
        cni: Type.Optional(
          Type.Union([Type.Literal('calico'), Type.Literal('cilium')], {
            description: 'Cluster CNI',
          }),
        ),
        'auto-upgrade': Type.Optional(
          Type.Boolean({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          }),
        ),
        networking: Type.Optional(NetworkingSchema),
        oidc: Type.Optional(SksOidcSchema),
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Cluster name' }),
        'create-default-security-group': Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Creates an ad-hoc security group based on the choice of the selected CNI',
            }),
            Type.Null(),
          ]),
        ),
        'enable-kube-proxy': Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
          }),
        ),
        level: Type.Union([Type.Literal('starter'), Type.Literal('pro')], {
          description: 'Cluster service level',
        }),
        'feature-gates': Type.Optional(
          Type.Array(Type.String(), {
            uniqueItems: true,
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          }),
        ),
        addons: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('exoscale-cloud-controller'),
              Type.Literal('exoscale-container-storage-interface'),
              Type.Literal('metrics-server'),
              Type.Literal('karpenter'),
            ]),
            { uniqueItems: true, description: 'Cluster addons' },
          ),
        ),
        audit: Type.Optional(SksAuditCreateSchema),
        version: Type.String({ description: 'Control plane Kubernetes version' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 255, description: 'Cluster description' }),
            Type.Null(),
          ]),
        ),
        labels: Type.Optional(SksClusterLabelsSchema),
        'auto-upgrade': Type.Optional(
          Type.Boolean({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          }),
        ),
        oidc: Type.Optional(Type.Union([SksOidcSchema, Type.Null()])),
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Cluster name' }),
        ),
        'enable-operators-ca': Type.Optional(
          Type.Boolean({
            description:
              'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
          }),
        ),
        'feature-gates': Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              uniqueItems: true,
              description:
                'A list of Kubernetes-only Alpha features to enable for API server component',
            }),
            Type.Null(),
          ]),
        ),
        addons: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('exoscale-cloud-controller'),
              Type.Literal('exoscale-container-storage-interface'),
              Type.Literal('metrics-server'),
              Type.Literal('karpenter'),
            ]),
            { uniqueItems: true, description: 'Cluster addons' },
          ),
        ),
        audit: Type.Optional(SksAuditUpdateSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sks-cluster/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id/inspection',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-ccm-credentials',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/generate-karpenter-nodepool',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/generate-karpenter-exoscale-nodeclass',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sks-cluster/:id/nodepool',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        'anti-affinity-groups': Type.Optional(
          Type.Array(AntiAffinityGroupRefSchema, {
            maxItems: 8,
            uniqueItems: true,
            description: 'Nodepool Anti-affinity Groups',
          }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Nodepool description' }),
        ),
        'public-ip-assignment': Type.Optional(
          Type.Union([Type.Literal('inet4'), Type.Literal('dual')], {
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
          }),
        ),
        labels: Type.Optional(SksNodepoolLabelsSchema),
        taints: Type.Optional(SksNodepoolTaintsSchema),
        'security-groups': Type.Optional(
          Type.Array(SecurityGroupRefSchema, {
            maxItems: 16,
            uniqueItems: true,
            description: 'Nodepool Security Groups',
          }),
        ),
        name: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'Nodepool name, lowercase only',
        }),
        'instance-type': InstanceTypeRefSchema,
        'private-networks': Type.Optional(
          Type.Array(PrivateNetworkRefSchema, {
            maxItems: 16,
            uniqueItems: true,
            description: 'Nodepool Private Networks',
          }),
        ),
        size: Type.Integer({ exclusiveMinimum: 0, description: 'Number of instances' }),
        'kubelet-image-gc': Type.Optional(KubeletImageGcSchema),
        'instance-prefix': Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 30,
            description: 'Prefix to apply to instances names (default: pool), lowercase only',
          }),
        ),
        'deploy-target': Type.Optional(DeployTargetRefSchema),
        addons: Type.Optional(
          Type.Array(Type.Literal('storage-lvm'), {
            uniqueItems: true,
            description: 'Nodepool addons',
          }),
        ),
        'disk-size': Type.Integer({
          minimum: 20,
          maximum: 51200,
          description: 'Nodepool instances disk size in GiB',
        }),
        'nvidia-mig-profiles': Type.Optional(NvidiaMigProfilesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-karpenter-credentials',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-operators-ca',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/upgrade',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ version: Type.String({ description: 'Control plane Kubernetes version' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
