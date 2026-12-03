import { t } from 'elysia'

export const AbandonReleaseRequestSchema = t.Object(
  {},
  { description: 'The request object used by `AbandonRelease`.' },
)

export const AbandonReleaseResponseSchema = t.Object(
  {},
  { description: 'The response object for `AbandonRelease`.' },
)

export const AdvanceChildRolloutJobSchema = t.Object(
  {},
  { description: 'An advanceChildRollout Job.' },
)

export const AdvanceChildRolloutJobRunSchema = t.Object(
  {
    rollout: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      }),
    ),
    rolloutPhaseId: t.ReadonlyOptional(
      t.String({ description: "Output only. the ID of the ChildRollout's Phase.", readOnly: true }),
    ),
  },
  {
    description:
      'AdvanceChildRolloutJobRun contains information specific to a advanceChildRollout `JobRun`.',
  },
)

export const AdvanceRolloutRequestSchema = t.Object(
  {
    phaseId: t.Optional(
      t.String({ description: 'Required. The phase ID to advance the `Rollout` to.' }),
    ),
  },
  { description: 'The request object used by `AdvanceRollout`.' },
)

export const AdvanceRolloutResponseSchema = t.Object(
  {},
  { description: 'The response object from `AdvanceRollout`.' },
)

export const AnthosClusterSchema = t.Object(
  {
    membership: t.Optional(
      t.String({
        description:
          'Membership of the GKE Hub-registered cluster to which to apply the Skaffold configuration. Format is `projects/{project}/locations/{location}/memberships/{membership_name}`.',
      }),
    ),
  },
  { description: 'Information specifying an Anthos Cluster.' },
)

export const ApproveRolloutRequestSchema = t.Object(
  { approved: t.Optional(t.Boolean({ description: 'Required. True = approve; false = reject' })) },
  { description: 'The request object used by `ApproveRollout`.' },
)

export const ApproveRolloutResponseSchema = t.Object(
  {},
  { description: 'The response object from `ApproveRollout`.' },
)

export const AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const BuildArtifactSchema = t.Object(
  {
    image: t.Optional(t.String({ description: 'Image name in Skaffold configuration.' })),
    tag: t.Optional(
      t.String({
        description:
          'Image tag to use. This will generally be the full path to an image, such as "gcr.io/my-project/busybox:1.2.3" or "gcr.io/my-project/busybox@sha256:abc123".',
      }),
    ),
  },
  { description: 'Description of an a image to use during Skaffold rendering.' },
)

export const CanaryDeploymentSchema = t.Object(
  {
    percentages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Required. The percentage based deployments that will occur as a part of a `Rollout`. List is expected in ascending order and each integer n is 0 <= n < 100.',
      }),
    ),
    verify: t.Optional(
      t.Boolean({ description: 'Whether to run verify tests after each percentage deployment.' }),
    ),
  },
  { description: 'CanaryDeployment represents the canary deployment configuration' },
)

export const PhaseConfigSchema = t.Object(
  {
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. Percentage deployment for the phase.',
      }),
    ),
    phaseId: t.Optional(
      t.String({
        description:
          'Required. The ID to assign to the `Rollout` phase. This value must consist of lower-case letters, numbers, and hyphens, start with a letter and end with a letter or a number, and have a max length of 63 characters. In other words, it must match the following regex: `^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$`.',
      }),
    ),
    profiles: t.Optional(
      t.Array(t.String(), {
        description:
          'Skaffold profiles to use when rendering the manifest for this phase. These are in addition to the profiles list specified in the `DeliveryPipeline` stage.',
      }),
    ),
    verify: t.Optional(
      t.Boolean({ description: 'Whether to run verify tests after the deployment.' }),
    ),
  },
  {
    description:
      'PhaseConfig represents the configuration for a phase in the custom canary deployment.',
  },
)

export const CustomCanaryDeploymentSchema = t.Object(
  {
    phaseConfigs: t.Optional(
      t.Array(PhaseConfigSchema, {
        description:
          'Required. Configuration for each phase in the canary deployment in the order executed.',
      }),
    ),
  },
  { description: 'CustomCanaryDeployment represents the custom canary deployment configuration.' },
)

export const CloudRunConfigSchema = t.Object(
  {
    automaticTrafficControl: t.Optional(
      t.Boolean({
        description:
          "Whether Cloud Deploy should update the traffic stanza in a Cloud Run Service on the user's behalf to facilitate traffic splitting. This is required to be true for CanaryDeployments, but optional for CustomCanaryDeployments.",
      }),
    ),
  },
  { description: 'CloudRunConfig contains the Cloud Run runtime configuration.' },
)

export const GatewayServiceMeshSchema = t.Object(
  {
    deployment: t.Optional(
      t.String({
        description:
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified HTTPRoute and Service.',
      }),
    ),
    httpRoute: t.Optional(
      t.String({ description: 'Required. Name of the Gateway API HTTPRoute.' }),
    ),
    service: t.Optional(t.String({ description: 'Required. Name of the Kubernetes Service.' })),
  },
  { description: 'Information about the Kubernetes Gateway API service mesh configuration.' },
)

export const ServiceNetworkingSchema = t.Object(
  {
    deployment: t.Optional(
      t.String({
        description:
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified Service.',
      }),
    ),
    service: t.Optional(t.String({ description: 'Required. Name of the Kubernetes Service.' })),
  },
  { description: 'Information about the Kubernetes Service networking configuration.' },
)

export const KubernetesConfigSchema = t.Object(
  {
    gatewayServiceMesh: t.Optional(GatewayServiceMeshSchema),
    serviceNetworking: t.Optional(ServiceNetworkingSchema),
  },
  { description: 'KubernetesConfig contains the Kubernetes runtime configuration.' },
)

export const RuntimeConfigSchema = t.Object(
  { cloudRun: t.Optional(CloudRunConfigSchema), kubernetes: t.Optional(KubernetesConfigSchema) },
  {
    description:
      'RuntimeConfig contains the runtime specific configurations for a deployment strategy.',
  },
)

export const CanarySchema = t.Object(
  {
    canaryDeployment: t.Optional(CanaryDeploymentSchema),
    customCanaryDeployment: t.Optional(CustomCanaryDeploymentSchema),
    runtimeConfig: t.Optional(RuntimeConfigSchema),
  },
  { description: 'Canary represents the canary deployment strategy.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const CancelRolloutRequestSchema = t.Object(
  {},
  { description: 'The request object used by `CancelRollout`.' },
)

export const CancelRolloutResponseSchema = t.Object(
  {},
  { description: 'The response object from `CancelRollout`.' },
)

export const CreateChildRolloutJobSchema = t.Object(
  {},
  { description: 'A createChildRollout Job.' },
)

export const DeployJobSchema = t.Object({}, { description: 'A deploy Job.' })

export const VerifyJobSchema = t.Object({}, { description: 'A verify Job.' })

export const JobSchema = t.Object(
  {
    advanceChildRolloutJob: t.ReadonlyOptional(AdvanceChildRolloutJobSchema),
    createChildRolloutJob: t.ReadonlyOptional(CreateChildRolloutJobSchema),
    deployJob: t.ReadonlyOptional(DeployJobSchema),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the Job.', readOnly: true }),
    ),
    jobRun: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the `JobRun` responsible for the most recent invocation of this Job.',
        readOnly: true,
      }),
    ),
    skipMessage: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Additional information on why the Job was skipped, if available.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'DISABLED',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'ABORTED',
          'SKIPPED',
          'IGNORED',
        ],
        {
          description: 'Output only. The current state of the Job.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    verifyJob: t.ReadonlyOptional(VerifyJobSchema),
  },
  { description: 'Job represents an operation for a `Rollout`.' },
)

export const ChildRolloutJobsSchema = t.Object(
  {
    advanceRolloutJobs: t.ReadonlyOptional(
      t.Array(JobSchema, {
        description: 'Output only. List of AdvanceChildRolloutJobs',
        readOnly: true,
      }),
    ),
    createRolloutJobs: t.ReadonlyOptional(
      t.Array(JobSchema, {
        description: 'Output only. List of CreateChildRolloutJobs',
        readOnly: true,
      }),
    ),
  },
  { description: 'ChildRollouts job composition' },
)

export const CloudRunLocationSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'Required. The location for the Cloud Run Service. Format must be `projects/{project}/locations/{location}`.',
      }),
    ),
  },
  { description: 'Information specifying where to deploy a Cloud Run Service.' },
)

export const CloudRunMetadataSchema = t.Object(
  {
    revision: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The Cloud Run Revision id associated with a `Rollout`.',
        readOnly: true,
      }),
    ),
    service: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the Cloud Run Service that is associated with a `Rollout`. Format is projects/{project}/locations/{location}/services/{service}.',
        readOnly: true,
      }),
    ),
    serviceUrls: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The Cloud Run Service urls that are associated with a `Rollout`.',
        readOnly: true,
      }),
    ),
  },
  { description: 'CloudRunMetadata contains information from a Cloud Run deployment.' },
)

export const CloudRunRenderMetadataSchema = t.Object(
  {
    service: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the Cloud Run Service in the rendered manifest. Format is projects/{project}/locations/{location}/services/{service}.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'CloudRunRenderMetadata contains Cloud Run information associated with a `Release` render.',
  },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const SkaffoldVersionSchema = t.Object(
  {
    maintenanceModeTime: t.Optional(
      t.String({
        description: 'The time at which this version of skaffold will enter maintenance mode.',
      }),
    ),
    supportEndDate: t.Optional(DateSchema),
    supportExpirationTime: t.Optional(
      t.String({
        description: 'The time at which this version of skaffold will no longer be supported.',
      }),
    ),
    version: t.Optional(
      t.String({ description: 'Release version number. For example, "1.20.3".' }),
    ),
  },
  { description: 'Details of a supported Skaffold version.' },
)

export const ConfigSchema = t.Object(
  {
    defaultSkaffoldVersion: t.Optional(
      t.String({
        description:
          'Default Skaffold version that is assigned when a Release is created without specifying a Skaffold version.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the configuration.' })),
    supportedVersions: t.Optional(
      t.Array(SkaffoldVersionSchema, { description: 'All supported versions of Skaffold.' }),
    ),
  },
  { description: 'Service-wide configuration.' },
)

export const CreateChildRolloutJobRunSchema = t.Object(
  {
    rollout: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      }),
    ),
    rolloutPhaseId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID of the childRollout Phase initiated by this JobRun.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'CreateChildRolloutJobRun contains information specific to a createChildRollout `JobRun`.',
  },
)

export const DefaultPoolSchema = t.Object(
  {
    artifactStorage: t.Optional(
      t.String({
        description:
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
      }),
    ),
  },
  { description: 'Execution using the default Cloud Build pool.' },
)

export const PipelineReadyConditionSchema = t.Object(
  {
    status: t.Optional(
      t.Boolean({
        description:
          'True if the Pipeline is in a valid state. Otherwise at least one condition in `PipelineCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Pipeline.',
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last time the condition was updated.' })),
  },
  { description: 'PipelineReadyCondition contains information around the status of the Pipeline.' },
)

export const TargetsPresentConditionSchema = t.Object(
  {
    missingTargets: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of Target names that do not exist. For example, projects/{project_id}/locations/{location_name}/targets/{target_name}.',
      }),
    ),
    status: t.Optional(t.Boolean({ description: "True if there aren't any missing Targets." })),
    updateTime: t.Optional(t.String({ description: 'Last time the condition was updated.' })),
  },
  {
    description:
      'TargetsPresentCondition contains information on any Targets defined in the Delivery Pipeline that do not actually exist.',
  },
)

export const TargetsTypeConditionSchema = t.Object(
  {
    errorDetails: t.Optional(t.String({ description: 'Human readable error message.' })),
    status: t.Optional(
      t.Boolean({
        description:
          'True if the targets are all a comparable type. For example this is true if all targets are GKE clusters. This is false if some targets are Cloud Run targets and others are GKE clusters.',
      }),
    ),
  },
  {
    description:
      'TargetsTypeCondition contains information on whether the Targets defined in the Delivery Pipeline are of the same type.',
  },
)

export const PipelineConditionSchema = t.Object(
  {
    pipelineReadyCondition: t.Optional(PipelineReadyConditionSchema),
    targetsPresentCondition: t.Optional(TargetsPresentConditionSchema),
    targetsTypeCondition: t.Optional(TargetsTypeConditionSchema),
  },
  { description: 'PipelineCondition contains all conditions relevant to a Delivery Pipeline.' },
)

export const StandardSchema = t.Object(
  { verify: t.Optional(t.Boolean({ description: 'Whether to verify a deployment.' })) },
  { description: 'Standard represents the standard deployment strategy.' },
)

export const StrategySchema = t.Object(
  { canary: t.Optional(CanarySchema), standard: t.Optional(StandardSchema) },
  { description: 'Strategy contains deployment strategy information.' },
)

export const StageSchema = t.Object(
  {
    profiles: t.Optional(
      t.Array(t.String(), {
        description:
          "Skaffold profiles to use when rendering the manifest for this stage's `Target`.",
      }),
    ),
    strategy: t.Optional(StrategySchema),
    targetId: t.Optional(
      t.String({
        description:
          'The target_id to which this stage points. This field refers exclusively to the last segment of a target name. For example, this field would just be `my-target` (rather than `projects/project/locations/location/targets/my-target`). The location of the `Target` is inferred to be the same as the location of the `DeliveryPipeline` that contains this `Stage`.',
      }),
    ),
  },
  { description: 'Stage specifies a location to which to deploy.' },
)

export const SerialPipelineSchema = t.Object(
  {
    stages: t.Optional(
      t.Array(StageSchema, {
        description:
          'Each stage specifies configuration for a `Target`. The ordering of this list defines the promotion flow.',
      }),
    ),
  },
  { description: 'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.' },
)

export const DeliveryPipelineSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
      }),
    ),
    condition: t.ReadonlyOptional(PipelineConditionSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the pipeline was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'Description of the `DeliveryPipeline`. Max length is 255 characters.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
      }),
    ),
    serialPipeline: t.Optional(SerialPipelineSchema),
    suspended: t.Optional(
      t.Boolean({
        description:
          'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Unique identifier of the `DeliveryPipeline`.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Most recent time at which the pipeline was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A `DeliveryPipeline` resource in the Google Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress.',
  },
)

export const DeliveryPipelineNotificationEventSchema = t.Object(
  {
    deliveryPipeline: t.Optional(t.String({ description: 'The name of the `Delivery Pipeline`.' })),
    message: t.Optional(
      t.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'],
        {
          description: 'Type of this notification, e.g. for a Pub/Sub failure.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Payload proto for "clouddeploy.googleapis.com/deliverypipeline_notification" Platform Log event that describes the failure to send delivery pipeline status change Pub/Sub notification.',
  },
)

export const DeployJobRunMetadataSchema = t.Object(
  { cloudRun: t.ReadonlyOptional(CloudRunMetadataSchema) },
  {
    description:
      'DeployJobRunMetadata surfaces information associated with a `DeployJobRun` to the user.',
  },
)

export const DeployJobRunSchema = t.Object(
  {
    build: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy. Format is projects/{project}/locations/{location}/builds/{build}.',
        readOnly: true,
      }),
    ),
    failureCause: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'DEADLINE_EXCEEDED',
          'MISSING_RESOURCES_FOR_CANARY',
          'CLOUD_BUILD_REQUEST_FAILED',
        ],
        {
          description:
            'Output only. The reason the deploy failed. This will always be unspecified while the deploy is in progress or if it succeeded.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    failureMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Additional information about the deploy failure, if available.',
        readOnly: true,
      }),
    ),
    metadata: t.ReadonlyOptional(DeployJobRunMetadataSchema),
  },
  { description: 'DeployJobRun contains information specific to a deploy `JobRun`.' },
)

export const DeploymentJobsSchema = t.Object(
  { deployJob: t.ReadonlyOptional(JobSchema), verifyJob: t.ReadonlyOptional(JobSchema) },
  { description: 'Deployment job composition.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const PrivatePoolSchema = t.Object(
  {
    artifactStorage: t.Optional(
      t.String({
        description:
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
      }),
    ),
    workerPool: t.Optional(
      t.String({
        description:
          'Required. Resource name of the Cloud Build worker pool to use. The format is `projects/{project}/locations/{location}/workerPools/{pool}`.',
      }),
    ),
  },
  { description: 'Execution using a private Cloud Build pool.' },
)

export const ExecutionConfigSchema = t.Object(
  {
    artifactStorage: t.Optional(
      t.String({
        description:
          'Optional. Cloud Storage location in which to store execution outputs. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      }),
    ),
    defaultPool: t.Optional(DefaultPoolSchema),
    executionTimeout: t.Optional(
      t.String({
        description:
          'Optional. Execution timeout for a Cloud Build Execution. This must be between 10m and 24h in seconds format. If unspecified, a default timeout of 1h is used.',
      }),
    ),
    privatePool: t.Optional(PrivatePoolSchema),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) is used.',
      }),
    ),
    usages: t.Optional(
      t.Array(
        t.UnionEnum(['EXECUTION_ENVIRONMENT_USAGE_UNSPECIFIED', 'RENDER', 'DEPLOY', 'VERIFY'], {
          default: undefined,
        }),
        { description: 'Required. Usages when this configuration should be applied.' },
      ),
    ),
    workerPool: t.Optional(
      t.String({
        description:
          'Optional. The resource name of the `WorkerPool`, with the format `projects/{project}/locations/{location}/workerPools/{worker_pool}`. If this optional field is unspecified, the default Cloud Build pool will be used.',
      }),
    ),
  },
  { description: 'Configuration of the environment to use when calling Skaffold.' },
)

export const GkeClusterSchema = t.Object(
  {
    cluster: t.Optional(
      t.String({
        description:
          'Information specifying a GKE Cluster. Format is `projects/{project_id}/locations/{location_id}/clusters/{cluster_id}.',
      }),
    ),
    internalIp: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, `cluster` is accessed using the private IP address of the control plane endpoint. Otherwise, the default IP address of the control plane endpoint is used. The default IP address is the private IP address for clusters with private control-plane endpoints and the public IP address otherwise. Only specify this option when `cluster` is a [private GKE cluster](https://cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept).',
      }),
    ),
  },
  { description: 'Information specifying a GKE Cluster.' },
)

export const IgnoreJobRequestSchema = t.Object(
  {
    jobId: t.Optional(t.String({ description: 'Required. The job ID for the Job to ignore.' })),
    phaseId: t.Optional(
      t.String({ description: 'Required. The phase ID the Job to ignore belongs to.' }),
    ),
  },
  { description: 'The request object used by `IgnoreJob`.' },
)

export const IgnoreJobResponseSchema = t.Object(
  {},
  { description: 'The response object from `IgnoreJob`.' },
)

export const VerifyJobRunSchema = t.Object(
  {
    artifactUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. URI of a directory containing the verify artifacts. This contains the Skaffold event log.',
        readOnly: true,
      }),
    ),
    build: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to verify. Format is projects/{project}/locations/{location}/builds/{build}.',
        readOnly: true,
      }),
    ),
    eventLogPath: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. File path of the Skaffold event log relative to the artifact URI.',
        readOnly: true,
      }),
    ),
    failureCause: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'DEADLINE_EXCEEDED',
          'VERIFICATION_CONFIG_NOT_FOUND',
          'CLOUD_BUILD_REQUEST_FAILED',
        ],
        {
          description:
            'Output only. The reason the verify failed. This will always be unspecified while the verify is in progress or if it succeeded.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    failureMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Additional information about the verify failure, if available.',
        readOnly: true,
      }),
    ),
  },
  { description: 'VerifyJobRun contains information specific to a verify `JobRun`.' },
)

export const JobRunSchema = t.Object(
  {
    advanceChildRolloutJobRun: t.ReadonlyOptional(AdvanceChildRolloutJobRunSchema),
    createChildRolloutJobRun: t.ReadonlyOptional(CreateChildRolloutJobRunSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `JobRun` was created.',
        readOnly: true,
      }),
    ),
    deployJobRun: t.ReadonlyOptional(DeployJobRunSchema),
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time at which the `JobRun` ended.', readOnly: true }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        readOnly: true,
      }),
    ),
    jobId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. ID of the `Rollout` job this `JobRun` corresponds to.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. Name of the `JobRun`. Format is projects/{project}/locations/{location}/ deliveryPipelines/{deliveryPipeline}/releases/{releases}/rollouts/ {rollouts}/jobRuns/{uuid}.',
      }),
    ),
    phaseId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. ID of the `Rollout` phase this `JobRun` belongs in.',
        readOnly: true,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `JobRun` was started.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'TERMINATING', 'TERMINATED'],
        {
          description: 'Output only. The current state of the `JobRun`.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    uid: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique identifier of the `JobRun`.', readOnly: true }),
    ),
    verifyJobRun: t.ReadonlyOptional(VerifyJobRunSchema),
  },
  {
    description:
      'A `JobRun` resource in the Google Cloud Deploy API. A `JobRun` contains information of a single `Rollout` job evaluation.',
  },
)

export const JobRunNotificationEventSchema = t.Object(
  {
    jobRun: t.Optional(t.String({ description: 'The name of the `JobRun`.' })),
    message: t.Optional(
      t.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    pipelineUid: t.Optional(
      t.String({ description: 'Unique identifier of the `DeliveryPipeline`.' }),
    ),
    releaseUid: t.Optional(t.String({ description: 'Unique identifier of the `Release`.' })),
    rolloutUid: t.Optional(t.String({ description: 'Unique identifier of the `Rollout`.' })),
    targetId: t.Optional(t.String({ description: 'ID of the `Target`.' })),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'],
        {
          description: 'Type of this notification, e.g. for a Pub/Sub failure.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Payload proto for "clouddeploy.googleapis.com/jobrun_notification" Platform Log event that describes the failure to send JobRun resource update Pub/Sub notification.',
  },
)

export const ListDeliveryPipelinesResponseSchema = t.Object(
  {
    deliveryPipelines: t.Optional(
      t.Array(DeliveryPipelineSchema, { description: 'The `DeliveryPipeline` objects.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'The response object from `ListDeliveryPipelines`.' },
)

export const ListJobRunsResponseSchema = t.Object(
  {
    jobRuns: t.Optional(t.Array(JobRunSchema, { description: 'The `JobRun` objects.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached' }),
    ),
  },
  { description: 'ListJobRunsResponse is the response object returned by `ListJobRuns`.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const ReleaseReadyConditionSchema = t.Object(
  {
    status: t.Optional(
      t.Boolean({
        description:
          'True if the Release is in a valid state. Otherwise at least one condition in `ReleaseCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Release.',
      }),
    ),
  },
  {
    description:
      'ReleaseReadyCondition contains information around the status of the Release. If a release is not ready, you cannot create a rollout with the release.',
  },
)

export const SkaffoldSupportedConditionSchema = t.Object(
  {
    maintenanceModeTime: t.Optional(
      t.String({
        description:
          "The time at which this release's version of skaffold will enter maintenance mode.",
      }),
    ),
    skaffoldSupportState: t.Optional(
      t.UnionEnum(
        [
          'SKAFFOLD_SUPPORT_STATE_UNSPECIFIED',
          'SKAFFOLD_SUPPORT_STATE_SUPPORTED',
          'SKAFFOLD_SUPPORT_STATE_MAINTENANCE_MODE',
          'SKAFFOLD_SUPPORT_STATE_UNSUPPORTED',
        ],
        {
          description: "The skaffold support state for this release's version of skaffold.",
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.Boolean({
        description: 'True if the version of skaffold used by this release is supported.',
      }),
    ),
    supportExpirationTime: t.Optional(
      t.String({
        description:
          "The time at which this release's version of skaffold will no longer be supported.",
      }),
    ),
  },
  {
    description:
      "SkaffoldSupportedCondition contains information about when support for the release's version of skaffold ends.",
  },
)

export const ReleaseConditionSchema = t.Object(
  {
    releaseReadyCondition: t.Optional(ReleaseReadyConditionSchema),
    skaffoldSupportedCondition: t.Optional(SkaffoldSupportedConditionSchema),
  },
  { description: 'ReleaseCondition contains all conditions relevant to a Release.' },
)

export const PhaseArtifactSchema = t.Object(
  {
    manifestPath: t.ReadonlyOptional(
      t.String({
        description: 'Output only. File path of the rendered manifest relative to the URI.',
        readOnly: true,
      }),
    ),
    skaffoldConfigPath: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Contains the paths to the artifacts, relative to the URI, for a phase.' },
)

export const TargetArtifactSchema = t.Object(
  {
    artifactUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. URI of a directory containing the artifacts. This contains deployment configuration used by Skaffold during a rollout, and all paths are relative to this location.',
        readOnly: true,
      }),
    ),
    manifestPath: t.ReadonlyOptional(
      t.String({
        description: 'Output only. File path of the rendered manifest relative to the URI.',
        readOnly: true,
      }),
    ),
    phaseArtifacts: t.ReadonlyOptional(
      t.Record(t.String(), PhaseArtifactSchema, {
        description: 'Output only. Map from the phase ID to the phase artifacts for the `Target`.',
        readOnly: true,
      }),
    ),
    skaffoldConfigPath: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The artifacts produced by a target render operation.' },
)

export const RenderMetadataSchema = t.Object(
  { cloudRun: t.ReadonlyOptional(CloudRunRenderMetadataSchema) },
  { description: 'RenderMetadata includes information associated with a `Release` render.' },
)

export const TargetRenderSchema = t.Object(
  {
    failureCause: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'CLOUD_BUILD_REQUEST_FAILED',
        ],
        {
          description:
            'Output only. Reason this render failed. This will always be unspecified while the render in progress.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    failureMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Additional information about the render failure, if available.',
        readOnly: true,
      }),
    ),
    metadata: t.ReadonlyOptional(RenderMetadataSchema),
    renderingBuild: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to render the manifest for this target. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        readOnly: true,
      }),
    ),
    renderingState: t.ReadonlyOptional(
      t.UnionEnum(['TARGET_RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS'], {
        description: 'Output only. Current state of the render operation for this Target.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Details of rendering for a single target.' },
)

export const MultiTargetSchema = t.Object(
  {
    targetIds: t.Optional(
      t.Array(t.String(), { description: 'Required. The target_ids of this multiTarget.' }),
    ),
  },
  { description: 'Information specifying a multiTarget.' },
)

export const TargetSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      }),
    ),
    anthosCluster: t.Optional(AnthosClusterSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `Target` was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'Optional. Description of the `Target`. Max length is 255 characters.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    executionConfigs: t.Optional(
      t.Array(ExecutionConfigSchema, {
        description:
          'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
      }),
    ),
    gke: t.Optional(GkeClusterSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    multiTarget: t.Optional(MultiTargetSchema),
    name: t.Optional(
      t.String({
        description:
          'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
      }),
    ),
    requireApproval: t.Optional(
      t.Boolean({ description: 'Optional. Whether or not the `Target` requires approval.' }),
    ),
    run: t.Optional(CloudRunLocationSchema),
    targetId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Resource id of the `Target`.', readOnly: true }),
    ),
    uid: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique identifier of the `Target`.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Most recent time at which the `Target` was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A `Target` resource in the Google Cloud Deploy API. A `Target` defines a location to which a Skaffold configuration can be deployed.',
  },
)

export const ReleaseSchema = t.Object(
  {
    abandoned: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether this is an abandoned release.',
        readOnly: true,
      }),
    ),
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      }),
    ),
    buildArtifacts: t.Optional(
      t.Array(BuildArtifactSchema, {
        description: 'List of artifacts to pass through to Skaffold command.',
      }),
    ),
    condition: t.ReadonlyOptional(ReleaseConditionSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `Release` was created.',
        readOnly: true,
      }),
    ),
    deliveryPipelineSnapshot: t.ReadonlyOptional(DeliveryPipelineSchema),
    description: t.Optional(
      t.String({ description: 'Description of the `Release`. Max length is 255 characters.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
      }),
    ),
    renderEndTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time at which the render completed.', readOnly: true }),
    ),
    renderStartTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time at which the render began.', readOnly: true }),
    ),
    renderState: t.ReadonlyOptional(
      t.UnionEnum(['RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS'], {
        description: 'Output only. Current state of the render operation.',
        readOnly: true,
        default: undefined,
      }),
    ),
    skaffoldConfigPath: t.Optional(
      t.String({ description: 'Filepath of the Skaffold config inside of the config URI.' }),
    ),
    skaffoldConfigUri: t.Optional(
      t.String({
        description: 'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
      }),
    ),
    skaffoldVersion: t.Optional(
      t.String({
        description:
          'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
      }),
    ),
    targetArtifacts: t.ReadonlyOptional(
      t.Record(t.String(), TargetArtifactSchema, {
        description:
          'Output only. Map from target ID to the target artifacts created during the render operation.',
        readOnly: true,
      }),
    ),
    targetRenders: t.ReadonlyOptional(
      t.Record(t.String(), TargetRenderSchema, {
        description:
          'Output only. Map from target ID to details of the render operation for that target.',
        readOnly: true,
      }),
    ),
    targetSnapshots: t.ReadonlyOptional(
      t.Array(TargetSchema, {
        description: 'Output only. Snapshot of the targets taken at release creation time.',
        readOnly: true,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique identifier of the `Release`.', readOnly: true }),
    ),
  },
  {
    description:
      'A `Release` resource in the Google Cloud Deploy API. A `Release` defines a specific Skaffold configuration instance that can be deployed.',
  },
)

export const ListReleasesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releases: t.Optional(t.Array(ReleaseSchema, { description: 'The `Release` objects.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'The response object from `ListReleases`.' },
)

export const MetadataSchema = t.Object(
  { cloudRun: t.ReadonlyOptional(CloudRunMetadataSchema) },
  { description: 'Metadata includes information associated with a `Rollout`.' },
)

export const PhaseSchema = t.Object(
  {
    childRolloutJobs: t.ReadonlyOptional(ChildRolloutJobsSchema),
    deploymentJobs: t.ReadonlyOptional(DeploymentJobsSchema),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the Phase.', readOnly: true }),
    ),
    skipMessage: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Additional information on why the Phase was skipped, if available.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'ABORTED',
          'SKIPPED',
        ],
        {
          description: 'Output only. Current state of the Phase.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Phase represents a collection of jobs that are logically grouped together for a `Rollout`.',
  },
)

export const RolloutSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      }),
    ),
    approvalState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'APPROVAL_STATE_UNSPECIFIED',
          'NEEDS_APPROVAL',
          'DOES_NOT_NEED_APPROVAL',
          'APPROVED',
          'REJECTED',
        ],
        {
          description: 'Output only. Approval state of the `Rollout`.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    approveTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `Rollout` was approved.',
        readOnly: true,
      }),
    ),
    controllerRollout: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `Rollout` was created.',
        readOnly: true,
      }),
    ),
    deployEndTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `Rollout` finished deploying.',
        readOnly: true,
      }),
    ),
    deployFailureCause: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'DEADLINE_EXCEEDED',
          'RELEASE_FAILED',
          'RELEASE_ABANDONED',
          'VERIFICATION_CONFIG_NOT_FOUND',
          'CLOUD_BUILD_REQUEST_FAILED',
        ],
        {
          description:
            'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    deployStartTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `Rollout` started deploying.',
        readOnly: true,
      }),
    ),
    deployingBuild: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Description of the `Rollout` for user purposes. Max length is 255 characters.',
      }),
    ),
    enqueueTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the `Rollout` was enqueued.',
        readOnly: true,
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    failureReason: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Additional information about the rollout failure, if available.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    metadata: t.ReadonlyOptional(MetadataSchema),
    name: t.Optional(
      t.String({
        description:
          'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      }),
    ),
    phases: t.ReadonlyOptional(
      t.Array(PhaseSchema, {
        description: 'Output only. The phases that represent the workflows of this `Rollout`.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'SUCCEEDED',
          'FAILED',
          'IN_PROGRESS',
          'PENDING_APPROVAL',
          'APPROVAL_REJECTED',
          'PENDING',
          'PENDING_RELEASE',
          'CANCELLING',
          'CANCELLED',
          'HALTED',
        ],
        {
          description: 'Output only. Current state of the `Rollout`.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    targetId: t.Optional(
      t.String({ description: 'Required. The ID of Target to which this `Rollout` is deploying.' }),
    ),
    uid: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique identifier of the `Rollout`.', readOnly: true }),
    ),
  },
  {
    description:
      'A `Rollout` resource in the Google Cloud Deploy API. A `Rollout` contains information around a specific deployment to a `Target`.',
  },
)

export const ListRolloutsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    rollouts: t.Optional(t.Array(RolloutSchema, { description: 'The `Rollout` objects.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'ListRolloutsResponse is the response object reutrned by `ListRollouts`.' },
)

export const ListTargetsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    targets: t.Optional(t.Array(TargetSchema, { description: 'The `Target` objects.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'The response object from `ListTargets`.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const ReleaseNotificationEventSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    release: t.Optional(t.String({ description: 'The name of the `Release`.' })),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'],
        {
          description: 'Type of this notification, e.g. for a Pub/Sub failure.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Payload proto for "clouddeploy.googleapis.com/release_notification" Platform Log event that describes the failure to send release status change Pub/Sub notification.',
  },
)

export const ReleaseRenderEventSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        description:
          'Debug message for when a render transition occurs. Provides further details as rendering progresses through render states.',
      }),
    ),
    release: t.Optional(t.String({ description: 'The name of the `Release`.' })),
  },
  {
    description:
      'Payload proto for "clouddeploy.googleapis.com/release_render" Platform Log event that describes the render status change.',
  },
)

export const RetryJobRequestSchema = t.Object(
  {
    jobId: t.Optional(t.String({ description: 'Required. The job ID for the Job to retry.' })),
    phaseId: t.Optional(
      t.String({ description: 'Required. The phase ID the Job to retry belongs to.' }),
    ),
  },
  { description: 'RetryJobRequest is the request object used by `RetryJob`.' },
)

export const RetryJobResponseSchema = t.Object(
  {},
  { description: "The response object from 'RetryJob'." },
)

export const RolloutNotificationEventSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    pipelineUid: t.Optional(
      t.String({ description: 'Unique identifier of the `DeliveryPipeline`.' }),
    ),
    releaseUid: t.Optional(t.String({ description: 'Unique identifier of the `Release`.' })),
    rollout: t.Optional(t.String({ description: 'The name of the `Rollout`.' })),
    targetId: t.Optional(
      t.String({ description: 'ID of the `Target` that the rollout is deployed to.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'],
        {
          description: 'Type of this notification, e.g. for a Pub/Sub failure.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Payload proto for "clouddeploy.googleapis.com/rollout_notification" Platform Log event that describes the failure to send rollout status change Pub/Sub notification.',
  },
)

export const SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const TargetNotificationEventSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    target: t.Optional(t.String({ description: 'The name of the `Target`.' })),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'],
        {
          description: 'Type of this notification, e.g. for a Pub/Sub failure.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Payload proto for "clouddeploy.googleapis.com/target_notification" Platform Log event that describes the failure to send target status change Pub/Sub notification.',
  },
)

export const TerminateJobRunRequestSchema = t.Object(
  {},
  { description: 'The request object used by `TerminateJobRun`.' },
)

export const TerminateJobRunResponseSchema = t.Object(
  {},
  { description: 'The response object from `TerminateJobRun`.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)
