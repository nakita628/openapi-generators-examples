import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() })),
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
    validator('param', z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() })),
    validator(
      'json',
      z.object({
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .max(8)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Nodepool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
          })
          .exactOptional(),
        labels: SksNodepoolLabelsSchema.meta({ description: 'Nodepool labels' }).exactOptional(),
        taints: SksNodepoolTaintsSchema.meta({ description: 'Nodepool taints' }).exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Security Groups' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Nodepool name, lowercase only' })
          .exactOptional(),
        'instance-type': InstanceTypeRefSchema.meta({
          description: 'Nodepool instances type',
        }).exactOptional(),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Private Networks' })
          .exactOptional(),
        'kubelet-image-gc': KubeletImageGcSchema.meta({
          description: 'Kubelet image GC options',
        }).exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({
            description:
              'Prefix to apply to managed instances names (default: pool), lowercase only',
          })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.nullable()
          .meta({ description: 'Nodepool Deploy Target' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(51200n))
          .meta({ description: 'Nodepool instances disk size in GiB' })
          .exactOptional(),
        'nvidia-mig-profiles': NvidiaMigProfilesSchema.nullable()
          .meta({ description: 'Nvidia MIG Profiles' })
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id/authority/:authority/cert',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ cacert: z.string().exactOptional() })),
            },
          },
        },
      },
      description:
        'This operation returns the certificate for the given SKS cluster authority encoded in base64.',
      summary: 'Get the certificate for a SKS cluster authority',
      operationId: 'get-sks-cluster-authority-cert',
    }),
    validator(
      'param',
      z.object({ id: z.uuid(), authority: z.enum(['control-plane', 'aggregation', 'kubelet']) }),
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
    validator('param', z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() })),
    validator(
      'json',
      z.object({
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'Number of instances' }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() })),
    validator(
      'json',
      z.object({
        instances: z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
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
              schema: resolver(
                z.object({ 'sks-clusters': z.array(SksClusterSchema).exactOptional() }),
              ),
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
      z.object({
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Cluster description' })
          .exactOptional(),
        labels: SksClusterLabelsSchema.meta({ description: 'Cluster Labels' }).exactOptional(),
        cni: z.enum(['calico', 'cilium']).meta({ description: 'Cluster CNI' }).exactOptional(),
        'auto-upgrade': z
          .boolean()
          .meta({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          })
          .exactOptional(),
        networking: NetworkingSchema.meta({
          description: 'Cluster networking configuration',
        }).exactOptional(),
        oidc: SksOidcSchema.meta({ description: 'Cluster OpenID configmap' }).exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Cluster name' }),
        'create-default-security-group': z
          .boolean()
          .nullable()
          .meta({
            description: 'Creates an ad-hoc security group based on the choice of the selected CNI',
          })
          .exactOptional(),
        'enable-kube-proxy': z
          .boolean()
          .meta({
            description:
              'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
          })
          .exactOptional(),
        level: z.enum(['starter', 'pro']).meta({ description: 'Cluster service level' }),
        'feature-gates': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          })
          .exactOptional(),
        addons: z
          .array(
            z.enum([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Cluster addons' })
          .exactOptional(),
        audit: SksAuditCreateSchema.meta({
          description: 'Kubernetes Audit Log Configuration',
        }).exactOptional(),
        version: z.string().meta({ description: 'Control plane Kubernetes version' }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Cluster description' })
          .exactOptional(),
        labels: SksClusterLabelsSchema.meta({ description: 'Cluster labels' }).exactOptional(),
        'auto-upgrade': z
          .boolean()
          .meta({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          })
          .exactOptional(),
        oidc: SksOidcSchema.nullable()
          .meta({ description: 'Cluster OpenID configmap' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Cluster name' }).exactOptional(),
        'enable-operators-ca': z
          .boolean()
          .meta({
            description:
              'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
          })
          .exactOptional(),
        'feature-gates': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          })
          .exactOptional(),
        addons: z
          .array(
            z.enum([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Cluster addons' })
          .exactOptional(),
        audit: SksAuditUpdateSchema.meta({
          description: 'Kubernetes Audit Log Configuration',
        }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id/inspection',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(z.record(z.string(), z.any())) } },
        },
      },
      description:
        'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
      summary: 'Get the latest inspection result',
      operationId: 'get-sks-cluster-inspection',
    }),
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/generate-karpenter-nodepool',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ nodepool: z.string().exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter NodePool manifest with minimal configuration for an SKS cluster',
      operationId: 'generate-sks-karpenter-nodepool',
    }),
    validator('param', z.object({ id: z.uuid() })),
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
            'application/json': {
              schema: resolver(z.object({ 'exoscale-nodeclass': z.string().exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter ExoscaleNodeClass manifest for an SKS cluster, including its default security group and feature flags if present',
      operationId: 'generate-sks-karpenter-exoscale-nodeclass',
    }),
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .max(8)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Nodepool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
          })
          .exactOptional(),
        labels: SksNodepoolLabelsSchema.meta({ description: 'Nodepool labels' }).exactOptional(),
        taints: SksNodepoolTaintsSchema.meta({ description: 'Nodepool taints' }).exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Security Groups' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Nodepool name, lowercase only' }),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Nodepool instances type' }),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Private Networks' })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Number of instances' }),
        'kubelet-image-gc': KubeletImageGcSchema.meta({
          description: 'Kubelet image GC options',
        }).exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({
            description: 'Prefix to apply to instances names (default: pool), lowercase only',
          })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.meta({
          description: 'Nodepool Deploy Target',
        }).exactOptional(),
        addons: z
          .array(z.literal('storage-lvm'))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool addons' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(51200n))
          .meta({ description: 'Nodepool instances disk size in GiB' }),
        'nvidia-mig-profiles': NvidiaMigProfilesSchema.meta({
          description: 'Nvidia MIG Profiles',
        }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ version: z.string().meta({ description: 'Control plane Kubernetes version' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
