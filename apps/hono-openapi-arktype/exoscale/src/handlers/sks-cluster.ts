import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PrivateNetworkRefSchema,
  SksNodepoolLabelsSchema,
  AntiAffinityGroupRefSchema,
  NvidiaMigProfilesSchema,
  SksAuditUpdateSchema,
  SecurityGroupRefSchema,
  SksOidcSchema,
  OperationSchema,
  KubeletImageGcSchema,
  NetworkingSchema,
  SksClusterSchema,
  DeployTargetRefSchema,
  SksNodepoolSchema,
  SksClusterLabelsSchema,
  InstanceTypeRefSchema,
  SksNodepoolTaintsSchema,
  SksAuditCreateSchema,
} from '../components'

export const sksClusterHandler = new Hono()
  .get(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(SksNodepoolSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve SKS Nodepool details',
      operationId: 'get-sks-nodepool',
    }),
    validator('param', type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update an SKS Nodepool',
      operationId: 'update-sks-nodepool',
    }),
    validator('param', type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })),
    validator(
      'json',
      type({
        'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
          .and(type('unknown[] <= 8'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool description'),
        'public-ip-assignment?': type("'inet4' | 'dual'").describe(
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
        ),
        'labels?': SksNodepoolLabelsSchema.describe('Nodepool labels'),
        'taints?': SksNodepoolTaintsSchema.describe('Nodepool taints'),
        'security-groups?': type(type(SecurityGroupRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Security Groups'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool name, lowercase only'),
        'instance-type?': InstanceTypeRefSchema.describe('Nodepool instances type'),
        'private-networks?': type(type(PrivateNetworkRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Private Networks'),
        'kubelet-image-gc?': KubeletImageGcSchema.describe('Kubelet image GC options'),
        'instance-prefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Prefix to apply to managed instances names (default: pool), lowercase only'),
        'deploy-target?': type(DeployTargetRefSchema).or('null').describe('Nodepool Deploy Target'),
        'disk-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Nodepool instances disk size in GiB'),
        'nvidia-mig-profiles?': type(NvidiaMigProfilesSchema)
          .or('null')
          .describe('Nvidia MIG Profiles'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete an SKS Nodepool',
      operationId: 'delete-sks-nodepool',
    }),
    validator('param', type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id/authority/:authority/cert',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(type({ 'cacert?': 'string' })) } },
        },
      },
      description:
        'This operation returns the certificate for the given SKS cluster authority encoded in base64.',
      summary: 'Get the certificate for a SKS cluster authority',
      operationId: 'get-sks-cluster-authority-cert',
    }),
    validator(
      'param',
      type({ id: 'string.uuid', authority: "'control-plane' | 'aggregation' | 'kubelet'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id:scale',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Scale a SKS Nodepool',
      operationId: 'scale-sks-nodepool',
    }),
    validator('param', type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })),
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
          .describe('Number of instances'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/upgrade-service-level',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Upgrade a SKS cluster to pro',
      operationId: 'upgrade-sks-cluster-service-level',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-csi-credentials',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Rotate Exoscale CSI credentials',
      operationId: 'rotate-sks-csi-credentials',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id:evict',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        'This operation evicts the specified Compute instances member from the Nodepool, shrinking it to `&lt;current nodepool size&gt; - &lt;# evicted members&gt;`.',
      summary: 'Evict Nodepool members',
      operationId: 'evict-sks-nodepool-members',
    }),
    validator('param', type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })),
    validator(
      'json',
      type({
        'instances?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(type({ 'sks-clusters?': type(SksClusterSchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: 'List SKS clusters',
      operationId: 'list-sks-clusters',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sks-cluster',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create an SKS cluster',
      operationId: 'create-sks-cluster',
    }),
    validator(
      'json',
      type({
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Cluster description'),
        'labels?': SksClusterLabelsSchema.describe('Cluster Labels'),
        'cni?': type("'calico' | 'cilium'").describe('Cluster CNI'),
        'auto-upgrade?': type('boolean').describe(
          'Enable auto upgrade of the control plane to the latest patch version available',
        ),
        'networking?': NetworkingSchema.describe('Cluster networking configuration'),
        'oidc?': SksOidcSchema.describe('Cluster OpenID configmap'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Cluster name'),
        'create-default-security-group?': type('boolean | null').describe(
          'Creates an ad-hoc security group based on the choice of the selected CNI',
        ),
        'enable-kube-proxy?': type('boolean').describe(
          'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
        ),
        level: type("'starter' | 'pro'").describe('Cluster service level'),
        'feature-gates?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
        'addons?': type(
          "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Cluster addons'),
        'audit?': SksAuditCreateSchema.describe('Kubernetes Audit Log Configuration'),
        version: type('string').describe('Control plane Kubernetes version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(SksClusterSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve SKS cluster details',
      operationId: 'get-sks-cluster',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update an SKS cluster',
      operationId: 'update-sks-cluster',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Cluster description'),
        'labels?': SksClusterLabelsSchema.describe('Cluster labels'),
        'auto-upgrade?': type('boolean').describe(
          'Enable auto upgrade of the control plane to the latest patch version available',
        ),
        'oidc?': type(SksOidcSchema).or('null').describe('Cluster OpenID configmap'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Cluster name'),
        'enable-operators-ca?': type('boolean').describe(
          'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
        ),
        'feature-gates?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
        'addons?': type(
          "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Cluster addons'),
        'audit?': SksAuditUpdateSchema.describe('Kubernetes Audit Log Configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sks-cluster/:id',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete an SKS cluster',
      operationId: 'delete-sks-cluster',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id/inspection',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(type({ '[string]': 'unknown' })) } },
        },
      },
      description:
        'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
      summary: 'Get the latest inspection result',
      operationId: 'get-sks-cluster-inspection',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-ccm-credentials',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Rotate Exoscale CCM credentials',
      operationId: 'rotate-sks-ccm-credentials',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/generate-karpenter-nodepool',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(type({ 'nodepool?': 'string' })) } },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter NodePool manifest with minimal configuration for an SKS cluster',
      operationId: 'generate-sks-karpenter-nodepool',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/generate-karpenter-exoscale-nodeclass',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(type({ 'exoscale-nodeclass?': 'string' })) },
          },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter ExoscaleNodeClass manifest for an SKS cluster, including its default security group and feature flags if present',
      operationId: 'generate-sks-karpenter-exoscale-nodeclass',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sks-cluster/:id/nodepool',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a new SKS Nodepool',
      operationId: 'create-sks-nodepool',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
          .and(type('unknown[] <= 8'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool description'),
        'public-ip-assignment?': type("'inet4' | 'dual'").describe(
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
        ),
        'labels?': SksNodepoolLabelsSchema.describe('Nodepool labels'),
        'taints?': SksNodepoolTaintsSchema.describe('Nodepool taints'),
        'security-groups?': type(type(SecurityGroupRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Security Groups'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool name, lowercase only'),
        'instance-type': InstanceTypeRefSchema.describe('Nodepool instances type'),
        'private-networks?': type(type(PrivateNetworkRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Private Networks'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Number of instances'),
        'kubelet-image-gc?': KubeletImageGcSchema.describe('Kubelet image GC options'),
        'instance-prefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Prefix to apply to instances names (default: pool), lowercase only'),
        'deploy-target?': DeployTargetRefSchema.describe('Nodepool Deploy Target'),
        'addons?': type("'storage-lvm'[]")
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool addons'),
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Nodepool instances disk size in GiB'),
        'nvidia-mig-profiles?': NvidiaMigProfilesSchema.describe('Nvidia MIG Profiles'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-karpenter-credentials',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Rotate Exoscale Karpenter credentials',
      operationId: 'rotate-sks-karpenter-credentials',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-operators-ca',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Rotate operators certificate authority',
      operationId: 'rotate-sks-operators-ca',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/upgrade',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Upgrade an SKS cluster',
      operationId: 'upgrade-sks-cluster',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({ version: type('string').describe('Control plane Kubernetes version') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
