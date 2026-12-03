import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SksNodepoolSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve SKS Nodepool details',
      operationId: 'get-sks-nodepool',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update an SKS Nodepool',
      operationId: 'update-sks-nodepool',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isMaxLength(8), Schema.isUnique())
              .annotate({ description: 'Nodepool Anti-affinity Groups' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Nodepool description' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            Schema.Literals(['inet4', 'dual']).annotate({
              description:
                'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
            }),
          ),
          labels: Schema.optionalKey(
            SksNodepoolLabelsSchema.annotate({ description: 'Nodepool labels' }),
          ),
          taints: Schema.optionalKey(
            SksNodepoolTaintsSchema.annotate({ description: 'Nodepool taints' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Security Groups' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Nodepool name, lowercase only' }),
          ),
          'instance-type': Schema.optionalKey(
            InstanceTypeRefSchema.annotate({ description: 'Nodepool instances type' }),
          ),
          'private-networks': Schema.optionalKey(
            Schema.Array(PrivateNetworkRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Private Networks' }),
          ),
          'kubelet-image-gc': Schema.optionalKey(
            KubeletImageGcSchema.annotate({ description: 'Kubelet image GC options' }),
          ),
          'instance-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description:
                'Prefix to apply to managed instances names (default: pool), lowercase only',
            }),
          ),
          'deploy-target': Schema.optionalKey(
            Schema.NullOr(DeployTargetRefSchema).annotate({
              description: 'Nodepool Deploy Target',
            }),
          ),
          'disk-size': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(20n),
                Schema.isLessThanOrEqualToBigInt(51200n),
              )
              .annotate({ description: 'Nodepool instances disk size in GiB' }),
          ),
          'nvidia-mig-profiles': Schema.optionalKey(
            Schema.NullOr(NvidiaMigProfilesSchema).annotate({ description: 'Nvidia MIG Profiles' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an SKS Nodepool',
      operationId: 'delete-sks-nodepool',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ cacert: Schema.optionalKey(Schema.String) }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          authority: Schema.Literals(['control-plane', 'aggregation', 'kubelet']),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Scale a SKS Nodepool',
      operationId: 'scale-sks-nodepool',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'Number of instances' }),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Upgrade a SKS cluster to pro',
      operationId: 'upgrade-sks-cluster-service-level',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate Exoscale CSI credentials',
      operationId: 'rotate-sks-csi-credentials',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instances: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'sks-clusters': Schema.optionalKey(Schema.Array(SksClusterSchema)),
                  }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create an SKS cluster',
      operationId: 'create-sks-cluster',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Cluster description' }),
          ),
          labels: Schema.optionalKey(
            SksClusterLabelsSchema.annotate({ description: 'Cluster Labels' }),
          ),
          cni: Schema.optionalKey(
            Schema.Literals(['calico', 'cilium']).annotate({ description: 'Cluster CNI' }),
          ),
          'auto-upgrade': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable auto upgrade of the control plane to the latest patch version available',
            }),
          ),
          networking: Schema.optionalKey(
            NetworkingSchema.annotate({ description: 'Cluster networking configuration' }),
          ),
          oidc: Schema.optionalKey(
            SksOidcSchema.annotate({ description: 'Cluster OpenID configmap' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Cluster name' }),
          'create-default-security-group': Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Creates an ad-hoc security group based on the choice of the selected CNI',
            }),
          ),
          'enable-kube-proxy': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
            }),
          ),
          level: Schema.Literals(['starter', 'pro']).annotate({
            description: 'Cluster service level',
          }),
          'feature-gates': Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'A list of Kubernetes-only Alpha features to enable for API server component',
              }),
          ),
          addons: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'exoscale-cloud-controller',
                'exoscale-container-storage-interface',
                'metrics-server',
                'karpenter',
              ]),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'Cluster addons' }),
          ),
          audit: Schema.optionalKey(
            SksAuditCreateSchema.annotate({ description: 'Kubernetes Audit Log Configuration' }),
          ),
          version: Schema.String.annotate({ description: 'Control plane Kubernetes version' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SksClusterSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve SKS cluster details',
      operationId: 'get-sks-cluster',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update an SKS cluster',
      operationId: 'update-sks-cluster',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Cluster description' }),
          ),
          labels: Schema.optionalKey(
            SksClusterLabelsSchema.annotate({ description: 'Cluster labels' }),
          ),
          'auto-upgrade': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable auto upgrade of the control plane to the latest patch version available',
            }),
          ),
          oidc: Schema.optionalKey(
            Schema.NullOr(SksOidcSchema).annotate({ description: 'Cluster OpenID configmap' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Cluster name' }),
          ),
          'enable-operators-ca': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
            }),
          ),
          'feature-gates': Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
              description:
                'A list of Kubernetes-only Alpha features to enable for API server component',
            }),
          ),
          addons: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'exoscale-cloud-controller',
                'exoscale-container-storage-interface',
                'metrics-server',
                'karpenter',
              ]),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'Cluster addons' }),
          ),
          audit: Schema.optionalKey(
            SksAuditUpdateSchema.annotate({ description: 'Kubernetes Audit Log Configuration' }),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an SKS cluster',
      operationId: 'delete-sks-cluster',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
            },
          },
        },
      },
      description:
        'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
      summary: 'Get the latest inspection result',
      operationId: 'get-sks-cluster-inspection',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate Exoscale CCM credentials',
      operationId: 'rotate-sks-ccm-credentials',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ nodepool: Schema.optionalKey(Schema.String) }),
                ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ 'exoscale-nodeclass': Schema.optionalKey(Schema.String) }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a new SKS Nodepool',
      operationId: 'create-sks-nodepool',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isMaxLength(8), Schema.isUnique())
              .annotate({ description: 'Nodepool Anti-affinity Groups' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Nodepool description' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            Schema.Literals(['inet4', 'dual']).annotate({
              description:
                'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
            }),
          ),
          labels: Schema.optionalKey(
            SksNodepoolLabelsSchema.annotate({ description: 'Nodepool labels' }),
          ),
          taints: Schema.optionalKey(
            SksNodepoolTaintsSchema.annotate({ description: 'Nodepool taints' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Security Groups' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Nodepool name, lowercase only' }),
          'instance-type': InstanceTypeRefSchema.annotate({
            description: 'Nodepool instances type',
          }),
          'private-networks': Schema.optionalKey(
            Schema.Array(PrivateNetworkRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Private Networks' }),
          ),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanBigInt(0n),
            )
            .annotate({ description: 'Number of instances' }),
          'kubelet-image-gc': Schema.optionalKey(
            KubeletImageGcSchema.annotate({ description: 'Kubelet image GC options' }),
          ),
          'instance-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description: 'Prefix to apply to instances names (default: pool), lowercase only',
            }),
          ),
          'deploy-target': Schema.optionalKey(
            DeployTargetRefSchema.annotate({ description: 'Nodepool Deploy Target' }),
          ),
          addons: Schema.optionalKey(
            Schema.Array(Schema.Literal('storage-lvm'))
              .check(Schema.isUnique())
              .annotate({ description: 'Nodepool addons' }),
          ),
          'disk-size': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(20n),
              Schema.isLessThanOrEqualToBigInt(51200n),
            )
            .annotate({ description: 'Nodepool instances disk size in GiB' }),
          'nvidia-mig-profiles': Schema.optionalKey(
            NvidiaMigProfilesSchema.annotate({ description: 'Nvidia MIG Profiles' }),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate Exoscale Karpenter credentials',
      operationId: 'rotate-sks-karpenter-credentials',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Rotate operators certificate authority',
      operationId: 'rotate-sks-operators-ca',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Upgrade an SKS cluster',
      operationId: 'upgrade-sks-cluster',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.annotate({ description: 'Control plane Kubernetes version' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
