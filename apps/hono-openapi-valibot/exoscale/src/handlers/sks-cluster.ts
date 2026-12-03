import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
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
          'anti-affinity-groups': v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.maxLength(8),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Anti-affinity Groups'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Nodepool description'),
          ),
          'public-ip-assignment': v.pipe(
            v.picklist(['inet4', 'dual']),
            v.description(
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
            ),
          ),
          labels: v.pipe(SksNodepoolLabelsSchema, v.description('Nodepool labels')),
          taints: v.pipe(SksNodepoolTaintsSchema, v.description('Nodepool taints')),
          'security-groups': v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Security Groups'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Nodepool name, lowercase only'),
          ),
          'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Nodepool instances type')),
          'private-networks': v.pipe(
            v.pipe(
              v.array(PrivateNetworkRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Private Networks'),
          ),
          'kubelet-image-gc': v.pipe(
            KubeletImageGcSchema,
            v.description('Kubelet image GC options'),
          ),
          'instance-prefix': v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description(
              'Prefix to apply to managed instances names (default: pool), lowercase only',
            ),
          ),
          'deploy-target': v.pipe(
            v.nullable(DeployTargetRefSchema),
            v.description('Nodepool Deploy Target'),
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
              v.minValue(20n),
              v.maxValue(51200n),
            ),
            v.description('Nodepool instances disk size in GiB'),
          ),
          'nvidia-mig-profiles': v.pipe(
            v.nullable(NvidiaMigProfilesSchema),
            v.description('Nvidia MIG Profiles'),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.partial(v.object({ cacert: v.string() }))) },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        authority: v.picklist(['control-plane', 'aggregation', 'kubelet']),
      }),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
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
          v.description('Number of instances'),
        ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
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
          instances: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ 'sks-clusters': v.array(SksClusterSchema) }))),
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
      v.object({
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Cluster description'),
          ),
        ),
        labels: v.optional(v.pipe(SksClusterLabelsSchema, v.description('Cluster Labels'))),
        cni: v.optional(v.pipe(v.picklist(['calico', 'cilium']), v.description('Cluster CNI'))),
        'auto-upgrade': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable auto upgrade of the control plane to the latest patch version available',
            ),
          ),
        ),
        networking: v.optional(
          v.pipe(NetworkingSchema, v.description('Cluster networking configuration')),
        ),
        oidc: v.optional(v.pipe(SksOidcSchema, v.description('Cluster OpenID configmap'))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Cluster name'),
        ),
        'create-default-security-group': v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Creates an ad-hoc security group based on the choice of the selected CNI',
            ),
          ),
        ),
        'enable-kube-proxy': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
            ),
          ),
        ),
        level: v.pipe(v.picklist(['starter', 'pro']), v.description('Cluster service level')),
        'feature-gates': v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'A list of Kubernetes-only Alpha features to enable for API server component',
            ),
          ),
        ),
        addons: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'exoscale-cloud-controller',
                  'exoscale-container-storage-interface',
                  'metrics-server',
                  'karpenter',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Cluster addons'),
          ),
        ),
        audit: v.optional(
          v.pipe(SksAuditCreateSchema, v.description('Kubernetes Audit Log Configuration')),
        ),
        version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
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
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Cluster description'),
          ),
          labels: v.pipe(SksClusterLabelsSchema, v.description('Cluster labels')),
          'auto-upgrade': v.pipe(
            v.boolean(),
            v.description(
              'Enable auto upgrade of the control plane to the latest patch version available',
            ),
          ),
          oidc: v.pipe(v.nullable(SksOidcSchema), v.description('Cluster OpenID configmap')),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Cluster name'),
          ),
          'enable-operators-ca': v.pipe(
            v.boolean(),
            v.description(
              'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
            ),
          ),
          'feature-gates': v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description(
              'A list of Kubernetes-only Alpha features to enable for API server component',
            ),
          ),
          addons: v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'exoscale-cloud-controller',
                  'exoscale-container-storage-interface',
                  'metrics-server',
                  'karpenter',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Cluster addons'),
          ),
          audit: v.pipe(SksAuditUpdateSchema, v.description('Kubernetes Audit Log Configuration')),
        }),
      ),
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
  .get(
    '/sks-cluster/:id/inspection',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.any())) } },
        },
      },
      description:
        'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
      summary: 'Get the latest inspection result',
      operationId: 'get-sks-cluster-inspection',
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
    '/sks-cluster/:id/generate-karpenter-nodepool',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ nodepool: v.string() }))) },
          },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter NodePool manifest with minimal configuration for an SKS cluster',
      operationId: 'generate-sks-karpenter-nodepool',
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
    '/sks-cluster/:id/generate-karpenter-exoscale-nodeclass',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ 'exoscale-nodeclass': v.string() }))),
            },
          },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter ExoscaleNodeClass manifest for an SKS cluster, including its default security group and feature flags if present',
      operationId: 'generate-sks-karpenter-exoscale-nodeclass',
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
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.maxLength(8),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Nodepool description')),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual']),
            v.description(
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
            ),
          ),
        ),
        labels: v.optional(v.pipe(SksNodepoolLabelsSchema, v.description('Nodepool labels'))),
        taints: v.optional(v.pipe(SksNodepoolTaintsSchema, v.description('Nodepool taints'))),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Security Groups'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Nodepool name, lowercase only'),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Nodepool instances type')),
        'private-networks': v.optional(
          v.pipe(
            v.pipe(
              v.array(PrivateNetworkRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Private Networks'),
          ),
        ),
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
          v.description('Number of instances'),
        ),
        'kubelet-image-gc': v.optional(
          v.pipe(KubeletImageGcSchema, v.description('Kubelet image GC options')),
        ),
        'instance-prefix': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description('Prefix to apply to instances names (default: pool), lowercase only'),
          ),
        ),
        'deploy-target': v.optional(
          v.pipe(DeployTargetRefSchema, v.description('Nodepool Deploy Target')),
        ),
        addons: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.literal('storage-lvm')),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool addons'),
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
            v.minValue(20n),
            v.maxValue(51200n),
          ),
          v.description('Nodepool instances disk size in GiB'),
        ),
        'nvidia-mig-profiles': v.optional(
          v.pipe(NvidiaMigProfilesSchema, v.description('Nvidia MIG Profiles')),
        ),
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
      v.object({ version: v.pipe(v.string(), v.description('Control plane Kubernetes version')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
