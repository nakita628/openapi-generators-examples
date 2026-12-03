import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const ApplianceClusterSchema = Type.Object(
  {
    resourceLink: Type.Optional(
      Type.String({
        description:
          'Immutable. Self-link of the GCP resource for the Appliance Cluster. For example: //transferappliance.googleapis.com/projects/my-project/locations/us-west1-a/appliances/my-appliance',
      }),
    ),
  },
  {
    ref: 'ApplianceCluster',
    description: 'ApplianceCluster contains information specific to GDC Edge Appliance Clusters.',
  },
)

export type ApplianceCluster = Static<typeof ApplianceClusterSchema>

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const AuthoritySchema = Type.Object(
  {
    identityProvider: Type.Optional(
      Type.String({
        description:
          'Output only. An identity provider that reflects the `issuer` in the workload identity pool.',
        readOnly: true,
      }),
    ),
    issuer: Type.Optional(
      Type.String({
        description:
          'Optional. A JSON Web Token (JWT) issuer URI. `issuer` must start with `https://` and be a valid URL with length <2000 characters. If set, then Google will allow valid OIDC tokens from this issuer to authenticate within the workload_identity_pool. OIDC discovery will be performed on this URI to validate tokens from the issuer. Clearing `issuer` disables Workload Identity. `issuer` cannot be directly modified; it must be cleared (and Workload Identity disabled) before using a new issuer (and re-enabling Workload Identity).',
      }),
    ),
    oidcJwks: Type.Optional(
      Type.String({
        description:
          'Optional. OIDC verification keys for this Membership in JWKS format (RFC 7517). When this field is set, OIDC discovery will NOT be performed on `issuer`, and instead OIDC tokens will be validated using this field.',
      }),
    ),
    workloadIdentityPool: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the workload identity pool in which `issuer` will be recognized. There is a single Workload Identity Pool per Hub that is shared between all Memberships that belong to that Hub. For a Hub hosted in {PROJECT_ID}, the workload pool format is `{PROJECT_ID}.hub.id.goog`, although this is subject to change in newer versions of this API.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Authority',
    description:
      'Authority encodes how Google will recognize identities from this Membership. See the workload identity documentation for more details: https://cloud.google.com/kubernetes-engine/docs/how-to/workload-identity',
  },
)

export type Authority = Static<typeof AuthoritySchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const TypeMetaSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'APIVersion of the resource (e.g. v1).' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Kind of the resource (e.g. Deployment).' })),
  },
  {
    ref: 'TypeMeta',
    description:
      'TypeMeta is the type information needed for content unmarshalling of Kubernetes resources in the manifest.',
  },
)

export type TypeMeta = Static<typeof TypeMetaSchema>

export const ConnectAgentResourceSchema = Type.Object(
  {
    manifest: Type.Optional(Type.String({ description: 'YAML manifest of the resource.' })),
    type: Type.Optional(TypeMetaSchema),
  },
  {
    ref: 'ConnectAgentResource',
    description:
      'ConnectAgentResource represents a Kubernetes resource manifest for Connect Agent deployment.',
  },
)

export type ConnectAgentResource = Static<typeof ConnectAgentResourceSchema>

export const EdgeClusterSchema = Type.Object(
  {
    resourceLink: Type.Optional(
      Type.String({
        description:
          'Immutable. Self-link of the GCP resource for the Edge Cluster. For example: //edgecontainer.googleapis.com/projects/my-project/locations/us-west1-a/clusters/my-cluster',
      }),
    ),
  },
  {
    ref: 'EdgeCluster',
    description: 'EdgeCluster contains information specific to Google Edge Clusters.',
  },
)

export type EdgeCluster = Static<typeof EdgeClusterSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GenerateConnectManifestResponseSchema = Type.Object(
  {
    manifest: Type.Optional(
      Type.Array(ConnectAgentResourceSchema, {
        description:
          'The ordered list of Kubernetes resources that need to be applied to the cluster for GKE Connect agent installation/upgrade.',
      }),
    ),
  },
  {
    ref: 'GenerateConnectManifestResponse',
    description:
      'GenerateConnectManifestResponse contains manifest information for installing/upgrading a Connect agent.',
  },
)

export type GenerateConnectManifestResponse = Static<typeof GenerateConnectManifestResponseSchema>

export const GenerateExclusivityManifestResponseSchema = Type.Object(
  {
    crManifest: Type.Optional(
      Type.String({
        description:
          'The YAML manifest of the membership CR to apply if a new version of the CR is available. Empty if no update needs to be applied.',
      }),
    ),
    crdManifest: Type.Optional(
      Type.String({
        description:
          'The YAML manifest of the membership CRD to apply if a newer version of the CRD is available. Empty if no update needs to be applied.',
      }),
    ),
  },
  {
    ref: 'GenerateExclusivityManifestResponse',
    description: 'The response of the exclusivity artifacts manifests for the client to apply.',
  },
)

export type GenerateExclusivityManifestResponse = Static<
  typeof GenerateExclusivityManifestResponseSchema
>

export const GkeClusterSchema = Type.Object(
  {
    clusterMissing: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If cluster_missing is set then it denotes that the GKE cluster no longer exists in the GKE Control Plane.',
        readOnly: true,
      }),
    ),
    resourceLink: Type.Optional(
      Type.String({
        description:
          'Immutable. Self-link of the GCP resource for the GKE cluster. For example: //container.googleapis.com/projects/my-project/locations/us-west1-a/clusters/my-cluster Zonal clusters are also supported.',
      }),
    ),
  },
  { ref: 'GkeCluster', description: 'GkeCluster contains information specific to GKE clusters.' },
)

export type GkeCluster = Static<typeof GkeClusterSchema>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const KubernetesMetadataSchema = Type.Object(
  {
    kubernetesApiServerVersion: Type.Optional(
      Type.String({
        description: "Output only. Kubernetes API server version string as reported by '/version'.",
        readOnly: true,
      }),
    ),
    memoryMb: Type.Optional(
      Type.Integer({
        description:
          'Output only. The total memory capacity as reported by the sum of all Kubernetes nodes resources, defined in MB.',
        readOnly: true,
      }),
    ),
    nodeCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Node count as reported by Kubernetes nodes resources.',
        readOnly: true,
      }),
    ),
    nodeProviderId: Type.Optional(
      Type.String({
        description:
          'Output only. Node providerID as reported by the first node in the list of nodes on the Kubernetes endpoint. On Kubernetes platforms that support zero-node clusters (like GKE-on-GCP), the node_count will be zero and the node_provider_id will be empty.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which these details were last updated. This update_time is different from the Membership-level update_time since EndpointDetails are updated internally for API consumers.',
        readOnly: true,
      }),
    ),
    vcpuCount: Type.Optional(
      Type.Integer({
        description: 'Output only. vCPU count as reported by Kubernetes nodes resources.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'KubernetesMetadata',
    description:
      'KubernetesMetadata provides informational metadata for Memberships representing Kubernetes clusters.',
  },
)

export type KubernetesMetadata = Static<typeof KubernetesMetadataSchema>

export const ResourceManifestSchema = Type.Object(
  {
    clusterScoped: Type.Optional(
      Type.Boolean({
        description:
          'Whether the resource provided in the manifest is `cluster_scoped`. If unset, the manifest is assumed to be namespace scoped. This field is used for REST mapping when applying the resource in a cluster.',
      }),
    ),
    manifest: Type.Optional(Type.String({ description: 'YAML manifest of the resource.' })),
  },
  {
    ref: 'ResourceManifest',
    description:
      'ResourceManifest represents a single Kubernetes resource to be applied to the cluster.',
  },
)

export type ResourceManifest = Static<typeof ResourceManifestSchema>

export const ResourceOptionsSchema = Type.Object(
  {
    connectVersion: Type.Optional(
      Type.String({
        description:
          'Optional. The Connect agent version to use for connect_resources. Defaults to the latest GKE Connect version. The version must be a currently supported version, obsolete versions will be rejected.',
      }),
    ),
    k8sVersion: Type.Optional(
      Type.String({
        description:
          'Optional. Major version of the Kubernetes cluster. This is only used to determine which version to use for the CustomResourceDefinition resources, `apiextensions/v1beta1` or`apiextensions/v1`.',
      }),
    ),
    v1beta1Crd: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Use `apiextensions/v1beta1` instead of `apiextensions/v1` for CustomResourceDefinition resources. This option should be set for clusters with Kubernetes apiserver versions <1.16.',
      }),
    ),
  },
  {
    ref: 'ResourceOptions',
    description: 'ResourceOptions represent options for Kubernetes resource generation.',
  },
)

export type ResourceOptions = Static<typeof ResourceOptionsSchema>

export const KubernetesResourceSchema = Type.Object(
  {
    connectResources: Type.Optional(
      Type.Array(ResourceManifestSchema, {
        description:
          'Output only. The Kubernetes resources for installing the GKE Connect agent This field is only populated in the Membership returned from a successful long-running operation from CreateMembership or UpdateMembership. It is not populated during normal GetMembership or ListMemberships requests. To get the resource manifest after the initial registration, the caller should make a UpdateMembership call with an empty field mask.',
        readOnly: true,
      }),
    ),
    membershipCrManifest: Type.Optional(
      Type.String({
        description:
          'Input only. The YAML representation of the Membership CR. This field is ignored for GKE clusters where Hub can read the CR directly. Callers should provide the CR that is currently present in the cluster during CreateMembership or UpdateMembership, or leave this field empty if none exists. The CR manifest is used to validate the cluster has not been registered with another Membership.',
      }),
    ),
    membershipResources: Type.Optional(
      Type.Array(ResourceManifestSchema, {
        description:
          'Output only. Additional Kubernetes resources that need to be applied to the cluster after Membership creation, and after every update. This field is only populated in the Membership returned from a successful long-running operation from CreateMembership or UpdateMembership. It is not populated during normal GetMembership or ListMemberships requests. To get the resource manifest after the initial registration, the caller should make a UpdateMembership call with an empty field mask.',
        readOnly: true,
      }),
    ),
    resourceOptions: Type.Optional(ResourceOptionsSchema),
  },
  {
    ref: 'KubernetesResource',
    description:
      'KubernetesResource contains the YAML manifests and configuration for Membership Kubernetes resources in the cluster. After CreateMembership or UpdateMembership, these resources should be re-applied in the cluster.',
  },
)

export type KubernetesResource = Static<typeof KubernetesResourceSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const MultiCloudClusterSchema = Type.Object(
  {
    clusterMissing: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If cluster_missing is set then it denotes that API(gkemulticloud.googleapis.com) resource for this GKE Multi-Cloud cluster no longer exists.',
        readOnly: true,
      }),
    ),
    resourceLink: Type.Optional(
      Type.String({
        description:
          'Immutable. Self-link of the GCP resource for the GKE Multi-Cloud cluster. For example: //gkemulticloud.googleapis.com/projects/my-project/locations/us-west1-a/awsClusters/my-cluster //gkemulticloud.googleapis.com/projects/my-project/locations/us-west1-a/azureClusters/my-cluster //gkemulticloud.googleapis.com/projects/my-project/locations/us-west1-a/attachedClusters/my-cluster',
      }),
    ),
  },
  {
    ref: 'MultiCloudCluster',
    description: 'MultiCloudCluster contains information specific to GKE Multi-Cloud clusters.',
  },
)

export type MultiCloudCluster = Static<typeof MultiCloudClusterSchema>

export const OnPremClusterSchema = Type.Object(
  {
    adminCluster: Type.Optional(
      Type.Boolean({ description: 'Immutable. Whether the cluster is an admin cluster.' }),
    ),
    clusterMissing: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If cluster_missing is set then it denotes that API(gkeonprem.googleapis.com) resource for this GKE On-Prem cluster no longer exists.',
        readOnly: true,
      }),
    ),
    clusterType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLUSTERTYPE_UNSPECIFIED'),
          Type.Literal('BOOTSTRAP'),
          Type.Literal('HYBRID'),
          Type.Literal('STANDALONE'),
          Type.Literal('USER'),
        ],
        { description: "Immutable. The on prem cluster's type." },
      ),
    ),
    resourceLink: Type.Optional(
      Type.String({
        description:
          'Immutable. Self-link of the GCP resource for the GKE On-Prem cluster. For example: //gkeonprem.googleapis.com/projects/my-project/locations/us-west1-a/vmwareClusters/my-cluster //gkeonprem.googleapis.com/projects/my-project/locations/us-west1-a/bareMetalClusters/my-cluster',
      }),
    ),
  },
  {
    ref: 'OnPremCluster',
    description: 'OnPremCluster contains information specific to GKE On-Prem clusters.',
  },
)

export type OnPremCluster = Static<typeof OnPremClusterSchema>

export const MembershipEndpointSchema = Type.Object(
  {
    applianceCluster: Type.Optional(ApplianceClusterSchema),
    edgeCluster: Type.Optional(EdgeClusterSchema),
    gkeCluster: Type.Optional(GkeClusterSchema),
    kubernetesMetadata: Type.Optional(KubernetesMetadataSchema),
    kubernetesResource: Type.Optional(KubernetesResourceSchema),
    multiCloudCluster: Type.Optional(MultiCloudClusterSchema),
    onPremCluster: Type.Optional(OnPremClusterSchema),
  },
  {
    ref: 'MembershipEndpoint',
    description:
      'MembershipEndpoint contains information needed to contact a Kubernetes API, endpoint and any additional Kubernetes metadata.',
  },
)

export type MembershipEndpoint = Static<typeof MembershipEndpointSchema>

export const MonitoringConfigSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.String({
        description:
          'Immutable. Cluster name used to report metrics. For Anthos on VMWare/Baremetal, it would be in format `memberClusters/cluster_name`; And for Anthos on MultiCloud, it would be in format `{azureClusters, awsClusters}/cluster_name`.',
      }),
    ),
    clusterHash: Type.Optional(
      Type.String({
        description:
          'Immutable. Cluster hash, this is a unique string generated by google code, which does not contain any PII, which we can use to reference the cluster. This is expected to be created by the monitoring stack and persisted into the Cluster object as well as to GKE-Hub.',
      }),
    ),
    kubernetesMetricsPrefix: Type.Optional(
      Type.String({
        description:
          'Kubernetes system metrics, if available, are written to this prefix. This defaults to kubernetes.io for GKE, and kubernetes.io/anthos for Anthos eventually. Noted: Anthos MultiCloud will have kubernetes.io prefix today but will migration to be under kubernetes.io/anthos',
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Immutable. Location used to report Metrics' }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Immutable. Project used to report Metrics' }),
    ),
  },
  {
    ref: 'MonitoringConfig',
    description:
      'This field informs Fleet-based applications/services/UIs with the necessary information for where each underlying Cluster reports its metrics.',
  },
)

export type MonitoringConfig = Static<typeof MonitoringConfigSchema>

export const MembershipStateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
          Type.Literal('SERVICE_UPDATING'),
        ],
        {
          description: 'Output only. The current state of the Membership resource.',
          readOnly: true,
        },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'This field is never set by the Hub Service.' }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'This field is never set by the Hub Service.' }),
    ),
  },
  { ref: 'MembershipState', description: 'State of the Membership resource.' },
)

export type MembershipState = Static<typeof MembershipStateSchema>

export const MembershipSchema = Type.Object(
  {
    authority: Type.Optional(AuthoritySchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. When the Membership was created.', readOnly: true }),
    ),
    deleteTime: Type.Optional(
      Type.String({ description: 'Output only. When the Membership was deleted.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of this membership, limited to 63 characters. Must match the regex: `a-zA-Z0-9*`',
      }),
    ),
    endpoint: Type.Optional(MembershipEndpointSchema),
    externalId: Type.Optional(
      Type.String({
        description:
          'Optional. An externally-generated and managed ID for this Membership. This ID may be modified after creation, but this is not recommended. For GKE clusters, external_id is managed by the Hub API and updates will be ignored. The ID must match the regex: `a-zA-Z0-9*` If this Membership represents a Kubernetes cluster, this value should be set to the UID of the `kube-system` namespace object.',
      }),
    ),
    infrastructureType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INFRASTRUCTURE_TYPE_UNSPECIFIED'),
          Type.Literal('ON_PREM'),
          Type.Literal('MULTI_CLOUD'),
        ],
        { description: 'Optional. The infrastructure type this Membership is running on.' },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. GCP labels for this membership.',
      }),
    ),
    lastConnectionTime: Type.Optional(
      Type.String({
        description:
          'Output only. For clusters using Connect, the timestamp of the most recent connection established with Google Cloud. This time is updated every several minutes, not continuously. For clusters that do not use GKE Connect, or that have never connected successfully, this field will be unset.',
        readOnly: true,
      }),
    ),
    monitoringConfig: Type.Optional(MonitoringConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The full, unique name of this Membership resource in the format `projects/*/locations/*/memberships/{membership_id}`, set during creation. `membership_id` must be a valid RFC 1123 compliant DNS label: 1. At most 63 characters in length 2. It must consist of lower case alphanumeric characters or `-` 3. It must start and end with an alphanumeric character Which can be expressed as the regex: `[a-z0-9]([-a-z0-9]*[a-z0-9])?`, with a maximum length of 63 characters.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(MembershipStateSchema),
    uniqueId: Type.Optional(
      Type.String({
        description:
          'Output only. Google-generated UUID for this resource. This is unique across all Membership resources. If a Membership resource is deleted and another resource with the same name is created, it gets a different unique_id.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. When the Membership was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Membership', description: 'Membership contains information about a member cluster.' },
)

export type Membership = Static<typeof MembershipSchema>

export const ListMembershipsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to request the next page of resources from the `ListMemberships` method. The value of an empty string means that there are no more resources to return.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(MembershipSchema, { description: 'The list of matching Memberships.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of locations that could not be reached while fetching this list.',
      }),
    ),
  },
  {
    ref: 'ListMembershipsResponse',
    description: 'Response message for the `GkeHubMembershipService.ListMemberships` method.',
  },
)

export type ListMembershipsResponse = Static<typeof ListMembershipsResponseSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const ValidateExclusivityResponseSchema = Type.Object(
  { status: Type.Optional(GoogleRpcStatusSchema) },
  {
    ref: 'ValidateExclusivityResponse',
    description: 'The response of exclusivity artifacts validation result status.',
  },
)

export type ValidateExclusivityResponse = Static<typeof ValidateExclusivityResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
