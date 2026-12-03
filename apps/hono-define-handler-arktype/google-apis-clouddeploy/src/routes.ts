import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AbandonReleaseRequestSchema = type({}).describe(
  'The request object used by `AbandonRelease`.',
)

export type AbandonReleaseRequest = typeof AbandonReleaseRequestSchema.infer

export const AbandonReleaseResponseSchema = type({}).describe(
  'The response object for `AbandonRelease`.',
)

export type AbandonReleaseResponse = typeof AbandonReleaseResponseSchema.infer

export const AdvanceChildRolloutJobSchema = type({}).describe('An advanceChildRollout Job.')

export type AdvanceChildRolloutJob = typeof AdvanceChildRolloutJobSchema.infer

export const AdvanceChildRolloutJobRunSchema = type({
  'rollout?': type('string').describe(
    'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
  ),
  'rolloutPhaseId?': type('string').describe("Output only. the ID of the ChildRollout's Phase."),
}).describe(
  'AdvanceChildRolloutJobRun contains information specific to a advanceChildRollout `JobRun`.',
)

export type AdvanceChildRolloutJobRun = typeof AdvanceChildRolloutJobRunSchema.infer

export const AdvanceRolloutRequestSchema = type({
  'phaseId?': type('string').describe('Required. The phase ID to advance the `Rollout` to.'),
}).describe('The request object used by `AdvanceRollout`.')

export type AdvanceRolloutRequest = typeof AdvanceRolloutRequestSchema.infer

export const AdvanceRolloutResponseSchema = type({}).describe(
  'The response object from `AdvanceRollout`.',
)

export type AdvanceRolloutResponse = typeof AdvanceRolloutResponseSchema.infer

export const AnthosClusterSchema = type({
  'membership?': type('string').describe(
    'Membership of the GKE Hub-registered cluster to which to apply the Skaffold configuration. Format is `projects/{project}/locations/{location}/memberships/{membership_name}`.',
  ),
}).describe('Information specifying an Anthos Cluster.')

export type AnthosCluster = typeof AnthosClusterSchema.infer

export const ApproveRolloutRequestSchema = type({
  'approved?': type('boolean').describe('Required. True = approve; false = reject'),
}).describe('The request object used by `ApproveRollout`.')

export type ApproveRolloutRequest = typeof ApproveRolloutRequestSchema.infer

export const ApproveRolloutResponseSchema = type({}).describe(
  'The response object from `ApproveRollout`.',
)

export type ApproveRolloutResponse = typeof ApproveRolloutResponseSchema.infer

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const BuildArtifactSchema = type({
  'image?': type('string').describe('Image name in Skaffold configuration.'),
  'tag?': type('string').describe(
    'Image tag to use. This will generally be the full path to an image, such as "gcr.io/my-project/busybox:1.2.3" or "gcr.io/my-project/busybox@sha256:abc123".',
  ),
}).describe('Description of an a image to use during Skaffold rendering.')

export type BuildArtifact = typeof BuildArtifactSchema.infer

export const CanaryDeploymentSchema = type({
  'percentages?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Required. The percentage based deployments that will occur as a part of a `Rollout`. List is expected in ascending order and each integer n is 0 <= n < 100.',
    ),
  'verify?': type('boolean').describe(
    'Whether to run verify tests after each percentage deployment.',
  ),
}).describe('CanaryDeployment represents the canary deployment configuration')

export type CanaryDeployment = typeof CanaryDeploymentSchema.infer

export const PhaseConfigSchema = type({
  'percentage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Percentage deployment for the phase.',
  ),
  'phaseId?': type('string').describe(
    'Required. The ID to assign to the `Rollout` phase. This value must consist of lower-case letters, numbers, and hyphens, start with a letter and end with a letter or a number, and have a max length of 63 characters. In other words, it must match the following regex: `^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$`.',
  ),
  'profiles?': type('string[]').describe(
    'Skaffold profiles to use when rendering the manifest for this phase. These are in addition to the profiles list specified in the `DeliveryPipeline` stage.',
  ),
  'verify?': type('boolean').describe('Whether to run verify tests after the deployment.'),
}).describe('PhaseConfig represents the configuration for a phase in the custom canary deployment.')

export type PhaseConfig = typeof PhaseConfigSchema.infer

export const CustomCanaryDeploymentSchema = type({
  'phaseConfigs?': type(PhaseConfigSchema)
    .array()
    .describe(
      'Required. Configuration for each phase in the canary deployment in the order executed.',
    ),
}).describe('CustomCanaryDeployment represents the custom canary deployment configuration.')

export type CustomCanaryDeployment = typeof CustomCanaryDeploymentSchema.infer

export const CloudRunConfigSchema = type({
  'automaticTrafficControl?': type('boolean').describe(
    "Whether Cloud Deploy should update the traffic stanza in a Cloud Run Service on the user's behalf to facilitate traffic splitting. This is required to be true for CanaryDeployments, but optional for CustomCanaryDeployments.",
  ),
}).describe('CloudRunConfig contains the Cloud Run runtime configuration.')

export type CloudRunConfig = typeof CloudRunConfigSchema.infer

export const GatewayServiceMeshSchema = type({
  'deployment?': type('string').describe(
    'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified HTTPRoute and Service.',
  ),
  'httpRoute?': type('string').describe('Required. Name of the Gateway API HTTPRoute.'),
  'service?': type('string').describe('Required. Name of the Kubernetes Service.'),
}).describe('Information about the Kubernetes Gateway API service mesh configuration.')

export type GatewayServiceMesh = typeof GatewayServiceMeshSchema.infer

export const ServiceNetworkingSchema = type({
  'deployment?': type('string').describe(
    'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified Service.',
  ),
  'service?': type('string').describe('Required. Name of the Kubernetes Service.'),
}).describe('Information about the Kubernetes Service networking configuration.')

export type ServiceNetworking = typeof ServiceNetworkingSchema.infer

export const KubernetesConfigSchema = type({
  'gatewayServiceMesh?': GatewayServiceMeshSchema.describe(
    'Kubernetes Gateway API service mesh configuration.',
  ),
  'serviceNetworking?': ServiceNetworkingSchema.describe(
    'Kubernetes Service networking configuration.',
  ),
}).describe('KubernetesConfig contains the Kubernetes runtime configuration.')

export type KubernetesConfig = typeof KubernetesConfigSchema.infer

export const RuntimeConfigSchema = type({
  'cloudRun?': CloudRunConfigSchema.describe('Cloud Run runtime configuration.'),
  'kubernetes?': KubernetesConfigSchema.describe('Kubernetes runtime configuration.'),
}).describe('RuntimeConfig contains the runtime specific configurations for a deployment strategy.')

export type RuntimeConfig = typeof RuntimeConfigSchema.infer

export const CanarySchema = type({
  'canaryDeployment?': CanaryDeploymentSchema.describe(
    'Configures the progressive based deployment for a Target.',
  ),
  'customCanaryDeployment?': CustomCanaryDeploymentSchema.describe(
    'Configures the progressive based deployment for a Target, but allows customizing at the phase level where a phase represents each of the percentage deployments.',
  ),
  'runtimeConfig?': RuntimeConfigSchema.describe(
    'Optional. Runtime specific configurations for the deployment strategy. The runtime configuration is used to determine how Cloud Deploy will split traffic to enable a progressive deployment.',
  ),
}).describe('Canary represents the canary deployment strategy.')

export type Canary = typeof CanarySchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CancelRolloutRequestSchema = type({}).describe(
  'The request object used by `CancelRollout`.',
)

export type CancelRolloutRequest = typeof CancelRolloutRequestSchema.infer

export const CancelRolloutResponseSchema = type({}).describe(
  'The response object from `CancelRollout`.',
)

export type CancelRolloutResponse = typeof CancelRolloutResponseSchema.infer

export const CreateChildRolloutJobSchema = type({}).describe('A createChildRollout Job.')

export type CreateChildRolloutJob = typeof CreateChildRolloutJobSchema.infer

export const DeployJobSchema = type({}).describe('A deploy Job.')

export type DeployJob = typeof DeployJobSchema.infer

export const VerifyJobSchema = type({}).describe('A verify Job.')

export type VerifyJob = typeof VerifyJobSchema.infer

export const JobSchema = type({
  'advanceChildRolloutJob?': AdvanceChildRolloutJobSchema.describe(
    'Output only. An advanceChildRollout Job.',
  ),
  'createChildRolloutJob?': CreateChildRolloutJobSchema.describe(
    'Output only. A createChildRollout Job.',
  ),
  'deployJob?': DeployJobSchema.describe('Output only. A deploy Job.'),
  'id?': type('string').describe('Output only. The ID of the Job.'),
  'jobRun?': type('string').describe(
    'Output only. The name of the `JobRun` responsible for the most recent invocation of this Job.',
  ),
  'skipMessage?': type('string').describe(
    'Output only. Additional information on why the Job was skipped, if available.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'DISABLED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'ABORTED' | 'SKIPPED' | 'IGNORED'",
  ).describe('Output only. The current state of the Job.'),
  'verifyJob?': VerifyJobSchema.describe('Output only. A verify Job.'),
}).describe('Job represents an operation for a `Rollout`.')

export type Job = typeof JobSchema.infer

export const ChildRolloutJobsSchema = type({
  'advanceRolloutJobs?': type(JobSchema)
    .array()
    .describe('Output only. List of AdvanceChildRolloutJobs'),
  'createRolloutJobs?': type(JobSchema)
    .array()
    .describe('Output only. List of CreateChildRolloutJobs'),
}).describe('ChildRollouts job composition')

export type ChildRolloutJobs = typeof ChildRolloutJobsSchema.infer

export const CloudRunLocationSchema = type({
  'location?': type('string').describe(
    'Required. The location for the Cloud Run Service. Format must be `projects/{project}/locations/{location}`.',
  ),
}).describe('Information specifying where to deploy a Cloud Run Service.')

export type CloudRunLocation = typeof CloudRunLocationSchema.infer

export const CloudRunMetadataSchema = type({
  'revision?': type('string').describe(
    'Output only. The Cloud Run Revision id associated with a `Rollout`.',
  ),
  'service?': type('string').describe(
    'Output only. The name of the Cloud Run Service that is associated with a `Rollout`. Format is projects/{project}/locations/{location}/services/{service}.',
  ),
  'serviceUrls?': type('string[]').describe(
    'Output only. The Cloud Run Service urls that are associated with a `Rollout`.',
  ),
}).describe('CloudRunMetadata contains information from a Cloud Run deployment.')

export type CloudRunMetadata = typeof CloudRunMetadataSchema.infer

export const CloudRunRenderMetadataSchema = type({
  'service?': type('string').describe(
    'Output only. The name of the Cloud Run Service in the rendered manifest. Format is projects/{project}/locations/{location}/services/{service}.',
  ),
}).describe(
  'CloudRunRenderMetadata contains Cloud Run information associated with a `Release` render.',
)

export type CloudRunRenderMetadata = typeof CloudRunRenderMetadataSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const SkaffoldVersionSchema = type({
  'maintenanceModeTime?': type('string').describe(
    'The time at which this version of skaffold will enter maintenance mode.',
  ),
  'supportEndDate?': DateSchema.describe(
    'Date when this version is expected to no longer be supported.',
  ),
  'supportExpirationTime?': type('string').describe(
    'The time at which this version of skaffold will no longer be supported.',
  ),
  'version?': type('string').describe('Release version number. For example, "1.20.3".'),
}).describe('Details of a supported Skaffold version.')

export type SkaffoldVersion = typeof SkaffoldVersionSchema.infer

export const ConfigSchema = type({
  'defaultSkaffoldVersion?': type('string').describe(
    'Default Skaffold version that is assigned when a Release is created without specifying a Skaffold version.',
  ),
  'name?': type('string').describe('Name of the configuration.'),
  'supportedVersions?': type(SkaffoldVersionSchema)
    .array()
    .describe('All supported versions of Skaffold.'),
}).describe('Service-wide configuration.')

export type Config = typeof ConfigSchema.infer

export const CreateChildRolloutJobRunSchema = type({
  'rollout?': type('string').describe(
    'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
  ),
  'rolloutPhaseId?': type('string').describe(
    'Output only. The ID of the childRollout Phase initiated by this JobRun.',
  ),
}).describe(
  'CreateChildRolloutJobRun contains information specific to a createChildRollout `JobRun`.',
)

export type CreateChildRolloutJobRun = typeof CreateChildRolloutJobRunSchema.infer

export const DefaultPoolSchema = type({
  'artifactStorage?': type('string').describe(
    'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
  ),
  'serviceAccount?': type('string').describe(
    'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
  ),
}).describe('Execution using the default Cloud Build pool.')

export type DefaultPool = typeof DefaultPoolSchema.infer

export const PipelineReadyConditionSchema = type({
  'status?': type('boolean').describe(
    'True if the Pipeline is in a valid state. Otherwise at least one condition in `PipelineCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Pipeline.',
  ),
  'updateTime?': type('string').describe('Last time the condition was updated.'),
}).describe('PipelineReadyCondition contains information around the status of the Pipeline.')

export type PipelineReadyCondition = typeof PipelineReadyConditionSchema.infer

export const TargetsPresentConditionSchema = type({
  'missingTargets?': type('string[]').describe(
    'The list of Target names that do not exist. For example, projects/{project_id}/locations/{location_name}/targets/{target_name}.',
  ),
  'status?': type('boolean').describe("True if there aren't any missing Targets."),
  'updateTime?': type('string').describe('Last time the condition was updated.'),
}).describe(
  'TargetsPresentCondition contains information on any Targets defined in the Delivery Pipeline that do not actually exist.',
)

export type TargetsPresentCondition = typeof TargetsPresentConditionSchema.infer

export const TargetsTypeConditionSchema = type({
  'errorDetails?': type('string').describe('Human readable error message.'),
  'status?': type('boolean').describe(
    'True if the targets are all a comparable type. For example this is true if all targets are GKE clusters. This is false if some targets are Cloud Run targets and others are GKE clusters.',
  ),
}).describe(
  'TargetsTypeCondition contains information on whether the Targets defined in the Delivery Pipeline are of the same type.',
)

export type TargetsTypeCondition = typeof TargetsTypeConditionSchema.infer

export const PipelineConditionSchema = type({
  'pipelineReadyCondition?': PipelineReadyConditionSchema.describe(
    "Details around the Pipeline's overall status.",
  ),
  'targetsPresentCondition?': TargetsPresentConditionSchema.describe(
    'Details around targets enumerated in the pipeline.',
  ),
  'targetsTypeCondition?': TargetsTypeConditionSchema.describe(
    'Details on the whether the targets enumerated in the pipeline are of the same type.',
  ),
}).describe('PipelineCondition contains all conditions relevant to a Delivery Pipeline.')

export type PipelineCondition = typeof PipelineConditionSchema.infer

export const StandardSchema = type({
  'verify?': type('boolean').describe('Whether to verify a deployment.'),
}).describe('Standard represents the standard deployment strategy.')

export type Standard = typeof StandardSchema.infer

export const StrategySchema = type({
  'canary?': CanarySchema.describe(
    'Canary deployment strategy provides progressive percentage based deployments to a Target.',
  ),
  'standard?': StandardSchema.describe(
    'Standard deployment strategy executes a single deploy and allows verifying the deployment.',
  ),
}).describe('Strategy contains deployment strategy information.')

export type Strategy = typeof StrategySchema.infer

export const StageSchema = type({
  'profiles?': type('string[]').describe(
    "Skaffold profiles to use when rendering the manifest for this stage's `Target`.",
  ),
  'strategy?': StrategySchema.describe(
    'Optional. The strategy to use for a `Rollout` to this stage.',
  ),
  'targetId?': type('string').describe(
    'The target_id to which this stage points. This field refers exclusively to the last segment of a target name. For example, this field would just be `my-target` (rather than `projects/project/locations/location/targets/my-target`). The location of the `Target` is inferred to be the same as the location of the `DeliveryPipeline` that contains this `Stage`.',
  ),
}).describe('Stage specifies a location to which to deploy.')

export type Stage = typeof StageSchema.infer

export const SerialPipelineSchema = type({
  'stages?': type(StageSchema)
    .array()
    .describe(
      'Each stage specifies configuration for a `Target`. The ordering of this list defines the promotion flow.',
    ),
}).describe('SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.')

export type SerialPipeline = typeof SerialPipelineSchema.infer

export const DeliveryPipelineSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
  ),
  'condition?': PipelineConditionSchema.describe(
    'Output only. Information around the state of the Delivery Pipeline.',
  ),
  'createTime?': type('string').describe('Output only. Time at which the pipeline was created.'),
  'description?': type('string').describe(
    'Description of the `DeliveryPipeline`. Max length is 255 characters.',
  ),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
  ),
  'name?': type('string').describe(
    'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
  ),
  'serialPipeline?': SerialPipelineSchema.describe(
    'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
  ),
  'suspended?': type('boolean').describe(
    'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
  ),
  'uid?': type('string').describe('Output only. Unique identifier of the `DeliveryPipeline`.'),
  'updateTime?': type('string').describe(
    'Output only. Most recent time at which the pipeline was updated.',
  ),
}).describe(
  'A `DeliveryPipeline` resource in the Google Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress.',
)

export type DeliveryPipeline = typeof DeliveryPipelineSchema.infer

export const DeliveryPipelineNotificationEventSchema = type({
  'deliveryPipeline?': type('string').describe('The name of the `Delivery Pipeline`.'),
  'message?': type('string').describe('Debug message for when a notification fails to send.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'TYPE_PUBSUB_NOTIFICATION_FAILURE' | 'TYPE_RENDER_STATUES_CHANGE'",
  ).describe('Type of this notification, e.g. for a Pub/Sub failure.'),
}).describe(
  'Payload proto for "clouddeploy.googleapis.com/deliverypipeline_notification" Platform Log event that describes the failure to send delivery pipeline status change Pub/Sub notification.',
)

export type DeliveryPipelineNotificationEvent = typeof DeliveryPipelineNotificationEventSchema.infer

export const DeployJobRunMetadataSchema = type({
  'cloudRun?': CloudRunMetadataSchema.describe(
    'Output only. The name of the Cloud Run Service that is associated with a `DeployJobRun`.',
  ),
}).describe(
  'DeployJobRunMetadata surfaces information associated with a `DeployJobRun` to the user.',
)

export type DeployJobRunMetadata = typeof DeployJobRunMetadataSchema.infer

export const DeployJobRunSchema = type({
  'build?': type('string').describe(
    'Output only. The resource name of the Cloud Build `Build` object that is used to deploy. Format is projects/{project}/locations/{location}/builds/{build}.',
  ),
  'failureCause?': type(
    "'FAILURE_CAUSE_UNSPECIFIED' | 'CLOUD_BUILD_UNAVAILABLE' | 'EXECUTION_FAILED' | 'DEADLINE_EXCEEDED' | 'MISSING_RESOURCES_FOR_CANARY' | 'CLOUD_BUILD_REQUEST_FAILED'",
  ).describe(
    'Output only. The reason the deploy failed. This will always be unspecified while the deploy is in progress or if it succeeded.',
  ),
  'failureMessage?': type('string').describe(
    'Output only. Additional information about the deploy failure, if available.',
  ),
  'metadata?': DeployJobRunMetadataSchema.describe(
    'Output only. Metadata containing information about the deploy job run.',
  ),
}).describe('DeployJobRun contains information specific to a deploy `JobRun`.')

export type DeployJobRun = typeof DeployJobRunSchema.infer

export const DeploymentJobsSchema = type({
  'deployJob?': JobSchema.describe(
    'Output only. The deploy Job. This is the first job run in the phase.',
  ),
  'verifyJob?': JobSchema.describe(
    'Output only. The verify Job. Runs after a deploy if the deploy succeeds.',
  ),
}).describe('Deployment job composition.')

export type DeploymentJobs = typeof DeploymentJobsSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const PrivatePoolSchema = type({
  'artifactStorage?': type('string').describe(
    'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
  ),
  'serviceAccount?': type('string').describe(
    'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
  ),
  'workerPool?': type('string').describe(
    'Required. Resource name of the Cloud Build worker pool to use. The format is `projects/{project}/locations/{location}/workerPools/{pool}`.',
  ),
}).describe('Execution using a private Cloud Build pool.')

export type PrivatePool = typeof PrivatePoolSchema.infer

export const ExecutionConfigSchema = type({
  'artifactStorage?': type('string').describe(
    'Optional. Cloud Storage location in which to store execution outputs. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
  ),
  'defaultPool?': DefaultPoolSchema.describe('Optional. Use default Cloud Build pool.'),
  'executionTimeout?': type('string').describe(
    'Optional. Execution timeout for a Cloud Build Execution. This must be between 10m and 24h in seconds format. If unspecified, a default timeout of 1h is used.',
  ),
  'privatePool?': PrivatePoolSchema.describe('Optional. Use private Cloud Build pool.'),
  'serviceAccount?': type('string').describe(
    'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) is used.',
  ),
  'usages?': type("'EXECUTION_ENVIRONMENT_USAGE_UNSPECIFIED' | 'RENDER' | 'DEPLOY' | 'VERIFY'")
    .array()
    .describe('Required. Usages when this configuration should be applied.'),
  'workerPool?': type('string').describe(
    'Optional. The resource name of the `WorkerPool`, with the format `projects/{project}/locations/{location}/workerPools/{worker_pool}`. If this optional field is unspecified, the default Cloud Build pool will be used.',
  ),
}).describe('Configuration of the environment to use when calling Skaffold.')

export type ExecutionConfig = typeof ExecutionConfigSchema.infer

export const GkeClusterSchema = type({
  'cluster?': type('string').describe(
    'Information specifying a GKE Cluster. Format is `projects/{project_id}/locations/{location_id}/clusters/{cluster_id}.',
  ),
  'internalIp?': type('boolean').describe(
    'Optional. If true, `cluster` is accessed using the private IP address of the control plane endpoint. Otherwise, the default IP address of the control plane endpoint is used. The default IP address is the private IP address for clusters with private control-plane endpoints and the public IP address otherwise. Only specify this option when `cluster` is a [private GKE cluster](https://cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept).',
  ),
}).describe('Information specifying a GKE Cluster.')

export type GkeCluster = typeof GkeClusterSchema.infer

export const IgnoreJobRequestSchema = type({
  'jobId?': type('string').describe('Required. The job ID for the Job to ignore.'),
  'phaseId?': type('string').describe('Required. The phase ID the Job to ignore belongs to.'),
}).describe('The request object used by `IgnoreJob`.')

export type IgnoreJobRequest = typeof IgnoreJobRequestSchema.infer

export const IgnoreJobResponseSchema = type({}).describe('The response object from `IgnoreJob`.')

export type IgnoreJobResponse = typeof IgnoreJobResponseSchema.infer

export const VerifyJobRunSchema = type({
  'artifactUri?': type('string').describe(
    'Output only. URI of a directory containing the verify artifacts. This contains the Skaffold event log.',
  ),
  'build?': type('string').describe(
    'Output only. The resource name of the Cloud Build `Build` object that is used to verify. Format is projects/{project}/locations/{location}/builds/{build}.',
  ),
  'eventLogPath?': type('string').describe(
    'Output only. File path of the Skaffold event log relative to the artifact URI.',
  ),
  'failureCause?': type(
    "'FAILURE_CAUSE_UNSPECIFIED' | 'CLOUD_BUILD_UNAVAILABLE' | 'EXECUTION_FAILED' | 'DEADLINE_EXCEEDED' | 'VERIFICATION_CONFIG_NOT_FOUND' | 'CLOUD_BUILD_REQUEST_FAILED'",
  ).describe(
    'Output only. The reason the verify failed. This will always be unspecified while the verify is in progress or if it succeeded.',
  ),
  'failureMessage?': type('string').describe(
    'Output only. Additional information about the verify failure, if available.',
  ),
}).describe('VerifyJobRun contains information specific to a verify `JobRun`.')

export type VerifyJobRun = typeof VerifyJobRunSchema.infer

export const JobRunSchema = type({
  'advanceChildRolloutJobRun?': AdvanceChildRolloutJobRunSchema.describe(
    'Output only. Information specific to an advanceChildRollout `JobRun`',
  ),
  'createChildRolloutJobRun?': CreateChildRolloutJobRunSchema.describe(
    'Output only. Information specific to a createChildRollout `JobRun`.',
  ),
  'createTime?': type('string').describe('Output only. Time at which the `JobRun` was created.'),
  'deployJobRun?': DeployJobRunSchema.describe(
    'Output only. Information specific to a deploy `JobRun`.',
  ),
  'endTime?': type('string').describe('Output only. Time at which the `JobRun` ended.'),
  'etag?': type('string').describe(
    'Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'jobId?': type('string').describe(
    'Output only. ID of the `Rollout` job this `JobRun` corresponds to.',
  ),
  'name?': type('string').describe(
    'Optional. Name of the `JobRun`. Format is projects/{project}/locations/{location}/ deliveryPipelines/{deliveryPipeline}/releases/{releases}/rollouts/ {rollouts}/jobRuns/{uuid}.',
  ),
  'phaseId?': type('string').describe(
    'Output only. ID of the `Rollout` phase this `JobRun` belongs in.',
  ),
  'startTime?': type('string').describe('Output only. Time at which the `JobRun` was started.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TERMINATING' | 'TERMINATED'",
  ).describe('Output only. The current state of the `JobRun`.'),
  'uid?': type('string').describe('Output only. Unique identifier of the `JobRun`.'),
  'verifyJobRun?': VerifyJobRunSchema.describe(
    'Output only. Information specific to a verify `JobRun`.',
  ),
}).describe(
  'A `JobRun` resource in the Google Cloud Deploy API. A `JobRun` contains information of a single `Rollout` job evaluation.',
)

export type JobRun = typeof JobRunSchema.infer

export const JobRunNotificationEventSchema = type({
  'jobRun?': type('string').describe('The name of the `JobRun`.'),
  'message?': type('string').describe('Debug message for when a notification fails to send.'),
  'pipelineUid?': type('string').describe('Unique identifier of the `DeliveryPipeline`.'),
  'releaseUid?': type('string').describe('Unique identifier of the `Release`.'),
  'rolloutUid?': type('string').describe('Unique identifier of the `Rollout`.'),
  'targetId?': type('string').describe('ID of the `Target`.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'TYPE_PUBSUB_NOTIFICATION_FAILURE' | 'TYPE_RENDER_STATUES_CHANGE'",
  ).describe('Type of this notification, e.g. for a Pub/Sub failure.'),
}).describe(
  'Payload proto for "clouddeploy.googleapis.com/jobrun_notification" Platform Log event that describes the failure to send JobRun resource update Pub/Sub notification.',
)

export type JobRunNotificationEvent = typeof JobRunNotificationEventSchema.infer

export const ListDeliveryPipelinesResponseSchema = type({
  'deliveryPipelines?': type(DeliveryPipelineSchema)
    .array()
    .describe('The `DeliveryPipeline` objects.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('The response object from `ListDeliveryPipelines`.')

export type ListDeliveryPipelinesResponse = typeof ListDeliveryPipelinesResponseSchema.infer

export const ListJobRunsResponseSchema = type({
  'jobRuns?': type(JobRunSchema).array().describe('The `JobRun` objects.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached'),
}).describe('ListJobRunsResponse is the response object returned by `ListJobRuns`.')

export type ListJobRunsResponse = typeof ListJobRunsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const ReleaseReadyConditionSchema = type({
  'status?': type('boolean').describe(
    'True if the Release is in a valid state. Otherwise at least one condition in `ReleaseCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Release.',
  ),
}).describe(
  'ReleaseReadyCondition contains information around the status of the Release. If a release is not ready, you cannot create a rollout with the release.',
)

export type ReleaseReadyCondition = typeof ReleaseReadyConditionSchema.infer

export const SkaffoldSupportedConditionSchema = type({
  'maintenanceModeTime?': type('string').describe(
    "The time at which this release's version of skaffold will enter maintenance mode.",
  ),
  'skaffoldSupportState?': type(
    "'SKAFFOLD_SUPPORT_STATE_UNSPECIFIED' | 'SKAFFOLD_SUPPORT_STATE_SUPPORTED' | 'SKAFFOLD_SUPPORT_STATE_MAINTENANCE_MODE' | 'SKAFFOLD_SUPPORT_STATE_UNSUPPORTED'",
  ).describe("The skaffold support state for this release's version of skaffold."),
  'status?': type('boolean').describe(
    'True if the version of skaffold used by this release is supported.',
  ),
  'supportExpirationTime?': type('string').describe(
    "The time at which this release's version of skaffold will no longer be supported.",
  ),
}).describe(
  "SkaffoldSupportedCondition contains information about when support for the release's version of skaffold ends.",
)

export type SkaffoldSupportedCondition = typeof SkaffoldSupportedConditionSchema.infer

export const ReleaseConditionSchema = type({
  'releaseReadyCondition?': ReleaseReadyConditionSchema.describe(
    "Details around the Releases's overall status.",
  ),
  'skaffoldSupportedCondition?': SkaffoldSupportedConditionSchema.describe(
    "Details around the support state of the release's skaffold version.",
  ),
}).describe('ReleaseCondition contains all conditions relevant to a Release.')

export type ReleaseCondition = typeof ReleaseConditionSchema.infer

export const PhaseArtifactSchema = type({
  'manifestPath?': type('string').describe(
    'Output only. File path of the rendered manifest relative to the URI.',
  ),
  'skaffoldConfigPath?': type('string').describe(
    'Output only. File path of the resolved Skaffold configuration relative to the URI.',
  ),
}).describe('Contains the paths to the artifacts, relative to the URI, for a phase.')

export type PhaseArtifact = typeof PhaseArtifactSchema.infer

export const TargetArtifactSchema = type({
  'artifactUri?': type('string').describe(
    'Output only. URI of a directory containing the artifacts. This contains deployment configuration used by Skaffold during a rollout, and all paths are relative to this location.',
  ),
  'manifestPath?': type('string').describe(
    'Output only. File path of the rendered manifest relative to the URI.',
  ),
  'phaseArtifacts?': type({ '[string]': PhaseArtifactSchema }).describe(
    'Output only. Map from the phase ID to the phase artifacts for the `Target`.',
  ),
  'skaffoldConfigPath?': type('string').describe(
    'Output only. File path of the resolved Skaffold configuration relative to the URI.',
  ),
}).describe('The artifacts produced by a target render operation.')

export type TargetArtifact = typeof TargetArtifactSchema.infer

export const RenderMetadataSchema = type({
  'cloudRun?': CloudRunRenderMetadataSchema.describe(
    'Output only. Metadata associated with rendering for Cloud Run.',
  ),
}).describe('RenderMetadata includes information associated with a `Release` render.')

export type RenderMetadata = typeof RenderMetadataSchema.infer

export const TargetRenderSchema = type({
  'failureCause?': type(
    "'FAILURE_CAUSE_UNSPECIFIED' | 'CLOUD_BUILD_UNAVAILABLE' | 'EXECUTION_FAILED' | 'CLOUD_BUILD_REQUEST_FAILED'",
  ).describe(
    'Output only. Reason this render failed. This will always be unspecified while the render in progress.',
  ),
  'failureMessage?': type('string').describe(
    'Output only. Additional information about the render failure, if available.',
  ),
  'metadata?': RenderMetadataSchema.describe(
    'Output only. Metadata related to the `Release` render for this Target.',
  ),
  'renderingBuild?': type('string').describe(
    'Output only. The resource name of the Cloud Build `Build` object that is used to render the manifest for this target. Format is `projects/{project}/locations/{location}/builds/{build}`.',
  ),
  'renderingState?': type(
    "'TARGET_RENDER_STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'IN_PROGRESS'",
  ).describe('Output only. Current state of the render operation for this Target.'),
}).describe('Details of rendering for a single target.')

export type TargetRender = typeof TargetRenderSchema.infer

export const MultiTargetSchema = type({
  'targetIds?': type('string[]').describe('Required. The target_ids of this multiTarget.'),
}).describe('Information specifying a multiTarget.')

export type MultiTarget = typeof MultiTargetSchema.infer

export const TargetSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
  ),
  'anthosCluster?': AnthosClusterSchema.describe('Information specifying an Anthos Cluster.'),
  'createTime?': type('string').describe('Output only. Time at which the `Target` was created.'),
  'description?': type('string').describe(
    'Optional. Description of the `Target`. Max length is 255 characters.',
  ),
  'etag?': type('string').describe(
    'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'executionConfigs?': type(ExecutionConfigSchema)
    .array()
    .describe(
      'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
    ),
  'gke?': GkeClusterSchema.describe('Information specifying a GKE Cluster.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
  ),
  'multiTarget?': MultiTargetSchema.describe('Information specifying a multiTarget.'),
  'name?': type('string').describe(
    'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
  ),
  'requireApproval?': type('boolean').describe(
    'Optional. Whether or not the `Target` requires approval.',
  ),
  'run?': CloudRunLocationSchema.describe('Information specifying a Cloud Run deployment target.'),
  'targetId?': type('string').describe('Output only. Resource id of the `Target`.'),
  'uid?': type('string').describe('Output only. Unique identifier of the `Target`.'),
  'updateTime?': type('string').describe(
    'Output only. Most recent time at which the `Target` was updated.',
  ),
}).describe(
  'A `Target` resource in the Google Cloud Deploy API. A `Target` defines a location to which a Skaffold configuration can be deployed.',
)

export type Target = typeof TargetSchema.infer

export const ReleaseSchema = type({
  'abandoned?': type('boolean').describe(
    'Output only. Indicates whether this is an abandoned release.',
  ),
  'annotations?': type({ '[string]': 'string' }).describe(
    'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
  ),
  'buildArtifacts?': type(BuildArtifactSchema)
    .array()
    .describe('List of artifacts to pass through to Skaffold command.'),
  'condition?': ReleaseConditionSchema.describe(
    'Output only. Information around the state of the Release.',
  ),
  'createTime?': type('string').describe('Output only. Time at which the `Release` was created.'),
  'deliveryPipelineSnapshot?': DeliveryPipelineSchema.describe(
    'Output only. Snapshot of the parent pipeline taken at release creation time.',
  ),
  'description?': type('string').describe(
    'Description of the `Release`. Max length is 255 characters.',
  ),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
  ),
  'name?': type('string').describe(
    'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
  ),
  'renderEndTime?': type('string').describe('Output only. Time at which the render completed.'),
  'renderStartTime?': type('string').describe('Output only. Time at which the render began.'),
  'renderState?': type(
    "'RENDER_STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'IN_PROGRESS'",
  ).describe('Output only. Current state of the render operation.'),
  'skaffoldConfigPath?': type('string').describe(
    'Filepath of the Skaffold config inside of the config URI.',
  ),
  'skaffoldConfigUri?': type('string').describe(
    'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
  ),
  'skaffoldVersion?': type('string').describe(
    'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
  ),
  'targetArtifacts?': type({ '[string]': TargetArtifactSchema }).describe(
    'Output only. Map from target ID to the target artifacts created during the render operation.',
  ),
  'targetRenders?': type({ '[string]': TargetRenderSchema }).describe(
    'Output only. Map from target ID to details of the render operation for that target.',
  ),
  'targetSnapshots?': type(TargetSchema)
    .array()
    .describe('Output only. Snapshot of the targets taken at release creation time.'),
  'uid?': type('string').describe('Output only. Unique identifier of the `Release`.'),
}).describe(
  'A `Release` resource in the Google Cloud Deploy API. A `Release` defines a specific Skaffold configuration instance that can be deployed.',
)

export type Release = typeof ReleaseSchema.infer

export const ListReleasesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'releases?': type(ReleaseSchema).array().describe('The `Release` objects.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('The response object from `ListReleases`.')

export type ListReleasesResponse = typeof ListReleasesResponseSchema.infer

export const MetadataSchema = type({
  'cloudRun?': CloudRunMetadataSchema.describe(
    'Output only. The name of the Cloud Run Service that is associated with a `Rollout`.',
  ),
}).describe('Metadata includes information associated with a `Rollout`.')

export type Metadata = typeof MetadataSchema.infer

export const PhaseSchema = type({
  'childRolloutJobs?': ChildRolloutJobsSchema.describe(
    'Output only. ChildRollout job composition.',
  ),
  'deploymentJobs?': DeploymentJobsSchema.describe('Output only. Deployment job composition.'),
  'id?': type('string').describe('Output only. The ID of the Phase.'),
  'skipMessage?': type('string').describe(
    'Output only. Additional information on why the Phase was skipped, if available.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'ABORTED' | 'SKIPPED'",
  ).describe('Output only. Current state of the Phase.'),
}).describe(
  'Phase represents a collection of jobs that are logically grouped together for a `Rollout`.',
)

export type Phase = typeof PhaseSchema.infer

export const RolloutSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
  ),
  'approvalState?': type(
    "'APPROVAL_STATE_UNSPECIFIED' | 'NEEDS_APPROVAL' | 'DOES_NOT_NEED_APPROVAL' | 'APPROVED' | 'REJECTED'",
  ).describe('Output only. Approval state of the `Rollout`.'),
  'approveTime?': type('string').describe('Output only. Time at which the `Rollout` was approved.'),
  'controllerRollout?': type('string').describe(
    'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
  ),
  'createTime?': type('string').describe('Output only. Time at which the `Rollout` was created.'),
  'deployEndTime?': type('string').describe(
    'Output only. Time at which the `Rollout` finished deploying.',
  ),
  'deployFailureCause?': type(
    "'FAILURE_CAUSE_UNSPECIFIED' | 'CLOUD_BUILD_UNAVAILABLE' | 'EXECUTION_FAILED' | 'DEADLINE_EXCEEDED' | 'RELEASE_FAILED' | 'RELEASE_ABANDONED' | 'VERIFICATION_CONFIG_NOT_FOUND' | 'CLOUD_BUILD_REQUEST_FAILED'",
  ).describe(
    'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
  ),
  'deployStartTime?': type('string').describe(
    'Output only. Time at which the `Rollout` started deploying.',
  ),
  'deployingBuild?': type('string').describe(
    'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
  ),
  'description?': type('string').describe(
    'Description of the `Rollout` for user purposes. Max length is 255 characters.',
  ),
  'enqueueTime?': type('string').describe('Output only. Time at which the `Rollout` was enqueued.'),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'failureReason?': type('string').describe(
    'Output only. Additional information about the rollout failure, if available.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
  ),
  'metadata?': MetadataSchema.describe(
    'Output only. Metadata contains information about the rollout.',
  ),
  'name?': type('string').describe(
    'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
  ),
  'phases?': type(PhaseSchema)
    .array()
    .describe('Output only. The phases that represent the workflows of this `Rollout`.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'IN_PROGRESS' | 'PENDING_APPROVAL' | 'APPROVAL_REJECTED' | 'PENDING' | 'PENDING_RELEASE' | 'CANCELLING' | 'CANCELLED' | 'HALTED'",
  ).describe('Output only. Current state of the `Rollout`.'),
  'targetId?': type('string').describe(
    'Required. The ID of Target to which this `Rollout` is deploying.',
  ),
  'uid?': type('string').describe('Output only. Unique identifier of the `Rollout`.'),
}).describe(
  'A `Rollout` resource in the Google Cloud Deploy API. A `Rollout` contains information around a specific deployment to a `Target`.',
)

export type Rollout = typeof RolloutSchema.infer

export const ListRolloutsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'rollouts?': type(RolloutSchema).array().describe('The `Rollout` objects.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('ListRolloutsResponse is the response object reutrned by `ListRollouts`.')

export type ListRolloutsResponse = typeof ListRolloutsResponseSchema.infer

export const ListTargetsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'targets?': type(TargetSchema).array().describe('The `Target` objects.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('The response object from `ListTargets`.')

export type ListTargetsResponse = typeof ListTargetsResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const ReleaseNotificationEventSchema = type({
  'message?': type('string').describe('Debug message for when a notification fails to send.'),
  'release?': type('string').describe('The name of the `Release`.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'TYPE_PUBSUB_NOTIFICATION_FAILURE' | 'TYPE_RENDER_STATUES_CHANGE'",
  ).describe('Type of this notification, e.g. for a Pub/Sub failure.'),
}).describe(
  'Payload proto for "clouddeploy.googleapis.com/release_notification" Platform Log event that describes the failure to send release status change Pub/Sub notification.',
)

export type ReleaseNotificationEvent = typeof ReleaseNotificationEventSchema.infer

export const ReleaseRenderEventSchema = type({
  'message?': type('string').describe(
    'Debug message for when a render transition occurs. Provides further details as rendering progresses through render states.',
  ),
  'release?': type('string').describe('The name of the `Release`.'),
}).describe(
  'Payload proto for "clouddeploy.googleapis.com/release_render" Platform Log event that describes the render status change.',
)

export type ReleaseRenderEvent = typeof ReleaseRenderEventSchema.infer

export const RetryJobRequestSchema = type({
  'jobId?': type('string').describe('Required. The job ID for the Job to retry.'),
  'phaseId?': type('string').describe('Required. The phase ID the Job to retry belongs to.'),
}).describe('RetryJobRequest is the request object used by `RetryJob`.')

export type RetryJobRequest = typeof RetryJobRequestSchema.infer

export const RetryJobResponseSchema = type({}).describe("The response object from 'RetryJob'.")

export type RetryJobResponse = typeof RetryJobResponseSchema.infer

export const RolloutNotificationEventSchema = type({
  'message?': type('string').describe('Debug message for when a notification fails to send.'),
  'pipelineUid?': type('string').describe('Unique identifier of the `DeliveryPipeline`.'),
  'releaseUid?': type('string').describe('Unique identifier of the `Release`.'),
  'rollout?': type('string').describe('The name of the `Rollout`.'),
  'targetId?': type('string').describe('ID of the `Target` that the rollout is deployed to.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'TYPE_PUBSUB_NOTIFICATION_FAILURE' | 'TYPE_RENDER_STATUES_CHANGE'",
  ).describe('Type of this notification, e.g. for a Pub/Sub failure.'),
}).describe(
  'Payload proto for "clouddeploy.googleapis.com/rollout_notification" Platform Log event that describes the failure to send rollout status change Pub/Sub notification.',
)

export type RolloutNotificationEvent = typeof RolloutNotificationEventSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TargetNotificationEventSchema = type({
  'message?': type('string').describe('Debug message for when a notification fails to send.'),
  'target?': type('string').describe('The name of the `Target`.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'TYPE_PUBSUB_NOTIFICATION_FAILURE' | 'TYPE_RENDER_STATUES_CHANGE'",
  ).describe('Type of this notification, e.g. for a Pub/Sub failure.'),
}).describe(
  'Payload proto for "clouddeploy.googleapis.com/target_notification" Platform Log event that describes the failure to send target status change Pub/Sub notification.',
)

export type TargetNotificationEvent = typeof TargetNotificationEventSchema.infer

export const TerminateJobRunRequestSchema = type({}).describe(
  'The request object used by `TerminateJobRun`.',
)

export type TerminateJobRunRequest = typeof TerminateJobRunRequestSchema.infer

export const TerminateJobRunResponseSchema = type({}).describe(
  'The response object from `TerminateJobRun`.',
)

export type TerminateJobRunResponse = typeof TerminateJobRunResponseSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TargetSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'etag?': 'string',
      'requestId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestId?': 'string',
      'updateMask?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': TargetSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1NameAbandonHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AbandonReleaseRequestSchema['~standard'] },
  response: { '~standard': AbandonReleaseResponseSchema['~standard'] },
})

export const postV1NameAdvanceHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdvanceRolloutRequestSchema['~standard'] },
  response: { '~standard': AdvanceRolloutResponseSchema['~standard'] },
})

export const postV1NameApproveHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ApproveRolloutRequestSchema['~standard'] },
  response: { '~standard': ApproveRolloutResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameTerminateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TerminateJobRunRequestSchema['~standard'] },
  response: { '~standard': TerminateJobRunResponseSchema['~standard'] },
})

export const getV1ParentDeliveryPipelinesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeliveryPipelinesResponseSchema['~standard'] },
})

export const postV1ParentDeliveryPipelinesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'deliveryPipelineId?': 'string',
      'requestId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DeliveryPipelineSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentJobRunsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobRunsResponseSchema['~standard'] },
})

export const getV1ParentReleasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReleasesResponseSchema['~standard'] },
})

export const postV1ParentReleasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'releaseId?': 'string',
      'requestId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ReleaseSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentRolloutsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRolloutsResponseSchema['~standard'] },
})

export const postV1ParentRolloutsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
      'rolloutId?': 'string',
      'startingPhaseId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': RolloutSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentTargetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTargetsResponseSchema['~standard'] },
})

export const postV1ParentTargetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
      'targetId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': TargetSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})

export const postV1RolloutIgnoreJobHandler = defineHandler({
  param: { '~standard': type({ rollout: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': IgnoreJobRequestSchema['~standard'] },
  response: { '~standard': IgnoreJobResponseSchema['~standard'] },
})

export const postV1RolloutRetryJobHandler = defineHandler({
  param: { '~standard': type({ rollout: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RetryJobRequestSchema['~standard'] },
  response: { '~standard': RetryJobResponseSchema['~standard'] },
})
