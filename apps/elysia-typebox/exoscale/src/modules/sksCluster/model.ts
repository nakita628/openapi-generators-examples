import { t, type UnwrapSchema } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  InstanceTypeRefSchema,
  KubeletImageGcSchema,
  NetworkingSchema,
  NvidiaMigProfilesSchema,
  PrivateNetworkRefSchema,
  SecurityGroupRefSchema,
  SksAuditCreateSchema,
  SksAuditUpdateSchema,
  SksClusterSchema,
  SksClusterLabelsSchema,
  SksNodepoolLabelsSchema,
  SksNodepoolTaintsSchema,
  SksOidcSchema,
} from '../../components/schemas'

export const SksClusterModel = {
  getSksNodepoolParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'sks-nodepool-id': t.String({ format: 'uuid' }),
  }),
  updateSksNodepoolParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'sks-nodepool-id': t.String({ format: 'uuid' }),
  }),
  updateSksNodepoolBody: t.Object({
    'anti-affinity-groups': t.Optional(
      t.Array(AntiAffinityGroupRefSchema, {
        maxItems: 8,
        uniqueItems: true,
        description: 'Nodepool Anti-affinity Groups',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Nodepool description' })),
    'public-ip-assignment': t.Optional(
      t.UnionEnum(['inet4', 'dual'], {
        description:
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
        default: undefined,
      }),
    ),
    labels: t.Optional(SksNodepoolLabelsSchema),
    taints: t.Optional(SksNodepoolTaintsSchema),
    'security-groups': t.Optional(
      t.Array(SecurityGroupRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Security Groups',
      }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Nodepool name, lowercase only' }),
    ),
    'instance-type': t.Optional(InstanceTypeRefSchema),
    'private-networks': t.Optional(
      t.Array(PrivateNetworkRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Private Networks',
      }),
    ),
    'kubelet-image-gc': t.Optional(KubeletImageGcSchema),
    'instance-prefix': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description: 'Prefix to apply to managed instances names (default: pool), lowercase only',
      }),
    ),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    'disk-size': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 20,
        maximum: 51200,
        description: 'Nodepool instances disk size in GiB',
      }),
    ),
    'nvidia-mig-profiles': t.Optional(NvidiaMigProfilesSchema),
  }),
  deleteSksNodepoolParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'sks-nodepool-id': t.String({ format: 'uuid' }),
  }),
  getSksClusterAuthorityCertParams: t.Object({
    id: t.String({ format: 'uuid' }),
    authority: t.UnionEnum(['control-plane', 'aggregation', 'kubelet'], { default: undefined }),
  }),
  getSksClusterAuthorityCertResponse200: t.Object({ cacert: t.Optional(t.String()) }),
  upgradeSksClusterServiceLevelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  rotateSksCsiCredentialsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listSksClustersResponse200: t.Object({ 'sks-clusters': t.Optional(t.Array(SksClusterSchema)) }),
  createSksClusterBody: t.Object({
    description: t.Optional(
      t.Union([t.String({ maxLength: 255, description: 'Cluster description' }), t.Null()]),
    ),
    labels: t.Optional(SksClusterLabelsSchema),
    cni: t.Optional(
      t.UnionEnum(['calico', 'cilium'], { description: 'Cluster CNI', default: undefined }),
    ),
    'auto-upgrade': t.Optional(
      t.Boolean({
        description:
          'Enable auto upgrade of the control plane to the latest patch version available',
      }),
    ),
    networking: t.Optional(NetworkingSchema),
    oidc: t.Optional(SksOidcSchema),
    name: t.String({ minLength: 1, maxLength: 255, description: 'Cluster name' }),
    'create-default-security-group': t.Optional(
      t.Union([
        t.Boolean({
          description: 'Creates an ad-hoc security group based on the choice of the selected CNI',
        }),
        t.Null(),
      ]),
    ),
    'enable-kube-proxy': t.Optional(
      t.Boolean({
        description:
          'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
      }),
    ),
    level: t.UnionEnum(['starter', 'pro'], {
      description: 'Cluster service level',
      default: undefined,
    }),
    'feature-gates': t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description: 'A list of Kubernetes-only Alpha features to enable for API server component',
      }),
    ),
    addons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'exoscale-cloud-controller',
            'exoscale-container-storage-interface',
            'metrics-server',
            'karpenter',
          ],
          { default: undefined },
        ),
        { uniqueItems: true, description: 'Cluster addons' },
      ),
    ),
    audit: t.Optional(SksAuditCreateSchema),
    version: t.String({ description: 'Control plane Kubernetes version' }),
  }),
  getSksClusterParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateSksClusterParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateSksClusterBody: t.Object({
    description: t.Optional(
      t.Union([t.String({ maxLength: 255, description: 'Cluster description' }), t.Null()]),
    ),
    labels: t.Optional(SksClusterLabelsSchema),
    'auto-upgrade': t.Optional(
      t.Boolean({
        description:
          'Enable auto upgrade of the control plane to the latest patch version available',
      }),
    ),
    oidc: t.Optional(SksOidcSchema),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Cluster name' })),
    'enable-operators-ca': t.Optional(
      t.Boolean({
        description:
          'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
      }),
    ),
    'feature-gates': t.Optional(
      t.Union([
        t.Array(t.String(), {
          uniqueItems: true,
          description:
            'A list of Kubernetes-only Alpha features to enable for API server component',
        }),
        t.Null(),
      ]),
    ),
    addons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'exoscale-cloud-controller',
            'exoscale-container-storage-interface',
            'metrics-server',
            'karpenter',
          ],
          { default: undefined },
        ),
        { uniqueItems: true, description: 'Cluster addons' },
      ),
    ),
    audit: t.Optional(SksAuditUpdateSchema),
  }),
  deleteSksClusterParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getSksClusterInspectionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getSksClusterInspectionResponse200: t.Record(t.String(), t.Unknown()),
  rotateSksCcmCredentialsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  generateSksKarpenterNodepoolParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  generateSksKarpenterNodepoolResponse200: t.Object({ nodepool: t.Optional(t.String()) }),
  generateSksKarpenterExoscaleNodeclassParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  generateSksKarpenterExoscaleNodeclassResponse200: t.Object({
    'exoscale-nodeclass': t.Optional(t.String()),
  }),
  createSksNodepoolParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createSksNodepoolBody: t.Object({
    'anti-affinity-groups': t.Optional(
      t.Array(AntiAffinityGroupRefSchema, {
        maxItems: 8,
        uniqueItems: true,
        description: 'Nodepool Anti-affinity Groups',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Nodepool description' })),
    'public-ip-assignment': t.Optional(
      t.UnionEnum(['inet4', 'dual'], {
        description:
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
        default: undefined,
      }),
    ),
    labels: t.Optional(SksNodepoolLabelsSchema),
    taints: t.Optional(SksNodepoolTaintsSchema),
    'security-groups': t.Optional(
      t.Array(SecurityGroupRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Security Groups',
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 255, description: 'Nodepool name, lowercase only' }),
    'instance-type': InstanceTypeRefSchema,
    'private-networks': t.Optional(
      t.Array(PrivateNetworkRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Private Networks',
      }),
    ),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Number of instances',
    }),
    'kubelet-image-gc': t.Optional(KubeletImageGcSchema),
    'instance-prefix': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description: 'Prefix to apply to instances names (default: pool), lowercase only',
      }),
    ),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    addons: t.Optional(
      t.Array(t.Literal('storage-lvm'), { uniqueItems: true, description: 'Nodepool addons' }),
    ),
    'disk-size': t.Integer({
      format: 'int64',
      minimum: 20,
      maximum: 51200,
      description: 'Nodepool instances disk size in GiB',
    }),
    'nvidia-mig-profiles': t.Optional(NvidiaMigProfilesSchema),
  }),
  rotateSksKarpenterCredentialsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  rotateSksOperatorsCaParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  upgradeSksClusterParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  upgradeSksClusterBody: t.Object({
    version: t.String({ description: 'Control plane Kubernetes version' }),
  }),
} as const

export type SksClusterModel = {
  [k in keyof typeof SksClusterModel]: UnwrapSchema<(typeof SksClusterModel)[k]>
}
