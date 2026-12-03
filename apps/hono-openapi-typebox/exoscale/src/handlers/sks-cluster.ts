import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const sksClusterHandler = new Hono()
  .get(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SksNodepoolSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve SKS Nodepool details',
      operationId: 'get-sks-nodepool',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'sks-nodepool-id': Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update an SKS Nodepool',
      operationId: 'update-sks-nodepool',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'sks-nodepool-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an SKS Nodepool',
      operationId: 'delete-sks-nodepool',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'sks-nodepool-id': Type.String({ format: 'uuid' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ cacert: Type.Optional(Type.String()) })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          authority: Type.Union([
            Type.Literal('control-plane'),
            Type.Literal('aggregation'),
            Type.Literal('kubelet'),
          ]),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Scale a SKS Nodepool',
      operationId: 'scale-sks-nodepool',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'sks-nodepool-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ size: Type.Integer({ minimum: 0, description: 'Number of instances' }) }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Upgrade a SKS cluster to pro',
      operationId: 'upgrade-sks-cluster-service-level',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-csi-credentials',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate Exoscale CSI credentials',
      operationId: 'rotate-sks-csi-credentials',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id:evict',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        'This operation evicts the specified Compute instances member from the Nodepool, shrinking it to `&lt;current nodepool size&gt; - &lt;# evicted members&gt;`.',
      summary: 'Evict Nodepool members',
      operationId: 'evict-sks-nodepool-members',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'sks-nodepool-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          instances: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ 'sks-clusters': Type.Optional(Type.Array(SksClusterSchema)) }),
                ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create an SKS cluster',
      operationId: 'create-sks-cluster',
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SksClusterSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve SKS cluster details',
      operationId: 'get-sks-cluster',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update an SKS cluster',
      operationId: 'update-sks-cluster',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an SKS cluster',
      operationId: 'delete-sks-cluster',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sks-cluster/:id/inspection',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
        },
      },
      description:
        'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
      summary: 'Get the latest inspection result',
      operationId: 'get-sks-cluster-inspection',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-ccm-credentials',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate Exoscale CCM credentials',
      operationId: 'rotate-sks-ccm-credentials',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ nodepool: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter NodePool manifest with minimal configuration for an SKS cluster',
      operationId: 'generate-sks-karpenter-nodepool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ 'exoscale-nodeclass': Type.Optional(Type.String()) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary:
        'Generate a Karpenter ExoscaleNodeClass manifest for an SKS cluster, including its default security group and feature flags if present',
      operationId: 'generate-sks-karpenter-exoscale-nodeclass',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sks-cluster/:id/nodepool',
    describeRoute({
      tags: ['nodepool'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a new SKS Nodepool',
      operationId: 'create-sks-nodepool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate Exoscale Karpenter credentials',
      operationId: 'rotate-sks-karpenter-credentials',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/rotate-operators-ca',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate operators certificate authority',
      operationId: 'rotate-sks-operators-ca',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sks-cluster/:id/upgrade',
    describeRoute({
      tags: ['cluster'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Upgrade an SKS cluster',
      operationId: 'upgrade-sks-cluster',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ version: Type.String({ description: 'Control plane Kubernetes version' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
