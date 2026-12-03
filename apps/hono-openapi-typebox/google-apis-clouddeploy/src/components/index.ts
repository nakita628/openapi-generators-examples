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

export const AbandonReleaseRequestSchema = Type.Object(
  {},
  { ref: 'AbandonReleaseRequest', description: 'The request object used by `AbandonRelease`.' },
)

export type AbandonReleaseRequest = Static<typeof AbandonReleaseRequestSchema>

export const AbandonReleaseResponseSchema = Type.Object(
  {},
  { ref: 'AbandonReleaseResponse', description: 'The response object for `AbandonRelease`.' },
)

export type AbandonReleaseResponse = Static<typeof AbandonReleaseResponseSchema>

export const AdvanceChildRolloutJobSchema = Type.Object(
  {},
  { ref: 'AdvanceChildRolloutJob', description: 'An advanceChildRollout Job.' },
)

export type AdvanceChildRolloutJob = Static<typeof AdvanceChildRolloutJobSchema>

export const AdvanceChildRolloutJobRunSchema = Type.Object(
  {
    rollout: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      }),
    ),
    rolloutPhaseId: Type.Optional(
      Type.String({
        description: "Output only. the ID of the ChildRollout's Phase.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AdvanceChildRolloutJobRun',
    description:
      'AdvanceChildRolloutJobRun contains information specific to a advanceChildRollout `JobRun`.',
  },
)

export type AdvanceChildRolloutJobRun = Static<typeof AdvanceChildRolloutJobRunSchema>

export const AdvanceRolloutRequestSchema = Type.Object(
  {
    phaseId: Type.Optional(
      Type.String({ description: 'Required. The phase ID to advance the `Rollout` to.' }),
    ),
  },
  { ref: 'AdvanceRolloutRequest', description: 'The request object used by `AdvanceRollout`.' },
)

export type AdvanceRolloutRequest = Static<typeof AdvanceRolloutRequestSchema>

export const AdvanceRolloutResponseSchema = Type.Object(
  {},
  { ref: 'AdvanceRolloutResponse', description: 'The response object from `AdvanceRollout`.' },
)

export type AdvanceRolloutResponse = Static<typeof AdvanceRolloutResponseSchema>

export const AnthosClusterSchema = Type.Object(
  {
    membership: Type.Optional(
      Type.String({
        description:
          'Membership of the GKE Hub-registered cluster to which to apply the Skaffold configuration. Format is `projects/{project}/locations/{location}/memberships/{membership_name}`.',
      }),
    ),
  },
  { ref: 'AnthosCluster', description: 'Information specifying an Anthos Cluster.' },
)

export type AnthosCluster = Static<typeof AnthosClusterSchema>

export const ApproveRolloutRequestSchema = Type.Object(
  {
    approved: Type.Optional(
      Type.Boolean({ description: 'Required. True = approve; false = reject' }),
    ),
  },
  { ref: 'ApproveRolloutRequest', description: 'The request object used by `ApproveRollout`.' },
)

export type ApproveRolloutRequest = Static<typeof ApproveRolloutRequestSchema>

export const ApproveRolloutResponseSchema = Type.Object(
  {},
  { ref: 'ApproveRolloutResponse', description: 'The response object from `ApproveRollout`.' },
)

export type ApproveRolloutResponse = Static<typeof ApproveRolloutResponseSchema>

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

export const BuildArtifactSchema = Type.Object(
  {
    image: Type.Optional(Type.String({ description: 'Image name in Skaffold configuration.' })),
    tag: Type.Optional(
      Type.String({
        description:
          'Image tag to use. This will generally be the full path to an image, such as "gcr.io/my-project/busybox:1.2.3" or "gcr.io/my-project/busybox@sha256:abc123".',
      }),
    ),
  },
  {
    ref: 'BuildArtifact',
    description: 'Description of an a image to use during Skaffold rendering.',
  },
)

export type BuildArtifact = Static<typeof BuildArtifactSchema>

export const CanaryDeploymentSchema = Type.Object(
  {
    percentages: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Required. The percentage based deployments that will occur as a part of a `Rollout`. List is expected in ascending order and each integer n is 0 <= n < 100.',
      }),
    ),
    verify: Type.Optional(
      Type.Boolean({
        description: 'Whether to run verify tests after each percentage deployment.',
      }),
    ),
  },
  {
    ref: 'CanaryDeployment',
    description: 'CanaryDeployment represents the canary deployment configuration',
  },
)

export type CanaryDeployment = Static<typeof CanaryDeploymentSchema>

export const PhaseConfigSchema = Type.Object(
  {
    percentage: Type.Optional(
      Type.Integer({ description: 'Required. Percentage deployment for the phase.' }),
    ),
    phaseId: Type.Optional(
      Type.String({
        description:
          'Required. The ID to assign to the `Rollout` phase. This value must consist of lower-case letters, numbers, and hyphens, start with a letter and end with a letter or a number, and have a max length of 63 characters. In other words, it must match the following regex: `^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$`.',
      }),
    ),
    profiles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Skaffold profiles to use when rendering the manifest for this phase. These are in addition to the profiles list specified in the `DeliveryPipeline` stage.',
      }),
    ),
    verify: Type.Optional(
      Type.Boolean({ description: 'Whether to run verify tests after the deployment.' }),
    ),
  },
  {
    ref: 'PhaseConfig',
    description:
      'PhaseConfig represents the configuration for a phase in the custom canary deployment.',
  },
)

export type PhaseConfig = Static<typeof PhaseConfigSchema>

export const CustomCanaryDeploymentSchema = Type.Object(
  {
    phaseConfigs: Type.Optional(
      Type.Array(PhaseConfigSchema, {
        description:
          'Required. Configuration for each phase in the canary deployment in the order executed.',
      }),
    ),
  },
  {
    ref: 'CustomCanaryDeployment',
    description: 'CustomCanaryDeployment represents the custom canary deployment configuration.',
  },
)

export type CustomCanaryDeployment = Static<typeof CustomCanaryDeploymentSchema>

export const CloudRunConfigSchema = Type.Object(
  {
    automaticTrafficControl: Type.Optional(
      Type.Boolean({
        description:
          "Whether Cloud Deploy should update the traffic stanza in a Cloud Run Service on the user's behalf to facilitate traffic splitting. This is required to be true for CanaryDeployments, but optional for CustomCanaryDeployments.",
      }),
    ),
  },
  {
    ref: 'CloudRunConfig',
    description: 'CloudRunConfig contains the Cloud Run runtime configuration.',
  },
)

export type CloudRunConfig = Static<typeof CloudRunConfigSchema>

export const GatewayServiceMeshSchema = Type.Object(
  {
    deployment: Type.Optional(
      Type.String({
        description:
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified HTTPRoute and Service.',
      }),
    ),
    httpRoute: Type.Optional(
      Type.String({ description: 'Required. Name of the Gateway API HTTPRoute.' }),
    ),
    service: Type.Optional(
      Type.String({ description: 'Required. Name of the Kubernetes Service.' }),
    ),
  },
  {
    ref: 'GatewayServiceMesh',
    description: 'Information about the Kubernetes Gateway API service mesh configuration.',
  },
)

export type GatewayServiceMesh = Static<typeof GatewayServiceMeshSchema>

export const ServiceNetworkingSchema = Type.Object(
  {
    deployment: Type.Optional(
      Type.String({
        description:
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified Service.',
      }),
    ),
    service: Type.Optional(
      Type.String({ description: 'Required. Name of the Kubernetes Service.' }),
    ),
  },
  {
    ref: 'ServiceNetworking',
    description: 'Information about the Kubernetes Service networking configuration.',
  },
)

export type ServiceNetworking = Static<typeof ServiceNetworkingSchema>

export const KubernetesConfigSchema = Type.Object(
  {
    gatewayServiceMesh: Type.Optional(GatewayServiceMeshSchema),
    serviceNetworking: Type.Optional(ServiceNetworkingSchema),
  },
  {
    ref: 'KubernetesConfig',
    description: 'KubernetesConfig contains the Kubernetes runtime configuration.',
  },
)

export type KubernetesConfig = Static<typeof KubernetesConfigSchema>

export const RuntimeConfigSchema = Type.Object(
  {
    cloudRun: Type.Optional(CloudRunConfigSchema),
    kubernetes: Type.Optional(KubernetesConfigSchema),
  },
  {
    ref: 'RuntimeConfig',
    description:
      'RuntimeConfig contains the runtime specific configurations for a deployment strategy.',
  },
)

export type RuntimeConfig = Static<typeof RuntimeConfigSchema>

export const CanarySchema = Type.Object(
  {
    canaryDeployment: Type.Optional(CanaryDeploymentSchema),
    customCanaryDeployment: Type.Optional(CustomCanaryDeploymentSchema),
    runtimeConfig: Type.Optional(RuntimeConfigSchema),
  },
  { ref: 'Canary', description: 'Canary represents the canary deployment strategy.' },
)

export type Canary = Static<typeof CanarySchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CancelRolloutRequestSchema = Type.Object(
  {},
  { ref: 'CancelRolloutRequest', description: 'The request object used by `CancelRollout`.' },
)

export type CancelRolloutRequest = Static<typeof CancelRolloutRequestSchema>

export const CancelRolloutResponseSchema = Type.Object(
  {},
  { ref: 'CancelRolloutResponse', description: 'The response object from `CancelRollout`.' },
)

export type CancelRolloutResponse = Static<typeof CancelRolloutResponseSchema>

export const CreateChildRolloutJobSchema = Type.Object(
  {},
  { ref: 'CreateChildRolloutJob', description: 'A createChildRollout Job.' },
)

export type CreateChildRolloutJob = Static<typeof CreateChildRolloutJobSchema>

export const DeployJobSchema = Type.Object({}, { ref: 'DeployJob', description: 'A deploy Job.' })

export type DeployJob = Static<typeof DeployJobSchema>

export const VerifyJobSchema = Type.Object({}, { ref: 'VerifyJob', description: 'A verify Job.' })

export type VerifyJob = Static<typeof VerifyJobSchema>

export const JobSchema = Type.Object(
  {
    advanceChildRolloutJob: Type.Optional(AdvanceChildRolloutJobSchema),
    createChildRolloutJob: Type.Optional(CreateChildRolloutJobSchema),
    deployJob: Type.Optional(DeployJobSchema),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the Job.', readOnly: true }),
    ),
    jobRun: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the `JobRun` responsible for the most recent invocation of this Job.',
        readOnly: true,
      }),
    ),
    skipMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information on why the Job was skipped, if available.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('DISABLED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('ABORTED'),
          Type.Literal('SKIPPED'),
          Type.Literal('IGNORED'),
        ],
        { description: 'Output only. The current state of the Job.', readOnly: true },
      ),
    ),
    verifyJob: Type.Optional(VerifyJobSchema),
  },
  { ref: 'Job', description: 'Job represents an operation for a `Rollout`.' },
)

export type Job = Static<typeof JobSchema>

export const ChildRolloutJobsSchema = Type.Object(
  {
    advanceRolloutJobs: Type.Optional(
      Type.Array(JobSchema, {
        description: 'Output only. List of AdvanceChildRolloutJobs',
        readOnly: true,
      }),
    ),
    createRolloutJobs: Type.Optional(
      Type.Array(JobSchema, {
        description: 'Output only. List of CreateChildRolloutJobs',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ChildRolloutJobs', description: 'ChildRollouts job composition' },
)

export type ChildRolloutJobs = Static<typeof ChildRolloutJobsSchema>

export const CloudRunLocationSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'Required. The location for the Cloud Run Service. Format must be `projects/{project}/locations/{location}`.',
      }),
    ),
  },
  {
    ref: 'CloudRunLocation',
    description: 'Information specifying where to deploy a Cloud Run Service.',
  },
)

export type CloudRunLocation = Static<typeof CloudRunLocationSchema>

export const CloudRunMetadataSchema = Type.Object(
  {
    revision: Type.Optional(
      Type.String({
        description: 'Output only. The Cloud Run Revision id associated with a `Rollout`.',
        readOnly: true,
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the Cloud Run Service that is associated with a `Rollout`. Format is projects/{project}/locations/{location}/services/{service}.',
        readOnly: true,
      }),
    ),
    serviceUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The Cloud Run Service urls that are associated with a `Rollout`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CloudRunMetadata',
    description: 'CloudRunMetadata contains information from a Cloud Run deployment.',
  },
)

export type CloudRunMetadata = Static<typeof CloudRunMetadataSchema>

export const CloudRunRenderMetadataSchema = Type.Object(
  {
    service: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the Cloud Run Service in the rendered manifest. Format is projects/{project}/locations/{location}/services/{service}.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CloudRunRenderMetadata',
    description:
      'CloudRunRenderMetadata contains Cloud Run information associated with a `Release` render.',
  },
)

export type CloudRunRenderMetadata = Static<typeof CloudRunRenderMetadataSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const SkaffoldVersionSchema = Type.Object(
  {
    maintenanceModeTime: Type.Optional(
      Type.String({
        description: 'The time at which this version of skaffold will enter maintenance mode.',
      }),
    ),
    supportEndDate: Type.Optional(DateSchema),
    supportExpirationTime: Type.Optional(
      Type.String({
        description: 'The time at which this version of skaffold will no longer be supported.',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'Release version number. For example, "1.20.3".' }),
    ),
  },
  { ref: 'SkaffoldVersion', description: 'Details of a supported Skaffold version.' },
)

export type SkaffoldVersion = Static<typeof SkaffoldVersionSchema>

export const ConfigSchema = Type.Object(
  {
    defaultSkaffoldVersion: Type.Optional(
      Type.String({
        description:
          'Default Skaffold version that is assigned when a Release is created without specifying a Skaffold version.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the configuration.' })),
    supportedVersions: Type.Optional(
      Type.Array(SkaffoldVersionSchema, { description: 'All supported versions of Skaffold.' }),
    ),
  },
  { ref: 'Config', description: 'Service-wide configuration.' },
)

export type Config = Static<typeof ConfigSchema>

export const CreateChildRolloutJobRunSchema = Type.Object(
  {
    rollout: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      }),
    ),
    rolloutPhaseId: Type.Optional(
      Type.String({
        description: 'Output only. The ID of the childRollout Phase initiated by this JobRun.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CreateChildRolloutJobRun',
    description:
      'CreateChildRolloutJobRun contains information specific to a createChildRollout `JobRun`.',
  },
)

export type CreateChildRolloutJobRun = Static<typeof CreateChildRolloutJobRunSchema>

export const DefaultPoolSchema = Type.Object(
  {
    artifactStorage: Type.Optional(
      Type.String({
        description:
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
      }),
    ),
  },
  { ref: 'DefaultPool', description: 'Execution using the default Cloud Build pool.' },
)

export type DefaultPool = Static<typeof DefaultPoolSchema>

export const PipelineReadyConditionSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Boolean({
        description:
          'True if the Pipeline is in a valid state. Otherwise at least one condition in `PipelineCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Pipeline.',
      }),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Last time the condition was updated.' })),
  },
  {
    ref: 'PipelineReadyCondition',
    description: 'PipelineReadyCondition contains information around the status of the Pipeline.',
  },
)

export type PipelineReadyCondition = Static<typeof PipelineReadyConditionSchema>

export const TargetsPresentConditionSchema = Type.Object(
  {
    missingTargets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of Target names that do not exist. For example, projects/{project_id}/locations/{location_name}/targets/{target_name}.',
      }),
    ),
    status: Type.Optional(
      Type.Boolean({ description: "True if there aren't any missing Targets." }),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Last time the condition was updated.' })),
  },
  {
    ref: 'TargetsPresentCondition',
    description:
      'TargetsPresentCondition contains information on any Targets defined in the Delivery Pipeline that do not actually exist.',
  },
)

export type TargetsPresentCondition = Static<typeof TargetsPresentConditionSchema>

export const TargetsTypeConditionSchema = Type.Object(
  {
    errorDetails: Type.Optional(Type.String({ description: 'Human readable error message.' })),
    status: Type.Optional(
      Type.Boolean({
        description:
          'True if the targets are all a comparable type. For example this is true if all targets are GKE clusters. This is false if some targets are Cloud Run targets and others are GKE clusters.',
      }),
    ),
  },
  {
    ref: 'TargetsTypeCondition',
    description:
      'TargetsTypeCondition contains information on whether the Targets defined in the Delivery Pipeline are of the same type.',
  },
)

export type TargetsTypeCondition = Static<typeof TargetsTypeConditionSchema>

export const PipelineConditionSchema = Type.Object(
  {
    pipelineReadyCondition: Type.Optional(PipelineReadyConditionSchema),
    targetsPresentCondition: Type.Optional(TargetsPresentConditionSchema),
    targetsTypeCondition: Type.Optional(TargetsTypeConditionSchema),
  },
  {
    ref: 'PipelineCondition',
    description: 'PipelineCondition contains all conditions relevant to a Delivery Pipeline.',
  },
)

export type PipelineCondition = Static<typeof PipelineConditionSchema>

export const StandardSchema = Type.Object(
  { verify: Type.Optional(Type.Boolean({ description: 'Whether to verify a deployment.' })) },
  { ref: 'Standard', description: 'Standard represents the standard deployment strategy.' },
)

export type Standard = Static<typeof StandardSchema>

export const StrategySchema = Type.Object(
  { canary: Type.Optional(CanarySchema), standard: Type.Optional(StandardSchema) },
  { ref: 'Strategy', description: 'Strategy contains deployment strategy information.' },
)

export type Strategy = Static<typeof StrategySchema>

export const StageSchema = Type.Object(
  {
    profiles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Skaffold profiles to use when rendering the manifest for this stage's `Target`.",
      }),
    ),
    strategy: Type.Optional(StrategySchema),
    targetId: Type.Optional(
      Type.String({
        description:
          'The target_id to which this stage points. This field refers exclusively to the last segment of a target name. For example, this field would just be `my-target` (rather than `projects/project/locations/location/targets/my-target`). The location of the `Target` is inferred to be the same as the location of the `DeliveryPipeline` that contains this `Stage`.',
      }),
    ),
  },
  { ref: 'Stage', description: 'Stage specifies a location to which to deploy.' },
)

export type Stage = Static<typeof StageSchema>

export const SerialPipelineSchema = Type.Object(
  {
    stages: Type.Optional(
      Type.Array(StageSchema, {
        description:
          'Each stage specifies configuration for a `Target`. The ordering of this list defines the promotion flow.',
      }),
    ),
  },
  {
    ref: 'SerialPipeline',
    description: 'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
  },
)

export type SerialPipeline = Static<typeof SerialPipelineSchema>

export const DeliveryPipelineSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
      }),
    ),
    condition: Type.Optional(PipelineConditionSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the pipeline was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the `DeliveryPipeline`. Max length is 255 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
      }),
    ),
    serialPipeline: Type.Optional(SerialPipelineSchema),
    suspended: Type.Optional(
      Type.Boolean({
        description:
          'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. Unique identifier of the `DeliveryPipeline`.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Most recent time at which the pipeline was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DeliveryPipeline',
    description:
      'A `DeliveryPipeline` resource in the Google Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress.',
  },
)

export type DeliveryPipeline = Static<typeof DeliveryPipelineSchema>

export const DeliveryPipelineNotificationEventSchema = Type.Object(
  {
    deliveryPipeline: Type.Optional(
      Type.String({ description: 'The name of the `Delivery Pipeline`.' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_PUBSUB_NOTIFICATION_FAILURE'),
          Type.Literal('TYPE_RENDER_STATUES_CHANGE'),
        ],
        { description: 'Type of this notification, e.g. for a Pub/Sub failure.' },
      ),
    ),
  },
  {
    ref: 'DeliveryPipelineNotificationEvent',
    description:
      'Payload proto for "clouddeploy.googleapis.com/deliverypipeline_notification" Platform Log event that describes the failure to send delivery pipeline status change Pub/Sub notification.',
  },
)

export type DeliveryPipelineNotificationEvent = Static<
  typeof DeliveryPipelineNotificationEventSchema
>

export const DeployJobRunMetadataSchema = Type.Object(
  { cloudRun: Type.Optional(CloudRunMetadataSchema) },
  {
    ref: 'DeployJobRunMetadata',
    description:
      'DeployJobRunMetadata surfaces information associated with a `DeployJobRun` to the user.',
  },
)

export type DeployJobRunMetadata = Static<typeof DeployJobRunMetadataSchema>

export const DeployJobRunSchema = Type.Object(
  {
    build: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy. Format is projects/{project}/locations/{location}/builds/{build}.',
        readOnly: true,
      }),
    ),
    failureCause: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_CAUSE_UNSPECIFIED'),
          Type.Literal('CLOUD_BUILD_UNAVAILABLE'),
          Type.Literal('EXECUTION_FAILED'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('MISSING_RESOURCES_FOR_CANARY'),
          Type.Literal('CLOUD_BUILD_REQUEST_FAILED'),
        ],
        {
          description:
            'Output only. The reason the deploy failed. This will always be unspecified while the deploy is in progress or if it succeeded.',
          readOnly: true,
        },
      ),
    ),
    failureMessage: Type.Optional(
      Type.String({
        description: 'Output only. Additional information about the deploy failure, if available.',
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(DeployJobRunMetadataSchema),
  },
  {
    ref: 'DeployJobRun',
    description: 'DeployJobRun contains information specific to a deploy `JobRun`.',
  },
)

export type DeployJobRun = Static<typeof DeployJobRunSchema>

export const DeploymentJobsSchema = Type.Object(
  { deployJob: Type.Optional(JobSchema), verifyJob: Type.Optional(JobSchema) },
  { ref: 'DeploymentJobs', description: 'Deployment job composition.' },
)

export type DeploymentJobs = Static<typeof DeploymentJobsSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const PrivatePoolSchema = Type.Object(
  {
    artifactStorage: Type.Optional(
      Type.String({
        description:
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
      }),
    ),
    workerPool: Type.Optional(
      Type.String({
        description:
          'Required. Resource name of the Cloud Build worker pool to use. The format is `projects/{project}/locations/{location}/workerPools/{pool}`.',
      }),
    ),
  },
  { ref: 'PrivatePool', description: 'Execution using a private Cloud Build pool.' },
)

export type PrivatePool = Static<typeof PrivatePoolSchema>

export const ExecutionConfigSchema = Type.Object(
  {
    artifactStorage: Type.Optional(
      Type.String({
        description:
          'Optional. Cloud Storage location in which to store execution outputs. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      }),
    ),
    defaultPool: Type.Optional(DefaultPoolSchema),
    executionTimeout: Type.Optional(
      Type.String({
        description:
          'Optional. Execution timeout for a Cloud Build Execution. This must be between 10m and 24h in seconds format. If unspecified, a default timeout of 1h is used.',
      }),
    ),
    privatePool: Type.Optional(PrivatePoolSchema),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) is used.',
      }),
    ),
    usages: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('EXECUTION_ENVIRONMENT_USAGE_UNSPECIFIED'),
          Type.Literal('RENDER'),
          Type.Literal('DEPLOY'),
          Type.Literal('VERIFY'),
        ]),
        { description: 'Required. Usages when this configuration should be applied.' },
      ),
    ),
    workerPool: Type.Optional(
      Type.String({
        description:
          'Optional. The resource name of the `WorkerPool`, with the format `projects/{project}/locations/{location}/workerPools/{worker_pool}`. If this optional field is unspecified, the default Cloud Build pool will be used.',
      }),
    ),
  },
  {
    ref: 'ExecutionConfig',
    description: 'Configuration of the environment to use when calling Skaffold.',
  },
)

export type ExecutionConfig = Static<typeof ExecutionConfigSchema>

export const GkeClusterSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.String({
        description:
          'Information specifying a GKE Cluster. Format is `projects/{project_id}/locations/{location_id}/clusters/{cluster_id}.',
      }),
    ),
    internalIp: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, `cluster` is accessed using the private IP address of the control plane endpoint. Otherwise, the default IP address of the control plane endpoint is used. The default IP address is the private IP address for clusters with private control-plane endpoints and the public IP address otherwise. Only specify this option when `cluster` is a [private GKE cluster](https://cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept).',
      }),
    ),
  },
  { ref: 'GkeCluster', description: 'Information specifying a GKE Cluster.' },
)

export type GkeCluster = Static<typeof GkeClusterSchema>

export const IgnoreJobRequestSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.String({ description: 'Required. The job ID for the Job to ignore.' }),
    ),
    phaseId: Type.Optional(
      Type.String({ description: 'Required. The phase ID the Job to ignore belongs to.' }),
    ),
  },
  { ref: 'IgnoreJobRequest', description: 'The request object used by `IgnoreJob`.' },
)

export type IgnoreJobRequest = Static<typeof IgnoreJobRequestSchema>

export const IgnoreJobResponseSchema = Type.Object(
  {},
  { ref: 'IgnoreJobResponse', description: 'The response object from `IgnoreJob`.' },
)

export type IgnoreJobResponse = Static<typeof IgnoreJobResponseSchema>

export const VerifyJobRunSchema = Type.Object(
  {
    artifactUri: Type.Optional(
      Type.String({
        description:
          'Output only. URI of a directory containing the verify artifacts. This contains the Skaffold event log.',
        readOnly: true,
      }),
    ),
    build: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to verify. Format is projects/{project}/locations/{location}/builds/{build}.',
        readOnly: true,
      }),
    ),
    eventLogPath: Type.Optional(
      Type.String({
        description:
          'Output only. File path of the Skaffold event log relative to the artifact URI.',
        readOnly: true,
      }),
    ),
    failureCause: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_CAUSE_UNSPECIFIED'),
          Type.Literal('CLOUD_BUILD_UNAVAILABLE'),
          Type.Literal('EXECUTION_FAILED'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('VERIFICATION_CONFIG_NOT_FOUND'),
          Type.Literal('CLOUD_BUILD_REQUEST_FAILED'),
        ],
        {
          description:
            'Output only. The reason the verify failed. This will always be unspecified while the verify is in progress or if it succeeded.',
          readOnly: true,
        },
      ),
    ),
    failureMessage: Type.Optional(
      Type.String({
        description: 'Output only. Additional information about the verify failure, if available.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VerifyJobRun',
    description: 'VerifyJobRun contains information specific to a verify `JobRun`.',
  },
)

export type VerifyJobRun = Static<typeof VerifyJobRunSchema>

export const JobRunSchema = Type.Object(
  {
    advanceChildRolloutJobRun: Type.Optional(AdvanceChildRolloutJobRunSchema),
    createChildRolloutJobRun: Type.Optional(CreateChildRolloutJobRunSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `JobRun` was created.',
        readOnly: true,
      }),
    ),
    deployJobRun: Type.Optional(DeployJobRunSchema),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `JobRun` ended.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        readOnly: true,
      }),
    ),
    jobId: Type.Optional(
      Type.String({
        description: 'Output only. ID of the `Rollout` job this `JobRun` corresponds to.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. Name of the `JobRun`. Format is projects/{project}/locations/{location}/ deliveryPipelines/{deliveryPipeline}/releases/{releases}/rollouts/ {rollouts}/jobRuns/{uuid}.',
      }),
    ),
    phaseId: Type.Optional(
      Type.String({
        description: 'Output only. ID of the `Rollout` phase this `JobRun` belongs in.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `JobRun` was started.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('TERMINATING'),
          Type.Literal('TERMINATED'),
        ],
        { description: 'Output only. The current state of the `JobRun`.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. Unique identifier of the `JobRun`.',
        readOnly: true,
      }),
    ),
    verifyJobRun: Type.Optional(VerifyJobRunSchema),
  },
  {
    ref: 'JobRun',
    description:
      'A `JobRun` resource in the Google Cloud Deploy API. A `JobRun` contains information of a single `Rollout` job evaluation.',
  },
)

export type JobRun = Static<typeof JobRunSchema>

export const JobRunNotificationEventSchema = Type.Object(
  {
    jobRun: Type.Optional(Type.String({ description: 'The name of the `JobRun`.' })),
    message: Type.Optional(
      Type.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    pipelineUid: Type.Optional(
      Type.String({ description: 'Unique identifier of the `DeliveryPipeline`.' }),
    ),
    releaseUid: Type.Optional(Type.String({ description: 'Unique identifier of the `Release`.' })),
    rolloutUid: Type.Optional(Type.String({ description: 'Unique identifier of the `Rollout`.' })),
    targetId: Type.Optional(Type.String({ description: 'ID of the `Target`.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_PUBSUB_NOTIFICATION_FAILURE'),
          Type.Literal('TYPE_RENDER_STATUES_CHANGE'),
        ],
        { description: 'Type of this notification, e.g. for a Pub/Sub failure.' },
      ),
    ),
  },
  {
    ref: 'JobRunNotificationEvent',
    description:
      'Payload proto for "clouddeploy.googleapis.com/jobrun_notification" Platform Log event that describes the failure to send JobRun resource update Pub/Sub notification.',
  },
)

export type JobRunNotificationEvent = Static<typeof JobRunNotificationEventSchema>

export const ListDeliveryPipelinesResponseSchema = Type.Object(
  {
    deliveryPipelines: Type.Optional(
      Type.Array(DeliveryPipelineSchema, { description: 'The `DeliveryPipeline` objects.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListDeliveryPipelinesResponse',
    description: 'The response object from `ListDeliveryPipelines`.',
  },
)

export type ListDeliveryPipelinesResponse = Static<typeof ListDeliveryPipelinesResponseSchema>

export const ListJobRunsResponseSchema = Type.Object(
  {
    jobRuns: Type.Optional(Type.Array(JobRunSchema, { description: 'The `JobRun` objects.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached' }),
    ),
  },
  {
    ref: 'ListJobRunsResponse',
    description: 'ListJobRunsResponse is the response object returned by `ListJobRuns`.',
  },
)

export type ListJobRunsResponse = Static<typeof ListJobRunsResponseSchema>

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

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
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

export const ReleaseReadyConditionSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Boolean({
        description:
          'True if the Release is in a valid state. Otherwise at least one condition in `ReleaseCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Release.',
      }),
    ),
  },
  {
    ref: 'ReleaseReadyCondition',
    description:
      'ReleaseReadyCondition contains information around the status of the Release. If a release is not ready, you cannot create a rollout with the release.',
  },
)

export type ReleaseReadyCondition = Static<typeof ReleaseReadyConditionSchema>

export const SkaffoldSupportedConditionSchema = Type.Object(
  {
    maintenanceModeTime: Type.Optional(
      Type.String({
        description:
          "The time at which this release's version of skaffold will enter maintenance mode.",
      }),
    ),
    skaffoldSupportState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SKAFFOLD_SUPPORT_STATE_UNSPECIFIED'),
          Type.Literal('SKAFFOLD_SUPPORT_STATE_SUPPORTED'),
          Type.Literal('SKAFFOLD_SUPPORT_STATE_MAINTENANCE_MODE'),
          Type.Literal('SKAFFOLD_SUPPORT_STATE_UNSUPPORTED'),
        ],
        { description: "The skaffold support state for this release's version of skaffold." },
      ),
    ),
    status: Type.Optional(
      Type.Boolean({
        description: 'True if the version of skaffold used by this release is supported.',
      }),
    ),
    supportExpirationTime: Type.Optional(
      Type.String({
        description:
          "The time at which this release's version of skaffold will no longer be supported.",
      }),
    ),
  },
  {
    ref: 'SkaffoldSupportedCondition',
    description:
      "SkaffoldSupportedCondition contains information about when support for the release's version of skaffold ends.",
  },
)

export type SkaffoldSupportedCondition = Static<typeof SkaffoldSupportedConditionSchema>

export const ReleaseConditionSchema = Type.Object(
  {
    releaseReadyCondition: Type.Optional(ReleaseReadyConditionSchema),
    skaffoldSupportedCondition: Type.Optional(SkaffoldSupportedConditionSchema),
  },
  {
    ref: 'ReleaseCondition',
    description: 'ReleaseCondition contains all conditions relevant to a Release.',
  },
)

export type ReleaseCondition = Static<typeof ReleaseConditionSchema>

export const PhaseArtifactSchema = Type.Object(
  {
    manifestPath: Type.Optional(
      Type.String({
        description: 'Output only. File path of the rendered manifest relative to the URI.',
        readOnly: true,
      }),
    ),
    skaffoldConfigPath: Type.Optional(
      Type.String({
        description:
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PhaseArtifact',
    description: 'Contains the paths to the artifacts, relative to the URI, for a phase.',
  },
)

export type PhaseArtifact = Static<typeof PhaseArtifactSchema>

export const TargetArtifactSchema = Type.Object(
  {
    artifactUri: Type.Optional(
      Type.String({
        description:
          'Output only. URI of a directory containing the artifacts. This contains deployment configuration used by Skaffold during a rollout, and all paths are relative to this location.',
        readOnly: true,
      }),
    ),
    manifestPath: Type.Optional(
      Type.String({
        description: 'Output only. File path of the rendered manifest relative to the URI.',
        readOnly: true,
      }),
    ),
    phaseArtifacts: Type.Optional(
      Type.Record(Type.String(), PhaseArtifactSchema, {
        description: 'Output only. Map from the phase ID to the phase artifacts for the `Target`.',
        readOnly: true,
      }),
    ),
    skaffoldConfigPath: Type.Optional(
      Type.String({
        description:
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'TargetArtifact', description: 'The artifacts produced by a target render operation.' },
)

export type TargetArtifact = Static<typeof TargetArtifactSchema>

export const RenderMetadataSchema = Type.Object(
  { cloudRun: Type.Optional(CloudRunRenderMetadataSchema) },
  {
    ref: 'RenderMetadata',
    description: 'RenderMetadata includes information associated with a `Release` render.',
  },
)

export type RenderMetadata = Static<typeof RenderMetadataSchema>

export const TargetRenderSchema = Type.Object(
  {
    failureCause: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_CAUSE_UNSPECIFIED'),
          Type.Literal('CLOUD_BUILD_UNAVAILABLE'),
          Type.Literal('EXECUTION_FAILED'),
          Type.Literal('CLOUD_BUILD_REQUEST_FAILED'),
        ],
        {
          description:
            'Output only. Reason this render failed. This will always be unspecified while the render in progress.',
          readOnly: true,
        },
      ),
    ),
    failureMessage: Type.Optional(
      Type.String({
        description: 'Output only. Additional information about the render failure, if available.',
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(RenderMetadataSchema),
    renderingBuild: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to render the manifest for this target. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        readOnly: true,
      }),
    ),
    renderingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGET_RENDER_STATE_UNSPECIFIED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('IN_PROGRESS'),
        ],
        {
          description: 'Output only. Current state of the render operation for this Target.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'TargetRender', description: 'Details of rendering for a single target.' },
)

export type TargetRender = Static<typeof TargetRenderSchema>

export const MultiTargetSchema = Type.Object(
  {
    targetIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. The target_ids of this multiTarget.' }),
    ),
  },
  { ref: 'MultiTarget', description: 'Information specifying a multiTarget.' },
)

export type MultiTarget = Static<typeof MultiTargetSchema>

export const TargetSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      }),
    ),
    anthosCluster: Type.Optional(AnthosClusterSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `Target` was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Optional. Description of the `Target`. Max length is 255 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    executionConfigs: Type.Optional(
      Type.Array(ExecutionConfigSchema, {
        description:
          'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
      }),
    ),
    gke: Type.Optional(GkeClusterSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    multiTarget: Type.Optional(MultiTargetSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
      }),
    ),
    requireApproval: Type.Optional(
      Type.Boolean({ description: 'Optional. Whether or not the `Target` requires approval.' }),
    ),
    run: Type.Optional(CloudRunLocationSchema),
    targetId: Type.Optional(
      Type.String({ description: 'Output only. Resource id of the `Target`.', readOnly: true }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. Unique identifier of the `Target`.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Most recent time at which the `Target` was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Target',
    description:
      'A `Target` resource in the Google Cloud Deploy API. A `Target` defines a location to which a Skaffold configuration can be deployed.',
  },
)

export type Target = Static<typeof TargetSchema>

export const ReleaseSchema = Type.Object(
  {
    abandoned: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether this is an abandoned release.',
        readOnly: true,
      }),
    ),
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      }),
    ),
    buildArtifacts: Type.Optional(
      Type.Array(BuildArtifactSchema, {
        description: 'List of artifacts to pass through to Skaffold command.',
      }),
    ),
    condition: Type.Optional(ReleaseConditionSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `Release` was created.',
        readOnly: true,
      }),
    ),
    deliveryPipelineSnapshot: Type.Optional(DeliveryPipelineSchema),
    description: Type.Optional(
      Type.String({ description: 'Description of the `Release`. Max length is 255 characters.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
      }),
    ),
    renderEndTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the render completed.',
        readOnly: true,
      }),
    ),
    renderStartTime: Type.Optional(
      Type.String({ description: 'Output only. Time at which the render began.', readOnly: true }),
    ),
    renderState: Type.Optional(
      Type.Union(
        [
          Type.Literal('RENDER_STATE_UNSPECIFIED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('IN_PROGRESS'),
        ],
        { description: 'Output only. Current state of the render operation.', readOnly: true },
      ),
    ),
    skaffoldConfigPath: Type.Optional(
      Type.String({ description: 'Filepath of the Skaffold config inside of the config URI.' }),
    ),
    skaffoldConfigUri: Type.Optional(
      Type.String({
        description: 'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
      }),
    ),
    skaffoldVersion: Type.Optional(
      Type.String({
        description:
          'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
      }),
    ),
    targetArtifacts: Type.Optional(
      Type.Record(Type.String(), TargetArtifactSchema, {
        description:
          'Output only. Map from target ID to the target artifacts created during the render operation.',
        readOnly: true,
      }),
    ),
    targetRenders: Type.Optional(
      Type.Record(Type.String(), TargetRenderSchema, {
        description:
          'Output only. Map from target ID to details of the render operation for that target.',
        readOnly: true,
      }),
    ),
    targetSnapshots: Type.Optional(
      Type.Array(TargetSchema, {
        description: 'Output only. Snapshot of the targets taken at release creation time.',
        readOnly: true,
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. Unique identifier of the `Release`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Release',
    description:
      'A `Release` resource in the Google Cloud Deploy API. A `Release` defines a specific Skaffold configuration instance that can be deployed.',
  },
)

export type Release = Static<typeof ReleaseSchema>

export const ListReleasesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releases: Type.Optional(Type.Array(ReleaseSchema, { description: 'The `Release` objects.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListReleasesResponse', description: 'The response object from `ListReleases`.' },
)

export type ListReleasesResponse = Static<typeof ListReleasesResponseSchema>

export const MetadataSchema = Type.Object(
  { cloudRun: Type.Optional(CloudRunMetadataSchema) },
  { ref: 'Metadata', description: 'Metadata includes information associated with a `Rollout`.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const PhaseSchema = Type.Object(
  {
    childRolloutJobs: Type.Optional(ChildRolloutJobsSchema),
    deploymentJobs: Type.Optional(DeploymentJobsSchema),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the Phase.', readOnly: true }),
    ),
    skipMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information on why the Phase was skipped, if available.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('ABORTED'),
          Type.Literal('SKIPPED'),
        ],
        { description: 'Output only. Current state of the Phase.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'Phase',
    description:
      'Phase represents a collection of jobs that are logically grouped together for a `Rollout`.',
  },
)

export type Phase = Static<typeof PhaseSchema>

export const RolloutSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      }),
    ),
    approvalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVAL_STATE_UNSPECIFIED'),
          Type.Literal('NEEDS_APPROVAL'),
          Type.Literal('DOES_NOT_NEED_APPROVAL'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
        ],
        { description: 'Output only. Approval state of the `Rollout`.', readOnly: true },
      ),
    ),
    approveTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `Rollout` was approved.',
        readOnly: true,
      }),
    ),
    controllerRollout: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `Rollout` was created.',
        readOnly: true,
      }),
    ),
    deployEndTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `Rollout` finished deploying.',
        readOnly: true,
      }),
    ),
    deployFailureCause: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_CAUSE_UNSPECIFIED'),
          Type.Literal('CLOUD_BUILD_UNAVAILABLE'),
          Type.Literal('EXECUTION_FAILED'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('RELEASE_FAILED'),
          Type.Literal('RELEASE_ABANDONED'),
          Type.Literal('VERIFICATION_CONFIG_NOT_FOUND'),
          Type.Literal('CLOUD_BUILD_REQUEST_FAILED'),
        ],
        {
          description:
            'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
          readOnly: true,
        },
      ),
    ),
    deployStartTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `Rollout` started deploying.',
        readOnly: true,
      }),
    ),
    deployingBuild: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Description of the `Rollout` for user purposes. Max length is 255 characters.',
      }),
    ),
    enqueueTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the `Rollout` was enqueued.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    failureReason: Type.Optional(
      Type.String({
        description: 'Output only. Additional information about the rollout failure, if available.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      }),
    ),
    phases: Type.Optional(
      Type.Array(PhaseSchema, {
        description: 'Output only. The phases that represent the workflows of this `Rollout`.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('PENDING_APPROVAL'),
          Type.Literal('APPROVAL_REJECTED'),
          Type.Literal('PENDING'),
          Type.Literal('PENDING_RELEASE'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('HALTED'),
        ],
        { description: 'Output only. Current state of the `Rollout`.', readOnly: true },
      ),
    ),
    targetId: Type.Optional(
      Type.String({
        description: 'Required. The ID of Target to which this `Rollout` is deploying.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. Unique identifier of the `Rollout`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Rollout',
    description:
      'A `Rollout` resource in the Google Cloud Deploy API. A `Rollout` contains information around a specific deployment to a `Target`.',
  },
)

export type Rollout = Static<typeof RolloutSchema>

export const ListRolloutsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    rollouts: Type.Optional(Type.Array(RolloutSchema, { description: 'The `Rollout` objects.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListRolloutsResponse',
    description: 'ListRolloutsResponse is the response object reutrned by `ListRollouts`.',
  },
)

export type ListRolloutsResponse = Static<typeof ListRolloutsResponseSchema>

export const ListTargetsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    targets: Type.Optional(Type.Array(TargetSchema, { description: 'The `Target` objects.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListTargetsResponse', description: 'The response object from `ListTargets`.' },
)

export type ListTargetsResponse = Static<typeof ListTargetsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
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
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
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

export const ReleaseNotificationEventSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    release: Type.Optional(Type.String({ description: 'The name of the `Release`.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_PUBSUB_NOTIFICATION_FAILURE'),
          Type.Literal('TYPE_RENDER_STATUES_CHANGE'),
        ],
        { description: 'Type of this notification, e.g. for a Pub/Sub failure.' },
      ),
    ),
  },
  {
    ref: 'ReleaseNotificationEvent',
    description:
      'Payload proto for "clouddeploy.googleapis.com/release_notification" Platform Log event that describes the failure to send release status change Pub/Sub notification.',
  },
)

export type ReleaseNotificationEvent = Static<typeof ReleaseNotificationEventSchema>

export const ReleaseRenderEventSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description:
          'Debug message for when a render transition occurs. Provides further details as rendering progresses through render states.',
      }),
    ),
    release: Type.Optional(Type.String({ description: 'The name of the `Release`.' })),
  },
  {
    ref: 'ReleaseRenderEvent',
    description:
      'Payload proto for "clouddeploy.googleapis.com/release_render" Platform Log event that describes the render status change.',
  },
)

export type ReleaseRenderEvent = Static<typeof ReleaseRenderEventSchema>

export const RetryJobRequestSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.String({ description: 'Required. The job ID for the Job to retry.' }),
    ),
    phaseId: Type.Optional(
      Type.String({ description: 'Required. The phase ID the Job to retry belongs to.' }),
    ),
  },
  {
    ref: 'RetryJobRequest',
    description: 'RetryJobRequest is the request object used by `RetryJob`.',
  },
)

export type RetryJobRequest = Static<typeof RetryJobRequestSchema>

export const RetryJobResponseSchema = Type.Object(
  {},
  { ref: 'RetryJobResponse', description: "The response object from 'RetryJob'." },
)

export type RetryJobResponse = Static<typeof RetryJobResponseSchema>

export const RolloutNotificationEventSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    pipelineUid: Type.Optional(
      Type.String({ description: 'Unique identifier of the `DeliveryPipeline`.' }),
    ),
    releaseUid: Type.Optional(Type.String({ description: 'Unique identifier of the `Release`.' })),
    rollout: Type.Optional(Type.String({ description: 'The name of the `Rollout`.' })),
    targetId: Type.Optional(
      Type.String({ description: 'ID of the `Target` that the rollout is deployed to.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_PUBSUB_NOTIFICATION_FAILURE'),
          Type.Literal('TYPE_RENDER_STATUES_CHANGE'),
        ],
        { description: 'Type of this notification, e.g. for a Pub/Sub failure.' },
      ),
    ),
  },
  {
    ref: 'RolloutNotificationEvent',
    description:
      'Payload proto for "clouddeploy.googleapis.com/rollout_notification" Platform Log event that describes the failure to send rollout status change Pub/Sub notification.',
  },
)

export type RolloutNotificationEvent = Static<typeof RolloutNotificationEventSchema>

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

export const TargetNotificationEventSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Debug message for when a notification fails to send.' }),
    ),
    target: Type.Optional(Type.String({ description: 'The name of the `Target`.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_PUBSUB_NOTIFICATION_FAILURE'),
          Type.Literal('TYPE_RENDER_STATUES_CHANGE'),
        ],
        { description: 'Type of this notification, e.g. for a Pub/Sub failure.' },
      ),
    ),
  },
  {
    ref: 'TargetNotificationEvent',
    description:
      'Payload proto for "clouddeploy.googleapis.com/target_notification" Platform Log event that describes the failure to send target status change Pub/Sub notification.',
  },
)

export type TargetNotificationEvent = Static<typeof TargetNotificationEventSchema>

export const TerminateJobRunRequestSchema = Type.Object(
  {},
  { ref: 'TerminateJobRunRequest', description: 'The request object used by `TerminateJobRun`.' },
)

export type TerminateJobRunRequest = Static<typeof TerminateJobRunRequestSchema>

export const TerminateJobRunResponseSchema = Type.Object(
  {},
  { ref: 'TerminateJobRunResponse', description: 'The response object from `TerminateJobRun`.' },
)

export type TerminateJobRunResponse = Static<typeof TerminateJobRunResponseSchema>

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
