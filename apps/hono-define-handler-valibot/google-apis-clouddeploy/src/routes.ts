import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AbandonReleaseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request object used by `AbandonRelease`.'),
)

export type AbandonReleaseRequest = v.InferOutput<typeof AbandonReleaseRequestSchema>

export const AbandonReleaseResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response object for `AbandonRelease`.'),
)

export type AbandonReleaseResponse = v.InferOutput<typeof AbandonReleaseResponseSchema>

export const AdvanceChildRolloutJobSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An advanceChildRollout Job.'),
)

export type AdvanceChildRolloutJob = v.InferOutput<typeof AdvanceChildRolloutJobSchema>

export const AdvanceChildRolloutJobRunSchema = v.pipe(
  v.partial(
    v.object({
      rollout: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rolloutPhaseId: v.pipe(
        v.string(),
        v.description("Output only. the ID of the ChildRollout's Phase."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'AdvanceChildRolloutJobRun contains information specific to a advanceChildRollout `JobRun`.',
  ),
)

export type AdvanceChildRolloutJobRun = v.InferOutput<typeof AdvanceChildRolloutJobRunSchema>

export const AdvanceRolloutRequestSchema = v.pipe(
  v.partial(
    v.object({
      phaseId: v.pipe(
        v.string(),
        v.description('Required. The phase ID to advance the `Rollout` to.'),
      ),
    }),
  ),
  v.description('The request object used by `AdvanceRollout`.'),
)

export type AdvanceRolloutRequest = v.InferOutput<typeof AdvanceRolloutRequestSchema>

export const AdvanceRolloutResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response object from `AdvanceRollout`.'),
)

export type AdvanceRolloutResponse = v.InferOutput<typeof AdvanceRolloutResponseSchema>

export const AnthosClusterSchema = v.pipe(
  v.partial(
    v.object({
      membership: v.pipe(
        v.string(),
        v.description(
          'Membership of the GKE Hub-registered cluster to which to apply the Skaffold configuration. Format is `projects/{project}/locations/{location}/memberships/{membership_name}`.',
        ),
      ),
    }),
  ),
  v.description('Information specifying an Anthos Cluster.'),
)

export type AnthosCluster = v.InferOutput<typeof AnthosClusterSchema>

export const ApproveRolloutRequestSchema = v.pipe(
  v.partial(
    v.object({
      approved: v.pipe(v.boolean(), v.description('Required. True = approve; false = reject')),
    }),
  ),
  v.description('The request object used by `ApproveRollout`.'),
)

export type ApproveRolloutRequest = v.InferOutput<typeof ApproveRolloutRequestSchema>

export const ApproveRolloutResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response object from `ApproveRollout`.'),
)

export type ApproveRolloutResponse = v.InferOutput<typeof ApproveRolloutResponseSchema>

export const AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const BuildArtifactSchema = v.pipe(
  v.partial(
    v.object({
      image: v.pipe(v.string(), v.description('Image name in Skaffold configuration.')),
      tag: v.pipe(
        v.string(),
        v.description(
          'Image tag to use. This will generally be the full path to an image, such as "gcr.io/my-project/busybox:1.2.3" or "gcr.io/my-project/busybox@sha256:abc123".',
        ),
      ),
    }),
  ),
  v.description('Description of an a image to use during Skaffold rendering.'),
)

export type BuildArtifact = v.InferOutput<typeof BuildArtifactSchema>

export const CanaryDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      percentages: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Required. The percentage based deployments that will occur as a part of a `Rollout`. List is expected in ascending order and each integer n is 0 <= n < 100.',
        ),
      ),
      verify: v.pipe(
        v.boolean(),
        v.description('Whether to run verify tests after each percentage deployment.'),
      ),
    }),
  ),
  v.description('CanaryDeployment represents the canary deployment configuration'),
)

export type CanaryDeployment = v.InferOutput<typeof CanaryDeploymentSchema>

export const PhaseConfigSchema = v.pipe(
  v.partial(
    v.object({
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Percentage deployment for the phase.'),
      ),
      phaseId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID to assign to the `Rollout` phase. This value must consist of lower-case letters, numbers, and hyphens, start with a letter and end with a letter or a number, and have a max length of 63 characters. In other words, it must match the following regex: `^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$`.',
        ),
      ),
      profiles: v.pipe(
        v.array(v.string()),
        v.description(
          'Skaffold profiles to use when rendering the manifest for this phase. These are in addition to the profiles list specified in the `DeliveryPipeline` stage.',
        ),
      ),
      verify: v.pipe(
        v.boolean(),
        v.description('Whether to run verify tests after the deployment.'),
      ),
    }),
  ),
  v.description(
    'PhaseConfig represents the configuration for a phase in the custom canary deployment.',
  ),
)

export type PhaseConfig = v.InferOutput<typeof PhaseConfigSchema>

export const CustomCanaryDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      phaseConfigs: v.pipe(
        v.array(PhaseConfigSchema),
        v.description(
          'Required. Configuration for each phase in the canary deployment in the order executed.',
        ),
      ),
    }),
  ),
  v.description('CustomCanaryDeployment represents the custom canary deployment configuration.'),
)

export type CustomCanaryDeployment = v.InferOutput<typeof CustomCanaryDeploymentSchema>

export const CloudRunConfigSchema = v.pipe(
  v.partial(
    v.object({
      automaticTrafficControl: v.pipe(
        v.boolean(),
        v.description(
          "Whether Cloud Deploy should update the traffic stanza in a Cloud Run Service on the user's behalf to facilitate traffic splitting. This is required to be true for CanaryDeployments, but optional for CustomCanaryDeployments.",
        ),
      ),
    }),
  ),
  v.description('CloudRunConfig contains the Cloud Run runtime configuration.'),
)

export type CloudRunConfig = v.InferOutput<typeof CloudRunConfigSchema>

export const GatewayServiceMeshSchema = v.pipe(
  v.partial(
    v.object({
      deployment: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified HTTPRoute and Service.',
        ),
      ),
      httpRoute: v.pipe(v.string(), v.description('Required. Name of the Gateway API HTTPRoute.')),
      service: v.pipe(v.string(), v.description('Required. Name of the Kubernetes Service.')),
    }),
  ),
  v.description('Information about the Kubernetes Gateway API service mesh configuration.'),
)

export type GatewayServiceMesh = v.InferOutput<typeof GatewayServiceMeshSchema>

export const ServiceNetworkingSchema = v.pipe(
  v.partial(
    v.object({
      deployment: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified Service.',
        ),
      ),
      service: v.pipe(v.string(), v.description('Required. Name of the Kubernetes Service.')),
    }),
  ),
  v.description('Information about the Kubernetes Service networking configuration.'),
)

export type ServiceNetworking = v.InferOutput<typeof ServiceNetworkingSchema>

export const KubernetesConfigSchema = v.pipe(
  v.partial(
    v.object({
      gatewayServiceMesh: v.pipe(
        GatewayServiceMeshSchema,
        v.description('Kubernetes Gateway API service mesh configuration.'),
      ),
      serviceNetworking: v.pipe(
        ServiceNetworkingSchema,
        v.description('Kubernetes Service networking configuration.'),
      ),
    }),
  ),
  v.description('KubernetesConfig contains the Kubernetes runtime configuration.'),
)

export type KubernetesConfig = v.InferOutput<typeof KubernetesConfigSchema>

export const RuntimeConfigSchema = v.pipe(
  v.partial(
    v.object({
      cloudRun: v.pipe(CloudRunConfigSchema, v.description('Cloud Run runtime configuration.')),
      kubernetes: v.pipe(
        KubernetesConfigSchema,
        v.description('Kubernetes runtime configuration.'),
      ),
    }),
  ),
  v.description(
    'RuntimeConfig contains the runtime specific configurations for a deployment strategy.',
  ),
)

export type RuntimeConfig = v.InferOutput<typeof RuntimeConfigSchema>

export const CanarySchema = v.pipe(
  v.partial(
    v.object({
      canaryDeployment: v.pipe(
        CanaryDeploymentSchema,
        v.description('Configures the progressive based deployment for a Target.'),
      ),
      customCanaryDeployment: v.pipe(
        CustomCanaryDeploymentSchema,
        v.description(
          'Configures the progressive based deployment for a Target, but allows customizing at the phase level where a phase represents each of the percentage deployments.',
        ),
      ),
      runtimeConfig: v.pipe(
        RuntimeConfigSchema,
        v.description(
          'Optional. Runtime specific configurations for the deployment strategy. The runtime configuration is used to determine how Cloud Deploy will split traffic to enable a progressive deployment.',
        ),
      ),
    }),
  ),
  v.description('Canary represents the canary deployment strategy.'),
)

export type Canary = v.InferOutput<typeof CanarySchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const CancelRolloutRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request object used by `CancelRollout`.'),
)

export type CancelRolloutRequest = v.InferOutput<typeof CancelRolloutRequestSchema>

export const CancelRolloutResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response object from `CancelRollout`.'),
)

export type CancelRolloutResponse = v.InferOutput<typeof CancelRolloutResponseSchema>

export const CreateChildRolloutJobSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A createChildRollout Job.'),
)

export type CreateChildRolloutJob = v.InferOutput<typeof CreateChildRolloutJobSchema>

export const DeployJobSchema = v.pipe(v.partial(v.object({})), v.description('A deploy Job.'))

export type DeployJob = v.InferOutput<typeof DeployJobSchema>

export const VerifyJobSchema = v.pipe(v.partial(v.object({})), v.description('A verify Job.'))

export type VerifyJob = v.InferOutput<typeof VerifyJobSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      advanceChildRolloutJob: v.pipe(
        AdvanceChildRolloutJobSchema,
        v.description('Output only. An advanceChildRollout Job.'),
        v.metadata({ readOnly: true }),
      ),
      createChildRolloutJob: v.pipe(
        CreateChildRolloutJobSchema,
        v.description('Output only. A createChildRollout Job.'),
        v.metadata({ readOnly: true }),
      ),
      deployJob: v.pipe(
        DeployJobSchema,
        v.description('Output only. A deploy Job.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Output only. The ID of the Job.'),
        v.metadata({ readOnly: true }),
      ),
      jobRun: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the `JobRun` responsible for the most recent invocation of this Job.',
        ),
        v.metadata({ readOnly: true }),
      ),
      skipMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information on why the Job was skipped, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'DISABLED',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'ABORTED',
          'SKIPPED',
          'IGNORED',
        ]),
        v.description('Output only. The current state of the Job.'),
        v.metadata({ readOnly: true }),
      ),
      verifyJob: v.pipe(
        VerifyJobSchema,
        v.description('Output only. A verify Job.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Job represents an operation for a `Rollout`.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const ChildRolloutJobsSchema = v.pipe(
  v.partial(
    v.object({
      advanceRolloutJobs: v.pipe(
        v.array(JobSchema),
        v.description('Output only. List of AdvanceChildRolloutJobs'),
        v.metadata({ readOnly: true }),
      ),
      createRolloutJobs: v.pipe(
        v.array(JobSchema),
        v.description('Output only. List of CreateChildRolloutJobs'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('ChildRollouts job composition'),
)

export type ChildRolloutJobs = v.InferOutput<typeof ChildRolloutJobsSchema>

export const CloudRunLocationSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description(
          'Required. The location for the Cloud Run Service. Format must be `projects/{project}/locations/{location}`.',
        ),
      ),
    }),
  ),
  v.description('Information specifying where to deploy a Cloud Run Service.'),
)

export type CloudRunLocation = v.InferOutput<typeof CloudRunLocationSchema>

export const CloudRunMetadataSchema = v.pipe(
  v.partial(
    v.object({
      revision: v.pipe(
        v.string(),
        v.description('Output only. The Cloud Run Revision id associated with a `Rollout`.'),
        v.metadata({ readOnly: true }),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the Cloud Run Service that is associated with a `Rollout`. Format is projects/{project}/locations/{location}/services/{service}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serviceUrls: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The Cloud Run Service urls that are associated with a `Rollout`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('CloudRunMetadata contains information from a Cloud Run deployment.'),
)

export type CloudRunMetadata = v.InferOutput<typeof CloudRunMetadataSchema>

export const CloudRunRenderMetadataSchema = v.pipe(
  v.partial(
    v.object({
      service: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the Cloud Run Service in the rendered manifest. Format is projects/{project}/locations/{location}/services/{service}.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'CloudRunRenderMetadata contains Cloud Run information associated with a `Release` render.',
  ),
)

export type CloudRunRenderMetadata = v.InferOutput<typeof CloudRunRenderMetadataSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const SkaffoldVersionSchema = v.pipe(
  v.partial(
    v.object({
      maintenanceModeTime: v.pipe(
        v.string(),
        v.description('The time at which this version of skaffold will enter maintenance mode.'),
      ),
      supportEndDate: v.pipe(
        DateSchema,
        v.description('Date when this version is expected to no longer be supported.'),
      ),
      supportExpirationTime: v.pipe(
        v.string(),
        v.description('The time at which this version of skaffold will no longer be supported.'),
      ),
      version: v.pipe(v.string(), v.description('Release version number. For example, "1.20.3".')),
    }),
  ),
  v.description('Details of a supported Skaffold version.'),
)

export type SkaffoldVersion = v.InferOutput<typeof SkaffoldVersionSchema>

export const ConfigSchema = v.pipe(
  v.partial(
    v.object({
      defaultSkaffoldVersion: v.pipe(
        v.string(),
        v.description(
          'Default Skaffold version that is assigned when a Release is created without specifying a Skaffold version.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the configuration.')),
      supportedVersions: v.pipe(
        v.array(SkaffoldVersionSchema),
        v.description('All supported versions of Skaffold.'),
      ),
    }),
  ),
  v.description('Service-wide configuration.'),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const CreateChildRolloutJobRunSchema = v.pipe(
  v.partial(
    v.object({
      rollout: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      rolloutPhaseId: v.pipe(
        v.string(),
        v.description('Output only. The ID of the childRollout Phase initiated by this JobRun.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'CreateChildRolloutJobRun contains information specific to a createChildRollout `JobRun`.',
  ),
)

export type CreateChildRolloutJobRun = v.InferOutput<typeof CreateChildRolloutJobRunSchema>

export const DefaultPoolSchema = v.pipe(
  v.partial(
    v.object({
      artifactStorage: v.pipe(
        v.string(),
        v.description(
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
        ),
      ),
    }),
  ),
  v.description('Execution using the default Cloud Build pool.'),
)

export type DefaultPool = v.InferOutput<typeof DefaultPoolSchema>

export const PipelineReadyConditionSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.boolean(),
        v.description(
          'True if the Pipeline is in a valid state. Otherwise at least one condition in `PipelineCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Pipeline.',
        ),
      ),
      updateTime: v.pipe(v.string(), v.description('Last time the condition was updated.')),
    }),
  ),
  v.description('PipelineReadyCondition contains information around the status of the Pipeline.'),
)

export type PipelineReadyCondition = v.InferOutput<typeof PipelineReadyConditionSchema>

export const TargetsPresentConditionSchema = v.pipe(
  v.partial(
    v.object({
      missingTargets: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of Target names that do not exist. For example, projects/{project_id}/locations/{location_name}/targets/{target_name}.',
        ),
      ),
      status: v.pipe(v.boolean(), v.description("True if there aren't any missing Targets.")),
      updateTime: v.pipe(v.string(), v.description('Last time the condition was updated.')),
    }),
  ),
  v.description(
    'TargetsPresentCondition contains information on any Targets defined in the Delivery Pipeline that do not actually exist.',
  ),
)

export type TargetsPresentCondition = v.InferOutput<typeof TargetsPresentConditionSchema>

export const TargetsTypeConditionSchema = v.pipe(
  v.partial(
    v.object({
      errorDetails: v.pipe(v.string(), v.description('Human readable error message.')),
      status: v.pipe(
        v.boolean(),
        v.description(
          'True if the targets are all a comparable type. For example this is true if all targets are GKE clusters. This is false if some targets are Cloud Run targets and others are GKE clusters.',
        ),
      ),
    }),
  ),
  v.description(
    'TargetsTypeCondition contains information on whether the Targets defined in the Delivery Pipeline are of the same type.',
  ),
)

export type TargetsTypeCondition = v.InferOutput<typeof TargetsTypeConditionSchema>

export const PipelineConditionSchema = v.pipe(
  v.partial(
    v.object({
      pipelineReadyCondition: v.pipe(
        PipelineReadyConditionSchema,
        v.description("Details around the Pipeline's overall status."),
      ),
      targetsPresentCondition: v.pipe(
        TargetsPresentConditionSchema,
        v.description('Details around targets enumerated in the pipeline.'),
      ),
      targetsTypeCondition: v.pipe(
        TargetsTypeConditionSchema,
        v.description(
          'Details on the whether the targets enumerated in the pipeline are of the same type.',
        ),
      ),
    }),
  ),
  v.description('PipelineCondition contains all conditions relevant to a Delivery Pipeline.'),
)

export type PipelineCondition = v.InferOutput<typeof PipelineConditionSchema>

export const StandardSchema = v.pipe(
  v.partial(
    v.object({ verify: v.pipe(v.boolean(), v.description('Whether to verify a deployment.')) }),
  ),
  v.description('Standard represents the standard deployment strategy.'),
)

export type Standard = v.InferOutput<typeof StandardSchema>

export const StrategySchema = v.pipe(
  v.partial(
    v.object({
      canary: v.pipe(
        CanarySchema,
        v.description(
          'Canary deployment strategy provides progressive percentage based deployments to a Target.',
        ),
      ),
      standard: v.pipe(
        StandardSchema,
        v.description(
          'Standard deployment strategy executes a single deploy and allows verifying the deployment.',
        ),
      ),
    }),
  ),
  v.description('Strategy contains deployment strategy information.'),
)

export type Strategy = v.InferOutput<typeof StrategySchema>

export const StageSchema = v.pipe(
  v.partial(
    v.object({
      profiles: v.pipe(
        v.array(v.string()),
        v.description(
          "Skaffold profiles to use when rendering the manifest for this stage's `Target`.",
        ),
      ),
      strategy: v.pipe(
        StrategySchema,
        v.description('Optional. The strategy to use for a `Rollout` to this stage.'),
      ),
      targetId: v.pipe(
        v.string(),
        v.description(
          'The target_id to which this stage points. This field refers exclusively to the last segment of a target name. For example, this field would just be `my-target` (rather than `projects/project/locations/location/targets/my-target`). The location of the `Target` is inferred to be the same as the location of the `DeliveryPipeline` that contains this `Stage`.',
        ),
      ),
    }),
  ),
  v.description('Stage specifies a location to which to deploy.'),
)

export type Stage = v.InferOutput<typeof StageSchema>

export const SerialPipelineSchema = v.pipe(
  v.partial(
    v.object({
      stages: v.pipe(
        v.array(StageSchema),
        v.description(
          'Each stage specifies configuration for a `Target`. The ordering of this list defines the promotion flow.',
        ),
      ),
    }),
  ),
  v.description('SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.'),
)

export type SerialPipeline = v.InferOutput<typeof SerialPipelineSchema>

export const DeliveryPipelineSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
        ),
      ),
      condition: v.pipe(
        PipelineConditionSchema,
        v.description('Output only. Information around the state of the Delivery Pipeline.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the pipeline was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the `DeliveryPipeline`. Max length is 255 characters.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
        ),
      ),
      serialPipeline: v.pipe(
        SerialPipelineSchema,
        v.description(
          'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
        ),
      ),
      suspended: v.pipe(
        v.boolean(),
        v.description(
          'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. Unique identifier of the `DeliveryPipeline`.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Most recent time at which the pipeline was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A `DeliveryPipeline` resource in the Google Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress.',
  ),
)

export type DeliveryPipeline = v.InferOutput<typeof DeliveryPipelineSchema>

export const DeliveryPipelineNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      deliveryPipeline: v.pipe(v.string(), v.description('The name of the `Delivery Pipeline`.')),
      message: v.pipe(
        v.string(),
        v.description('Debug message for when a notification fails to send.'),
      ),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'TYPE_PUBSUB_NOTIFICATION_FAILURE',
          'TYPE_RENDER_STATUES_CHANGE',
        ]),
        v.description('Type of this notification, e.g. for a Pub/Sub failure.'),
      ),
    }),
  ),
  v.description(
    'Payload proto for "clouddeploy.googleapis.com/deliverypipeline_notification" Platform Log event that describes the failure to send delivery pipeline status change Pub/Sub notification.',
  ),
)

export type DeliveryPipelineNotificationEvent = v.InferOutput<
  typeof DeliveryPipelineNotificationEventSchema
>

export const DeployJobRunMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cloudRun: v.pipe(
        CloudRunMetadataSchema,
        v.description(
          'Output only. The name of the Cloud Run Service that is associated with a `DeployJobRun`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'DeployJobRunMetadata surfaces information associated with a `DeployJobRun` to the user.',
  ),
)

export type DeployJobRunMetadata = v.InferOutput<typeof DeployJobRunMetadataSchema>

export const DeployJobRunSchema = v.pipe(
  v.partial(
    v.object({
      build: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy. Format is projects/{project}/locations/{location}/builds/{build}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      failureCause: v.pipe(
        v.picklist([
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'DEADLINE_EXCEEDED',
          'MISSING_RESOURCES_FOR_CANARY',
          'CLOUD_BUILD_REQUEST_FAILED',
        ]),
        v.description(
          'Output only. The reason the deploy failed. This will always be unspecified while the deploy is in progress or if it succeeded.',
        ),
        v.metadata({ readOnly: true }),
      ),
      failureMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information about the deploy failure, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      metadata: v.pipe(
        DeployJobRunMetadataSchema,
        v.description('Output only. Metadata containing information about the deploy job run.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('DeployJobRun contains information specific to a deploy `JobRun`.'),
)

export type DeployJobRun = v.InferOutput<typeof DeployJobRunSchema>

export const DeploymentJobsSchema = v.pipe(
  v.partial(
    v.object({
      deployJob: v.pipe(
        JobSchema,
        v.description('Output only. The deploy Job. This is the first job run in the phase.'),
        v.metadata({ readOnly: true }),
      ),
      verifyJob: v.pipe(
        JobSchema,
        v.description('Output only. The verify Job. Runs after a deploy if the deploy succeeds.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Deployment job composition.'),
)

export type DeploymentJobs = v.InferOutput<typeof DeploymentJobsSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const PrivatePoolSchema = v.pipe(
  v.partial(
    v.object({
      artifactStorage: v.pipe(
        v.string(),
        v.description(
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
        ),
      ),
      workerPool: v.pipe(
        v.string(),
        v.description(
          'Required. Resource name of the Cloud Build worker pool to use. The format is `projects/{project}/locations/{location}/workerPools/{pool}`.',
        ),
      ),
    }),
  ),
  v.description('Execution using a private Cloud Build pool.'),
)

export type PrivatePool = v.InferOutput<typeof PrivatePoolSchema>

export const ExecutionConfigSchema = v.pipe(
  v.partial(
    v.object({
      artifactStorage: v.pipe(
        v.string(),
        v.description(
          'Optional. Cloud Storage location in which to store execution outputs. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
        ),
      ),
      defaultPool: v.pipe(
        DefaultPoolSchema,
        v.description('Optional. Use default Cloud Build pool.'),
      ),
      executionTimeout: v.pipe(
        v.string(),
        v.description(
          'Optional. Execution timeout for a Cloud Build Execution. This must be between 10m and 24h in seconds format. If unspecified, a default timeout of 1h is used.',
        ),
      ),
      privatePool: v.pipe(
        PrivatePoolSchema,
        v.description('Optional. Use private Cloud Build pool.'),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) is used.',
        ),
      ),
      usages: v.pipe(
        v.array(
          v.picklist(['EXECUTION_ENVIRONMENT_USAGE_UNSPECIFIED', 'RENDER', 'DEPLOY', 'VERIFY']),
        ),
        v.description('Required. Usages when this configuration should be applied.'),
      ),
      workerPool: v.pipe(
        v.string(),
        v.description(
          'Optional. The resource name of the `WorkerPool`, with the format `projects/{project}/locations/{location}/workerPools/{worker_pool}`. If this optional field is unspecified, the default Cloud Build pool will be used.',
        ),
      ),
    }),
  ),
  v.description('Configuration of the environment to use when calling Skaffold.'),
)

export type ExecutionConfig = v.InferOutput<typeof ExecutionConfigSchema>

export const GkeClusterSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.pipe(
        v.string(),
        v.description(
          'Information specifying a GKE Cluster. Format is `projects/{project_id}/locations/{location_id}/clusters/{cluster_id}.',
        ),
      ),
      internalIp: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If true, `cluster` is accessed using the private IP address of the control plane endpoint. Otherwise, the default IP address of the control plane endpoint is used. The default IP address is the private IP address for clusters with private control-plane endpoints and the public IP address otherwise. Only specify this option when `cluster` is a [private GKE cluster](https://cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept).',
        ),
      ),
    }),
  ),
  v.description('Information specifying a GKE Cluster.'),
)

export type GkeCluster = v.InferOutput<typeof GkeClusterSchema>

export const IgnoreJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.pipe(v.string(), v.description('Required. The job ID for the Job to ignore.')),
      phaseId: v.pipe(
        v.string(),
        v.description('Required. The phase ID the Job to ignore belongs to.'),
      ),
    }),
  ),
  v.description('The request object used by `IgnoreJob`.'),
)

export type IgnoreJobRequest = v.InferOutput<typeof IgnoreJobRequestSchema>

export const IgnoreJobResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response object from `IgnoreJob`.'),
)

export type IgnoreJobResponse = v.InferOutput<typeof IgnoreJobResponseSchema>

export const VerifyJobRunSchema = v.pipe(
  v.partial(
    v.object({
      artifactUri: v.pipe(
        v.string(),
        v.description(
          'Output only. URI of a directory containing the verify artifacts. This contains the Skaffold event log.',
        ),
        v.metadata({ readOnly: true }),
      ),
      build: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the Cloud Build `Build` object that is used to verify. Format is projects/{project}/locations/{location}/builds/{build}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      eventLogPath: v.pipe(
        v.string(),
        v.description(
          'Output only. File path of the Skaffold event log relative to the artifact URI.',
        ),
        v.metadata({ readOnly: true }),
      ),
      failureCause: v.pipe(
        v.picklist([
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'DEADLINE_EXCEEDED',
          'VERIFICATION_CONFIG_NOT_FOUND',
          'CLOUD_BUILD_REQUEST_FAILED',
        ]),
        v.description(
          'Output only. The reason the verify failed. This will always be unspecified while the verify is in progress or if it succeeded.',
        ),
        v.metadata({ readOnly: true }),
      ),
      failureMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information about the verify failure, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('VerifyJobRun contains information specific to a verify `JobRun`.'),
)

export type VerifyJobRun = v.InferOutput<typeof VerifyJobRunSchema>

export const JobRunSchema = v.pipe(
  v.partial(
    v.object({
      advanceChildRolloutJobRun: v.pipe(
        AdvanceChildRolloutJobRunSchema,
        v.description('Output only. Information specific to an advanceChildRollout `JobRun`'),
        v.metadata({ readOnly: true }),
      ),
      createChildRolloutJobRun: v.pipe(
        CreateChildRolloutJobRunSchema,
        v.description('Output only. Information specific to a createChildRollout `JobRun`.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `JobRun` was created.'),
        v.metadata({ readOnly: true }),
      ),
      deployJobRun: v.pipe(
        DeployJobRunSchema,
        v.description('Output only. Information specific to a deploy `JobRun`.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `JobRun` ended.'),
        v.metadata({ readOnly: true }),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
        v.metadata({ readOnly: true }),
      ),
      jobId: v.pipe(
        v.string(),
        v.description('Output only. ID of the `Rollout` job this `JobRun` corresponds to.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. Name of the `JobRun`. Format is projects/{project}/locations/{location}/ deliveryPipelines/{deliveryPipeline}/releases/{releases}/rollouts/ {rollouts}/jobRuns/{uuid}.',
        ),
      ),
      phaseId: v.pipe(
        v.string(),
        v.description('Output only. ID of the `Rollout` phase this `JobRun` belongs in.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `JobRun` was started.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'TERMINATING',
          'TERMINATED',
        ]),
        v.description('Output only. The current state of the `JobRun`.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. Unique identifier of the `JobRun`.'),
        v.metadata({ readOnly: true }),
      ),
      verifyJobRun: v.pipe(
        VerifyJobRunSchema,
        v.description('Output only. Information specific to a verify `JobRun`.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A `JobRun` resource in the Google Cloud Deploy API. A `JobRun` contains information of a single `Rollout` job evaluation.',
  ),
)

export type JobRun = v.InferOutput<typeof JobRunSchema>

export const JobRunNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      jobRun: v.pipe(v.string(), v.description('The name of the `JobRun`.')),
      message: v.pipe(
        v.string(),
        v.description('Debug message for when a notification fails to send.'),
      ),
      pipelineUid: v.pipe(
        v.string(),
        v.description('Unique identifier of the `DeliveryPipeline`.'),
      ),
      releaseUid: v.pipe(v.string(), v.description('Unique identifier of the `Release`.')),
      rolloutUid: v.pipe(v.string(), v.description('Unique identifier of the `Rollout`.')),
      targetId: v.pipe(v.string(), v.description('ID of the `Target`.')),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'TYPE_PUBSUB_NOTIFICATION_FAILURE',
          'TYPE_RENDER_STATUES_CHANGE',
        ]),
        v.description('Type of this notification, e.g. for a Pub/Sub failure.'),
      ),
    }),
  ),
  v.description(
    'Payload proto for "clouddeploy.googleapis.com/jobrun_notification" Platform Log event that describes the failure to send JobRun resource update Pub/Sub notification.',
  ),
)

export type JobRunNotificationEvent = v.InferOutput<typeof JobRunNotificationEventSchema>

export const ListDeliveryPipelinesResponseSchema = v.pipe(
  v.partial(
    v.object({
      deliveryPipelines: v.pipe(
        v.array(DeliveryPipelineSchema),
        v.description('The `DeliveryPipeline` objects.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('The response object from `ListDeliveryPipelines`.'),
)

export type ListDeliveryPipelinesResponse = v.InferOutput<
  typeof ListDeliveryPipelinesResponseSchema
>

export const ListJobRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobRuns: v.pipe(v.array(JobRunSchema), v.description('The `JobRun` objects.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached'),
      ),
    }),
  ),
  v.description('ListJobRunsResponse is the response object returned by `ListJobRuns`.'),
)

export type ListJobRunsResponse = v.InferOutput<typeof ListJobRunsResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const ReleaseReadyConditionSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.boolean(),
        v.description(
          'True if the Release is in a valid state. Otherwise at least one condition in `ReleaseCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Release.',
        ),
      ),
    }),
  ),
  v.description(
    'ReleaseReadyCondition contains information around the status of the Release. If a release is not ready, you cannot create a rollout with the release.',
  ),
)

export type ReleaseReadyCondition = v.InferOutput<typeof ReleaseReadyConditionSchema>

export const SkaffoldSupportedConditionSchema = v.pipe(
  v.partial(
    v.object({
      maintenanceModeTime: v.pipe(
        v.string(),
        v.description(
          "The time at which this release's version of skaffold will enter maintenance mode.",
        ),
      ),
      skaffoldSupportState: v.pipe(
        v.picklist([
          'SKAFFOLD_SUPPORT_STATE_UNSPECIFIED',
          'SKAFFOLD_SUPPORT_STATE_SUPPORTED',
          'SKAFFOLD_SUPPORT_STATE_MAINTENANCE_MODE',
          'SKAFFOLD_SUPPORT_STATE_UNSUPPORTED',
        ]),
        v.description("The skaffold support state for this release's version of skaffold."),
      ),
      status: v.pipe(
        v.boolean(),
        v.description('True if the version of skaffold used by this release is supported.'),
      ),
      supportExpirationTime: v.pipe(
        v.string(),
        v.description(
          "The time at which this release's version of skaffold will no longer be supported.",
        ),
      ),
    }),
  ),
  v.description(
    "SkaffoldSupportedCondition contains information about when support for the release's version of skaffold ends.",
  ),
)

export type SkaffoldSupportedCondition = v.InferOutput<typeof SkaffoldSupportedConditionSchema>

export const ReleaseConditionSchema = v.pipe(
  v.partial(
    v.object({
      releaseReadyCondition: v.pipe(
        ReleaseReadyConditionSchema,
        v.description("Details around the Releases's overall status."),
      ),
      skaffoldSupportedCondition: v.pipe(
        SkaffoldSupportedConditionSchema,
        v.description("Details around the support state of the release's skaffold version."),
      ),
    }),
  ),
  v.description('ReleaseCondition contains all conditions relevant to a Release.'),
)

export type ReleaseCondition = v.InferOutput<typeof ReleaseConditionSchema>

export const PhaseArtifactSchema = v.pipe(
  v.partial(
    v.object({
      manifestPath: v.pipe(
        v.string(),
        v.description('Output only. File path of the rendered manifest relative to the URI.'),
        v.metadata({ readOnly: true }),
      ),
      skaffoldConfigPath: v.pipe(
        v.string(),
        v.description(
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Contains the paths to the artifacts, relative to the URI, for a phase.'),
)

export type PhaseArtifact = v.InferOutput<typeof PhaseArtifactSchema>

export const TargetArtifactSchema = v.pipe(
  v.partial(
    v.object({
      artifactUri: v.pipe(
        v.string(),
        v.description(
          'Output only. URI of a directory containing the artifacts. This contains deployment configuration used by Skaffold during a rollout, and all paths are relative to this location.',
        ),
        v.metadata({ readOnly: true }),
      ),
      manifestPath: v.pipe(
        v.string(),
        v.description('Output only. File path of the rendered manifest relative to the URI.'),
        v.metadata({ readOnly: true }),
      ),
      phaseArtifacts: v.pipe(
        v.record(v.string(), PhaseArtifactSchema),
        v.description(
          'Output only. Map from the phase ID to the phase artifacts for the `Target`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      skaffoldConfigPath: v.pipe(
        v.string(),
        v.description(
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The artifacts produced by a target render operation.'),
)

export type TargetArtifact = v.InferOutput<typeof TargetArtifactSchema>

export const RenderMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cloudRun: v.pipe(
        CloudRunRenderMetadataSchema,
        v.description('Output only. Metadata associated with rendering for Cloud Run.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('RenderMetadata includes information associated with a `Release` render.'),
)

export type RenderMetadata = v.InferOutput<typeof RenderMetadataSchema>

export const TargetRenderSchema = v.pipe(
  v.partial(
    v.object({
      failureCause: v.pipe(
        v.picklist([
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'CLOUD_BUILD_REQUEST_FAILED',
        ]),
        v.description(
          'Output only. Reason this render failed. This will always be unspecified while the render in progress.',
        ),
        v.metadata({ readOnly: true }),
      ),
      failureMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information about the render failure, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      metadata: v.pipe(
        RenderMetadataSchema,
        v.description('Output only. Metadata related to the `Release` render for this Target.'),
        v.metadata({ readOnly: true }),
      ),
      renderingBuild: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the Cloud Build `Build` object that is used to render the manifest for this target. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      renderingState: v.pipe(
        v.picklist(['TARGET_RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS']),
        v.description('Output only. Current state of the render operation for this Target.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of rendering for a single target.'),
)

export type TargetRender = v.InferOutput<typeof TargetRenderSchema>

export const MultiTargetSchema = v.pipe(
  v.partial(
    v.object({
      targetIds: v.pipe(
        v.array(v.string()),
        v.description('Required. The target_ids of this multiTarget.'),
      ),
    }),
  ),
  v.description('Information specifying a multiTarget.'),
)

export type MultiTarget = v.InferOutput<typeof MultiTargetSchema>

export const TargetSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
        ),
      ),
      anthosCluster: v.pipe(
        AnthosClusterSchema,
        v.description('Information specifying an Anthos Cluster.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `Target` was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional. Description of the `Target`. Max length is 255 characters.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      executionConfigs: v.pipe(
        v.array(ExecutionConfigSchema),
        v.description(
          'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
        ),
      ),
      gke: v.pipe(GkeClusterSchema, v.description('Information specifying a GKE Cluster.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
      ),
      multiTarget: v.pipe(
        MultiTargetSchema,
        v.description('Information specifying a multiTarget.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
        ),
      ),
      requireApproval: v.pipe(
        v.boolean(),
        v.description('Optional. Whether or not the `Target` requires approval.'),
      ),
      run: v.pipe(
        CloudRunLocationSchema,
        v.description('Information specifying a Cloud Run deployment target.'),
      ),
      targetId: v.pipe(
        v.string(),
        v.description('Output only. Resource id of the `Target`.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. Unique identifier of the `Target`.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Most recent time at which the `Target` was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A `Target` resource in the Google Cloud Deploy API. A `Target` defines a location to which a Skaffold configuration can be deployed.',
  ),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const ReleaseSchema = v.pipe(
  v.partial(
    v.object({
      abandoned: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether this is an abandoned release.'),
        v.metadata({ readOnly: true }),
      ),
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
        ),
      ),
      buildArtifacts: v.pipe(
        v.array(BuildArtifactSchema),
        v.description('List of artifacts to pass through to Skaffold command.'),
      ),
      condition: v.pipe(
        ReleaseConditionSchema,
        v.description('Output only. Information around the state of the Release.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `Release` was created.'),
        v.metadata({ readOnly: true }),
      ),
      deliveryPipelineSnapshot: v.pipe(
        DeliveryPipelineSchema,
        v.description(
          'Output only. Snapshot of the parent pipeline taken at release creation time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the `Release`. Max length is 255 characters.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
        ),
      ),
      renderEndTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the render completed.'),
        v.metadata({ readOnly: true }),
      ),
      renderStartTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the render began.'),
        v.metadata({ readOnly: true }),
      ),
      renderState: v.pipe(
        v.picklist(['RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS']),
        v.description('Output only. Current state of the render operation.'),
        v.metadata({ readOnly: true }),
      ),
      skaffoldConfigPath: v.pipe(
        v.string(),
        v.description('Filepath of the Skaffold config inside of the config URI.'),
      ),
      skaffoldConfigUri: v.pipe(
        v.string(),
        v.description('Cloud Storage URI of tar.gz archive containing Skaffold configuration.'),
      ),
      skaffoldVersion: v.pipe(
        v.string(),
        v.description(
          'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
        ),
      ),
      targetArtifacts: v.pipe(
        v.record(v.string(), TargetArtifactSchema),
        v.description(
          'Output only. Map from target ID to the target artifacts created during the render operation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetRenders: v.pipe(
        v.record(v.string(), TargetRenderSchema),
        v.description(
          'Output only. Map from target ID to details of the render operation for that target.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetSnapshots: v.pipe(
        v.array(TargetSchema),
        v.description('Output only. Snapshot of the targets taken at release creation time.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. Unique identifier of the `Release`.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A `Release` resource in the Google Cloud Deploy API. A `Release` defines a specific Skaffold configuration instance that can be deployed.',
  ),
)

export type Release = v.InferOutput<typeof ReleaseSchema>

export const ListReleasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      releases: v.pipe(v.array(ReleaseSchema), v.description('The `Release` objects.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('The response object from `ListReleases`.'),
)

export type ListReleasesResponse = v.InferOutput<typeof ListReleasesResponseSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      cloudRun: v.pipe(
        CloudRunMetadataSchema,
        v.description(
          'Output only. The name of the Cloud Run Service that is associated with a `Rollout`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata includes information associated with a `Rollout`.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const PhaseSchema = v.pipe(
  v.partial(
    v.object({
      childRolloutJobs: v.pipe(
        ChildRolloutJobsSchema,
        v.description('Output only. ChildRollout job composition.'),
        v.metadata({ readOnly: true }),
      ),
      deploymentJobs: v.pipe(
        DeploymentJobsSchema,
        v.description('Output only. Deployment job composition.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Output only. The ID of the Phase.'),
        v.metadata({ readOnly: true }),
      ),
      skipMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information on why the Phase was skipped, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'ABORTED',
          'SKIPPED',
        ]),
        v.description('Output only. Current state of the Phase.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Phase represents a collection of jobs that are logically grouped together for a `Rollout`.',
  ),
)

export type Phase = v.InferOutput<typeof PhaseSchema>

export const RolloutSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
        ),
      ),
      approvalState: v.pipe(
        v.picklist([
          'APPROVAL_STATE_UNSPECIFIED',
          'NEEDS_APPROVAL',
          'DOES_NOT_NEED_APPROVAL',
          'APPROVED',
          'REJECTED',
        ]),
        v.description('Output only. Approval state of the `Rollout`.'),
        v.metadata({ readOnly: true }),
      ),
      approveTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `Rollout` was approved.'),
        v.metadata({ readOnly: true }),
      ),
      controllerRollout: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `Rollout` was created.'),
        v.metadata({ readOnly: true }),
      ),
      deployEndTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `Rollout` finished deploying.'),
        v.metadata({ readOnly: true }),
      ),
      deployFailureCause: v.pipe(
        v.picklist([
          'FAILURE_CAUSE_UNSPECIFIED',
          'CLOUD_BUILD_UNAVAILABLE',
          'EXECUTION_FAILED',
          'DEADLINE_EXCEEDED',
          'RELEASE_FAILED',
          'RELEASE_ABANDONED',
          'VERIFICATION_CONFIG_NOT_FOUND',
          'CLOUD_BUILD_REQUEST_FAILED',
        ]),
        v.description(
          'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deployStartTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `Rollout` started deploying.'),
        v.metadata({ readOnly: true }),
      ),
      deployingBuild: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the `Rollout` for user purposes. Max length is 255 characters.',
        ),
      ),
      enqueueTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the `Rollout` was enqueued.'),
        v.metadata({ readOnly: true }),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      failureReason: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information about the rollout failure, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
        ),
      ),
      metadata: v.pipe(
        MetadataSchema,
        v.description('Output only. Metadata contains information about the rollout.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        ),
      ),
      phases: v.pipe(
        v.array(PhaseSchema),
        v.description('Output only. The phases that represent the workflows of this `Rollout`.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. Current state of the `Rollout`.'),
        v.metadata({ readOnly: true }),
      ),
      targetId: v.pipe(
        v.string(),
        v.description('Required. The ID of Target to which this `Rollout` is deploying.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. Unique identifier of the `Rollout`.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A `Rollout` resource in the Google Cloud Deploy API. A `Rollout` contains information around a specific deployment to a `Target`.',
  ),
)

export type Rollout = v.InferOutput<typeof RolloutSchema>

export const ListRolloutsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      rollouts: v.pipe(v.array(RolloutSchema), v.description('The `Rollout` objects.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('ListRolloutsResponse is the response object reutrned by `ListRollouts`.'),
)

export type ListRolloutsResponse = v.InferOutput<typeof ListRolloutsResponseSchema>

export const ListTargetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      targets: v.pipe(v.array(TargetSchema), v.description('The `Target` objects.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('The response object from `ListTargets`.'),
)

export type ListTargetsResponse = v.InferOutput<typeof ListTargetsResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const ReleaseNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Debug message for when a notification fails to send.'),
      ),
      release: v.pipe(v.string(), v.description('The name of the `Release`.')),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'TYPE_PUBSUB_NOTIFICATION_FAILURE',
          'TYPE_RENDER_STATUES_CHANGE',
        ]),
        v.description('Type of this notification, e.g. for a Pub/Sub failure.'),
      ),
    }),
  ),
  v.description(
    'Payload proto for "clouddeploy.googleapis.com/release_notification" Platform Log event that describes the failure to send release status change Pub/Sub notification.',
  ),
)

export type ReleaseNotificationEvent = v.InferOutput<typeof ReleaseNotificationEventSchema>

export const ReleaseRenderEventSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description(
          'Debug message for when a render transition occurs. Provides further details as rendering progresses through render states.',
        ),
      ),
      release: v.pipe(v.string(), v.description('The name of the `Release`.')),
    }),
  ),
  v.description(
    'Payload proto for "clouddeploy.googleapis.com/release_render" Platform Log event that describes the render status change.',
  ),
)

export type ReleaseRenderEvent = v.InferOutput<typeof ReleaseRenderEventSchema>

export const RetryJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.pipe(v.string(), v.description('Required. The job ID for the Job to retry.')),
      phaseId: v.pipe(
        v.string(),
        v.description('Required. The phase ID the Job to retry belongs to.'),
      ),
    }),
  ),
  v.description('RetryJobRequest is the request object used by `RetryJob`.'),
)

export type RetryJobRequest = v.InferOutput<typeof RetryJobRequestSchema>

export const RetryJobResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description("The response object from 'RetryJob'."),
)

export type RetryJobResponse = v.InferOutput<typeof RetryJobResponseSchema>

export const RolloutNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Debug message for when a notification fails to send.'),
      ),
      pipelineUid: v.pipe(
        v.string(),
        v.description('Unique identifier of the `DeliveryPipeline`.'),
      ),
      releaseUid: v.pipe(v.string(), v.description('Unique identifier of the `Release`.')),
      rollout: v.pipe(v.string(), v.description('The name of the `Rollout`.')),
      targetId: v.pipe(
        v.string(),
        v.description('ID of the `Target` that the rollout is deployed to.'),
      ),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'TYPE_PUBSUB_NOTIFICATION_FAILURE',
          'TYPE_RENDER_STATUES_CHANGE',
        ]),
        v.description('Type of this notification, e.g. for a Pub/Sub failure.'),
      ),
    }),
  ),
  v.description(
    'Payload proto for "clouddeploy.googleapis.com/rollout_notification" Platform Log event that describes the failure to send rollout status change Pub/Sub notification.',
  ),
)

export type RolloutNotificationEvent = v.InferOutput<typeof RolloutNotificationEventSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TargetNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Debug message for when a notification fails to send.'),
      ),
      target: v.pipe(v.string(), v.description('The name of the `Target`.')),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'TYPE_PUBSUB_NOTIFICATION_FAILURE',
          'TYPE_RENDER_STATUES_CHANGE',
        ]),
        v.description('Type of this notification, e.g. for a Pub/Sub failure.'),
      ),
    }),
  ),
  v.description(
    'Payload proto for "clouddeploy.googleapis.com/target_notification" Platform Log event that describes the failure to send target status change Pub/Sub notification.',
  ),
)

export type TargetNotificationEvent = v.InferOutput<typeof TargetNotificationEventSchema>

export const TerminateJobRunRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request object used by `TerminateJobRun`.'),
)

export type TerminateJobRunRequest = v.InferOutput<typeof TerminateJobRunRequestSchema>

export const TerminateJobRunResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response object from `TerminateJobRun`.'),
)

export type TerminateJobRunResponse = v.InferOutput<typeof TerminateJobRunResponseSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TargetSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      etag: v.string(),
      requestId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OperationSchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestId: v.string(),
      updateMask: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TargetSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV1NameAbandonHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AbandonReleaseRequestSchema,
  response: AbandonReleaseResponseSchema,
})

export const postV1NameAdvanceHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdvanceRolloutRequestSchema,
  response: AdvanceRolloutResponseSchema,
})

export const postV1NameApproveHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ApproveRolloutRequestSchema,
  response: ApproveRolloutResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NameTerminateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TerminateJobRunRequestSchema,
  response: TerminateJobRunResponseSchema,
})

export const getV1ParentDeliveryPipelinesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDeliveryPipelinesResponseSchema,
})

export const postV1ParentDeliveryPipelinesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      deliveryPipelineId: v.string(),
      requestId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: DeliveryPipelineSchema,
  response: OperationSchema,
})

export const getV1ParentJobRunsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListJobRunsResponseSchema,
})

export const getV1ParentReleasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReleasesResponseSchema,
})

export const postV1ParentReleasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      releaseId: v.string(),
      requestId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ReleaseSchema,
  response: OperationSchema,
})

export const getV1ParentRolloutsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRolloutsResponseSchema,
})

export const postV1ParentRolloutsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      rolloutId: v.string(),
      startingPhaseId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: RolloutSchema,
  response: OperationSchema,
})

export const getV1ParentTargetsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTargetsResponseSchema,
})

export const postV1ParentTargetsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      targetId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: TargetSchema,
  response: OperationSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'options.requestedPolicyVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const postV1RolloutIgnoreJobHandler = defineHandler({
  param: v.object({ rollout: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: IgnoreJobRequestSchema,
  response: IgnoreJobResponseSchema,
})

export const postV1RolloutRetryJobHandler = defineHandler({
  param: v.object({ rollout: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RetryJobRequestSchema,
  response: RetryJobResponseSchema,
})
