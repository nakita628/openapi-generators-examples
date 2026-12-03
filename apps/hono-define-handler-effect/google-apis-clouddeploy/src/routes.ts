import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AbandonReleaseRequestSchema = Schema.Struct({}).annotate({
  description: 'The request object used by `AbandonRelease`.',
})

export type AbandonReleaseRequest = Schema.Schema.Type<typeof AbandonReleaseRequestSchema>

export const AbandonReleaseResponseSchema = Schema.Struct({}).annotate({
  description: 'The response object for `AbandonRelease`.',
})

export type AbandonReleaseResponse = Schema.Schema.Type<typeof AbandonReleaseResponseSchema>

export const AdvanceChildRolloutJobSchema = Schema.Struct({}).annotate({
  description: 'An advanceChildRollout Job.',
})

export type AdvanceChildRolloutJob = Schema.Schema.Type<typeof AdvanceChildRolloutJobSchema>

export const AdvanceChildRolloutJobRunSchema = Schema.Struct({
  rollout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      readOnly: true,
    }),
  ),
  rolloutPhaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. the ID of the ChildRollout's Phase.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'AdvanceChildRolloutJobRun contains information specific to a advanceChildRollout `JobRun`.',
})

export type AdvanceChildRolloutJobRun = Schema.Schema.Type<typeof AdvanceChildRolloutJobRunSchema>

export const AdvanceRolloutRequestSchema = Schema.Struct({
  phaseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The phase ID to advance the `Rollout` to.' }),
  ),
}).annotate({ description: 'The request object used by `AdvanceRollout`.' })

export type AdvanceRolloutRequest = Schema.Schema.Type<typeof AdvanceRolloutRequestSchema>

export const AdvanceRolloutResponseSchema = Schema.Struct({}).annotate({
  description: 'The response object from `AdvanceRollout`.',
})

export type AdvanceRolloutResponse = Schema.Schema.Type<typeof AdvanceRolloutResponseSchema>

export const AnthosClusterSchema = Schema.Struct({
  membership: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Membership of the GKE Hub-registered cluster to which to apply the Skaffold configuration. Format is `projects/{project}/locations/{location}/memberships/{membership_name}`.',
    }),
  ),
}).annotate({ description: 'Information specifying an Anthos Cluster.' })

export type AnthosCluster = Schema.Schema.Type<typeof AnthosClusterSchema>

export const ApproveRolloutRequestSchema = Schema.Struct({
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Required. True = approve; false = reject' }),
  ),
}).annotate({ description: 'The request object used by `ApproveRollout`.' })

export type ApproveRolloutRequest = Schema.Schema.Type<typeof ApproveRolloutRequestSchema>

export const ApproveRolloutResponseSchema = Schema.Struct({}).annotate({
  description: 'The response object from `ApproveRollout`.',
})

export type ApproveRolloutResponse = Schema.Schema.Type<typeof ApproveRolloutResponseSchema>

export const AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type AuditLogConfig = Schema.Schema.Type<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type AuditConfig = Schema.Schema.Type<typeof AuditConfigSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const BuildArtifactSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({ description: 'Image name in Skaffold configuration.' }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Image tag to use. This will generally be the full path to an image, such as "gcr.io/my-project/busybox:1.2.3" or "gcr.io/my-project/busybox@sha256:abc123".',
    }),
  ),
}).annotate({ description: 'Description of an a image to use during Skaffold rendering.' })

export type BuildArtifact = Schema.Schema.Type<typeof BuildArtifactSchema>

export const CanaryDeploymentSchema = Schema.Struct({
  percentages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Required. The percentage based deployments that will occur as a part of a `Rollout`. List is expected in ascending order and each integer n is 0 <= n < 100.',
    }),
  ),
  verify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to run verify tests after each percentage deployment.',
    }),
  ),
}).annotate({ description: 'CanaryDeployment represents the canary deployment configuration' })

export type CanaryDeployment = Schema.Schema.Type<typeof CanaryDeploymentSchema>

export const PhaseConfigSchema = Schema.Struct({
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Percentage deployment for the phase.',
    }),
  ),
  phaseId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID to assign to the `Rollout` phase. This value must consist of lower-case letters, numbers, and hyphens, start with a letter and end with a letter or a number, and have a max length of 63 characters. In other words, it must match the following regex: `^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$`.',
    }),
  ),
  profiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Skaffold profiles to use when rendering the manifest for this phase. These are in addition to the profiles list specified in the `DeliveryPipeline` stage.',
    }),
  ),
  verify: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run verify tests after the deployment.' }),
  ),
}).annotate({
  description:
    'PhaseConfig represents the configuration for a phase in the custom canary deployment.',
})

export type PhaseConfig = Schema.Schema.Type<typeof PhaseConfigSchema>

export const CustomCanaryDeploymentSchema = Schema.Struct({
  phaseConfigs: Schema.optionalKey(
    Schema.Array(PhaseConfigSchema).annotate({
      description:
        'Required. Configuration for each phase in the canary deployment in the order executed.',
    }),
  ),
}).annotate({
  description: 'CustomCanaryDeployment represents the custom canary deployment configuration.',
})

export type CustomCanaryDeployment = Schema.Schema.Type<typeof CustomCanaryDeploymentSchema>

export const CloudRunConfigSchema = Schema.Struct({
  automaticTrafficControl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether Cloud Deploy should update the traffic stanza in a Cloud Run Service on the user's behalf to facilitate traffic splitting. This is required to be true for CanaryDeployments, but optional for CustomCanaryDeployments.",
    }),
  ),
}).annotate({ description: 'CloudRunConfig contains the Cloud Run runtime configuration.' })

export type CloudRunConfig = Schema.Schema.Type<typeof CloudRunConfigSchema>

export const GatewayServiceMeshSchema = Schema.Struct({
  deployment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified HTTPRoute and Service.',
    }),
  ),
  httpRoute: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the Gateway API HTTPRoute.' }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the Kubernetes Service.' }),
  ),
}).annotate({
  description: 'Information about the Kubernetes Gateway API service mesh configuration.',
})

export type GatewayServiceMesh = Schema.Schema.Type<typeof GatewayServiceMeshSchema>

export const ServiceNetworkingSchema = Schema.Struct({
  deployment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified Service.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the Kubernetes Service.' }),
  ),
}).annotate({ description: 'Information about the Kubernetes Service networking configuration.' })

export type ServiceNetworking = Schema.Schema.Type<typeof ServiceNetworkingSchema>

export const KubernetesConfigSchema = Schema.Struct({
  gatewayServiceMesh: Schema.optionalKey(
    GatewayServiceMeshSchema.annotate({
      description: 'Kubernetes Gateway API service mesh configuration.',
    }),
  ),
  serviceNetworking: Schema.optionalKey(
    ServiceNetworkingSchema.annotate({
      description: 'Kubernetes Service networking configuration.',
    }),
  ),
}).annotate({ description: 'KubernetesConfig contains the Kubernetes runtime configuration.' })

export type KubernetesConfig = Schema.Schema.Type<typeof KubernetesConfigSchema>

export const RuntimeConfigSchema = Schema.Struct({
  cloudRun: Schema.optionalKey(
    CloudRunConfigSchema.annotate({ description: 'Cloud Run runtime configuration.' }),
  ),
  kubernetes: Schema.optionalKey(
    KubernetesConfigSchema.annotate({ description: 'Kubernetes runtime configuration.' }),
  ),
}).annotate({
  description:
    'RuntimeConfig contains the runtime specific configurations for a deployment strategy.',
})

export type RuntimeConfig = Schema.Schema.Type<typeof RuntimeConfigSchema>

export const CanarySchema = Schema.Struct({
  canaryDeployment: Schema.optionalKey(
    CanaryDeploymentSchema.annotate({
      description: 'Configures the progressive based deployment for a Target.',
    }),
  ),
  customCanaryDeployment: Schema.optionalKey(
    CustomCanaryDeploymentSchema.annotate({
      description:
        'Configures the progressive based deployment for a Target, but allows customizing at the phase level where a phase represents each of the percentage deployments.',
    }),
  ),
  runtimeConfig: Schema.optionalKey(
    RuntimeConfigSchema.annotate({
      description:
        'Optional. Runtime specific configurations for the deployment strategy. The runtime configuration is used to determine how Cloud Deploy will split traffic to enable a progressive deployment.',
    }),
  ),
}).annotate({ description: 'Canary represents the canary deployment strategy.' })

export type Canary = Schema.Schema.Type<typeof CanarySchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CancelRolloutRequestSchema = Schema.Struct({}).annotate({
  description: 'The request object used by `CancelRollout`.',
})

export type CancelRolloutRequest = Schema.Schema.Type<typeof CancelRolloutRequestSchema>

export const CancelRolloutResponseSchema = Schema.Struct({}).annotate({
  description: 'The response object from `CancelRollout`.',
})

export type CancelRolloutResponse = Schema.Schema.Type<typeof CancelRolloutResponseSchema>

export const CreateChildRolloutJobSchema = Schema.Struct({}).annotate({
  description: 'A createChildRollout Job.',
})

export type CreateChildRolloutJob = Schema.Schema.Type<typeof CreateChildRolloutJobSchema>

export const DeployJobSchema = Schema.Struct({}).annotate({ description: 'A deploy Job.' })

export type DeployJob = Schema.Schema.Type<typeof DeployJobSchema>

export const VerifyJobSchema = Schema.Struct({}).annotate({ description: 'A verify Job.' })

export type VerifyJob = Schema.Schema.Type<typeof VerifyJobSchema>

export const JobSchema = Schema.Struct({
  advanceChildRolloutJob: Schema.optionalKey(
    AdvanceChildRolloutJobSchema.annotate({
      description: 'Output only. An advanceChildRollout Job.',
      readOnly: true,
    }),
  ),
  createChildRolloutJob: Schema.optionalKey(
    CreateChildRolloutJobSchema.annotate({
      description: 'Output only. A createChildRollout Job.',
      readOnly: true,
    }),
  ),
  deployJob: Schema.optionalKey(
    DeployJobSchema.annotate({ description: 'Output only. A deploy Job.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the Job.', readOnly: true }),
  ),
  jobRun: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the `JobRun` responsible for the most recent invocation of this Job.',
      readOnly: true,
    }),
  ),
  skipMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information on why the Job was skipped, if available.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'DISABLED',
      'IN_PROGRESS',
      'SUCCEEDED',
      'FAILED',
      'ABORTED',
      'SKIPPED',
      'IGNORED',
    ]).annotate({ description: 'Output only. The current state of the Job.', readOnly: true }),
  ),
  verifyJob: Schema.optionalKey(
    VerifyJobSchema.annotate({ description: 'Output only. A verify Job.', readOnly: true }),
  ),
}).annotate({ description: 'Job represents an operation for a `Rollout`.' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const ChildRolloutJobsSchema = Schema.Struct({
  advanceRolloutJobs: Schema.optionalKey(
    Schema.Array(JobSchema).annotate({
      description: 'Output only. List of AdvanceChildRolloutJobs',
      readOnly: true,
    }),
  ),
  createRolloutJobs: Schema.optionalKey(
    Schema.Array(JobSchema).annotate({
      description: 'Output only. List of CreateChildRolloutJobs',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'ChildRollouts job composition' })

export type ChildRolloutJobs = Schema.Schema.Type<typeof ChildRolloutJobsSchema>

export const CloudRunLocationSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The location for the Cloud Run Service. Format must be `projects/{project}/locations/{location}`.',
    }),
  ),
}).annotate({ description: 'Information specifying where to deploy a Cloud Run Service.' })

export type CloudRunLocation = Schema.Schema.Type<typeof CloudRunLocationSchema>

export const CloudRunMetadataSchema = Schema.Struct({
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The Cloud Run Revision id associated with a `Rollout`.',
      readOnly: true,
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the Cloud Run Service that is associated with a `Rollout`. Format is projects/{project}/locations/{location}/services/{service}.',
      readOnly: true,
    }),
  ),
  serviceUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The Cloud Run Service urls that are associated with a `Rollout`.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'CloudRunMetadata contains information from a Cloud Run deployment.' })

export type CloudRunMetadata = Schema.Schema.Type<typeof CloudRunMetadataSchema>

export const CloudRunRenderMetadataSchema = Schema.Struct({
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the Cloud Run Service in the rendered manifest. Format is projects/{project}/locations/{location}/services/{service}.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'CloudRunRenderMetadata contains Cloud Run information associated with a `Release` render.',
})

export type CloudRunRenderMetadata = Schema.Schema.Type<typeof CloudRunRenderMetadataSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const SkaffoldVersionSchema = Schema.Struct({
  maintenanceModeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which this version of skaffold will enter maintenance mode.',
    }),
  ),
  supportEndDate: Schema.optionalKey(
    DateSchema.annotate({
      description: 'Date when this version is expected to no longer be supported.',
    }),
  ),
  supportExpirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which this version of skaffold will no longer be supported.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Release version number. For example, "1.20.3".' }),
  ),
}).annotate({ description: 'Details of a supported Skaffold version.' })

export type SkaffoldVersion = Schema.Schema.Type<typeof SkaffoldVersionSchema>

export const ConfigSchema = Schema.Struct({
  defaultSkaffoldVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Default Skaffold version that is assigned when a Release is created without specifying a Skaffold version.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the configuration.' })),
  supportedVersions: Schema.optionalKey(
    Schema.Array(SkaffoldVersionSchema).annotate({
      description: 'All supported versions of Skaffold.',
    }),
  ),
}).annotate({ description: 'Service-wide configuration.' })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const CreateChildRolloutJobRunSchema = Schema.Struct({
  rollout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      readOnly: true,
    }),
  ),
  rolloutPhaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the childRollout Phase initiated by this JobRun.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'CreateChildRolloutJobRun contains information specific to a createChildRollout `JobRun`.',
})

export type CreateChildRolloutJobRun = Schema.Schema.Type<typeof CreateChildRolloutJobRunSchema>

export const DefaultPoolSchema = Schema.Struct({
  artifactStorage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
    }),
  ),
}).annotate({ description: 'Execution using the default Cloud Build pool.' })

export type DefaultPool = Schema.Schema.Type<typeof DefaultPoolSchema>

export const PipelineReadyConditionSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the Pipeline is in a valid state. Otherwise at least one condition in `PipelineCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Pipeline.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time the condition was updated.' }),
  ),
}).annotate({
  description: 'PipelineReadyCondition contains information around the status of the Pipeline.',
})

export type PipelineReadyCondition = Schema.Schema.Type<typeof PipelineReadyConditionSchema>

export const TargetsPresentConditionSchema = Schema.Struct({
  missingTargets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of Target names that do not exist. For example, projects/{project_id}/locations/{location_name}/targets/{target_name}.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "True if there aren't any missing Targets." }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time the condition was updated.' }),
  ),
}).annotate({
  description:
    'TargetsPresentCondition contains information on any Targets defined in the Delivery Pipeline that do not actually exist.',
})

export type TargetsPresentCondition = Schema.Schema.Type<typeof TargetsPresentConditionSchema>

export const TargetsTypeConditionSchema = Schema.Struct({
  errorDetails: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable error message.' }),
  ),
  status: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the targets are all a comparable type. For example this is true if all targets are GKE clusters. This is false if some targets are Cloud Run targets and others are GKE clusters.',
    }),
  ),
}).annotate({
  description:
    'TargetsTypeCondition contains information on whether the Targets defined in the Delivery Pipeline are of the same type.',
})

export type TargetsTypeCondition = Schema.Schema.Type<typeof TargetsTypeConditionSchema>

export const PipelineConditionSchema = Schema.Struct({
  pipelineReadyCondition: Schema.optionalKey(
    PipelineReadyConditionSchema.annotate({
      description: "Details around the Pipeline's overall status.",
    }),
  ),
  targetsPresentCondition: Schema.optionalKey(
    TargetsPresentConditionSchema.annotate({
      description: 'Details around targets enumerated in the pipeline.',
    }),
  ),
  targetsTypeCondition: Schema.optionalKey(
    TargetsTypeConditionSchema.annotate({
      description:
        'Details on the whether the targets enumerated in the pipeline are of the same type.',
    }),
  ),
}).annotate({
  description: 'PipelineCondition contains all conditions relevant to a Delivery Pipeline.',
})

export type PipelineCondition = Schema.Schema.Type<typeof PipelineConditionSchema>

export const StandardSchema = Schema.Struct({
  verify: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to verify a deployment.' }),
  ),
}).annotate({ description: 'Standard represents the standard deployment strategy.' })

export type Standard = Schema.Schema.Type<typeof StandardSchema>

export const StrategySchema = Schema.Struct({
  canary: Schema.optionalKey(
    CanarySchema.annotate({
      description:
        'Canary deployment strategy provides progressive percentage based deployments to a Target.',
    }),
  ),
  standard: Schema.optionalKey(
    StandardSchema.annotate({
      description:
        'Standard deployment strategy executes a single deploy and allows verifying the deployment.',
    }),
  ),
}).annotate({ description: 'Strategy contains deployment strategy information.' })

export type Strategy = Schema.Schema.Type<typeof StrategySchema>

export const StageSchema = Schema.Struct({
  profiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Skaffold profiles to use when rendering the manifest for this stage's `Target`.",
    }),
  ),
  strategy: Schema.optionalKey(
    StrategySchema.annotate({
      description: 'Optional. The strategy to use for a `Rollout` to this stage.',
    }),
  ),
  targetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target_id to which this stage points. This field refers exclusively to the last segment of a target name. For example, this field would just be `my-target` (rather than `projects/project/locations/location/targets/my-target`). The location of the `Target` is inferred to be the same as the location of the `DeliveryPipeline` that contains this `Stage`.',
    }),
  ),
}).annotate({ description: 'Stage specifies a location to which to deploy.' })

export type Stage = Schema.Schema.Type<typeof StageSchema>

export const SerialPipelineSchema = Schema.Struct({
  stages: Schema.optionalKey(
    Schema.Array(StageSchema).annotate({
      description:
        'Each stage specifies configuration for a `Target`. The ordering of this list defines the promotion flow.',
    }),
  ),
}).annotate({
  description: 'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
})

export type SerialPipeline = Schema.Schema.Type<typeof SerialPipelineSchema>

export const DeliveryPipelineSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
    }),
  ),
  condition: Schema.optionalKey(
    PipelineConditionSchema.annotate({
      description: 'Output only. Information around the state of the Delivery Pipeline.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the pipeline was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the `DeliveryPipeline`. Max length is 255 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
    }),
  ),
  serialPipeline: Schema.optionalKey(
    SerialPipelineSchema.annotate({
      description: 'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
    }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier of the `DeliveryPipeline`.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Most recent time at which the pipeline was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A `DeliveryPipeline` resource in the Google Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress.',
})

export type DeliveryPipeline = Schema.Schema.Type<typeof DeliveryPipelineSchema>

export const DeliveryPipelineNotificationEventSchema = Schema.Struct({
  deliveryPipeline: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the `Delivery Pipeline`.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Debug message for when a notification fails to send.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'TYPE_PUBSUB_NOTIFICATION_FAILURE',
      'TYPE_RENDER_STATUES_CHANGE',
    ]).annotate({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' }),
  ),
}).annotate({
  description:
    'Payload proto for "clouddeploy.googleapis.com/deliverypipeline_notification" Platform Log event that describes the failure to send delivery pipeline status change Pub/Sub notification.',
})

export type DeliveryPipelineNotificationEvent = Schema.Schema.Type<
  typeof DeliveryPipelineNotificationEventSchema
>

export const DeployJobRunMetadataSchema = Schema.Struct({
  cloudRun: Schema.optionalKey(
    CloudRunMetadataSchema.annotate({
      description:
        'Output only. The name of the Cloud Run Service that is associated with a `DeployJobRun`.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'DeployJobRunMetadata surfaces information associated with a `DeployJobRun` to the user.',
})

export type DeployJobRunMetadata = Schema.Schema.Type<typeof DeployJobRunMetadataSchema>

export const DeployJobRunSchema = Schema.Struct({
  build: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the Cloud Build `Build` object that is used to deploy. Format is projects/{project}/locations/{location}/builds/{build}.',
      readOnly: true,
    }),
  ),
  failureCause: Schema.optionalKey(
    Schema.Literals([
      'FAILURE_CAUSE_UNSPECIFIED',
      'CLOUD_BUILD_UNAVAILABLE',
      'EXECUTION_FAILED',
      'DEADLINE_EXCEEDED',
      'MISSING_RESOURCES_FOR_CANARY',
      'CLOUD_BUILD_REQUEST_FAILED',
    ]).annotate({
      description:
        'Output only. The reason the deploy failed. This will always be unspecified while the deploy is in progress or if it succeeded.',
      readOnly: true,
    }),
  ),
  failureMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information about the deploy failure, if available.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    DeployJobRunMetadataSchema.annotate({
      description: 'Output only. Metadata containing information about the deploy job run.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'DeployJobRun contains information specific to a deploy `JobRun`.' })

export type DeployJobRun = Schema.Schema.Type<typeof DeployJobRunSchema>

export const DeploymentJobsSchema = Schema.Struct({
  deployJob: Schema.optionalKey(
    JobSchema.annotate({
      description: 'Output only. The deploy Job. This is the first job run in the phase.',
      readOnly: true,
    }),
  ),
  verifyJob: Schema.optionalKey(
    JobSchema.annotate({
      description: 'Output only. The verify Job. Runs after a deploy if the deploy succeeds.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Deployment job composition.' })

export type DeploymentJobs = Schema.Schema.Type<typeof DeploymentJobsSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const PrivatePoolSchema = Schema.Struct({
  artifactStorage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
    }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource name of the Cloud Build worker pool to use. The format is `projects/{project}/locations/{location}/workerPools/{pool}`.',
    }),
  ),
}).annotate({ description: 'Execution using a private Cloud Build pool.' })

export type PrivatePool = Schema.Schema.Type<typeof PrivatePoolSchema>

export const ExecutionConfigSchema = Schema.Struct({
  artifactStorage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cloud Storage location in which to store execution outputs. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
    }),
  ),
  defaultPool: Schema.optionalKey(
    DefaultPoolSchema.annotate({ description: 'Optional. Use default Cloud Build pool.' }),
  ),
  executionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Execution timeout for a Cloud Build Execution. This must be between 10m and 24h in seconds format. If unspecified, a default timeout of 1h is used.',
    }),
  ),
  privatePool: Schema.optionalKey(
    PrivatePoolSchema.annotate({ description: 'Optional. Use private Cloud Build pool.' }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) is used.',
    }),
  ),
  usages: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['EXECUTION_ENVIRONMENT_USAGE_UNSPECIFIED', 'RENDER', 'DEPLOY', 'VERIFY']),
    ).annotate({ description: 'Required. Usages when this configuration should be applied.' }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name of the `WorkerPool`, with the format `projects/{project}/locations/{location}/workerPools/{worker_pool}`. If this optional field is unspecified, the default Cloud Build pool will be used.',
    }),
  ),
}).annotate({ description: 'Configuration of the environment to use when calling Skaffold.' })

export type ExecutionConfig = Schema.Schema.Type<typeof ExecutionConfigSchema>

export const GkeClusterSchema = Schema.Struct({
  cluster: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Information specifying a GKE Cluster. Format is `projects/{project_id}/locations/{location_id}/clusters/{cluster_id}.',
    }),
  ),
  internalIp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, `cluster` is accessed using the private IP address of the control plane endpoint. Otherwise, the default IP address of the control plane endpoint is used. The default IP address is the private IP address for clusters with private control-plane endpoints and the public IP address otherwise. Only specify this option when `cluster` is a [private GKE cluster](https://cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept).',
    }),
  ),
}).annotate({ description: 'Information specifying a GKE Cluster.' })

export type GkeCluster = Schema.Schema.Type<typeof GkeClusterSchema>

export const IgnoreJobRequestSchema = Schema.Struct({
  jobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The job ID for the Job to ignore.' }),
  ),
  phaseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The phase ID the Job to ignore belongs to.' }),
  ),
}).annotate({ description: 'The request object used by `IgnoreJob`.' })

export type IgnoreJobRequest = Schema.Schema.Type<typeof IgnoreJobRequestSchema>

export const IgnoreJobResponseSchema = Schema.Struct({}).annotate({
  description: 'The response object from `IgnoreJob`.',
})

export type IgnoreJobResponse = Schema.Schema.Type<typeof IgnoreJobResponseSchema>

export const VerifyJobRunSchema = Schema.Struct({
  artifactUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URI of a directory containing the verify artifacts. This contains the Skaffold event log.',
      readOnly: true,
    }),
  ),
  build: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the Cloud Build `Build` object that is used to verify. Format is projects/{project}/locations/{location}/builds/{build}.',
      readOnly: true,
    }),
  ),
  eventLogPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. File path of the Skaffold event log relative to the artifact URI.',
      readOnly: true,
    }),
  ),
  failureCause: Schema.optionalKey(
    Schema.Literals([
      'FAILURE_CAUSE_UNSPECIFIED',
      'CLOUD_BUILD_UNAVAILABLE',
      'EXECUTION_FAILED',
      'DEADLINE_EXCEEDED',
      'VERIFICATION_CONFIG_NOT_FOUND',
      'CLOUD_BUILD_REQUEST_FAILED',
    ]).annotate({
      description:
        'Output only. The reason the verify failed. This will always be unspecified while the verify is in progress or if it succeeded.',
      readOnly: true,
    }),
  ),
  failureMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information about the verify failure, if available.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'VerifyJobRun contains information specific to a verify `JobRun`.' })

export type VerifyJobRun = Schema.Schema.Type<typeof VerifyJobRunSchema>

export const JobRunSchema = Schema.Struct({
  advanceChildRolloutJobRun: Schema.optionalKey(
    AdvanceChildRolloutJobRunSchema.annotate({
      description: 'Output only. Information specific to an advanceChildRollout `JobRun`',
      readOnly: true,
    }),
  ),
  createChildRolloutJobRun: Schema.optionalKey(
    CreateChildRolloutJobRunSchema.annotate({
      description: 'Output only. Information specific to a createChildRollout `JobRun`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `JobRun` was created.',
      readOnly: true,
    }),
  ),
  deployJobRun: Schema.optionalKey(
    DeployJobRunSchema.annotate({
      description: 'Output only. Information specific to a deploy `JobRun`.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `JobRun` ended.',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      readOnly: true,
    }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the `Rollout` job this `JobRun` corresponds to.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Name of the `JobRun`. Format is projects/{project}/locations/{location}/ deliveryPipelines/{deliveryPipeline}/releases/{releases}/rollouts/ {rollouts}/jobRuns/{uuid}.',
    }),
  ),
  phaseId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the `Rollout` phase this `JobRun` belongs in.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `JobRun` was started.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'IN_PROGRESS',
      'SUCCEEDED',
      'FAILED',
      'TERMINATING',
      'TERMINATED',
    ]).annotate({ description: 'Output only. The current state of the `JobRun`.', readOnly: true }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier of the `JobRun`.',
      readOnly: true,
    }),
  ),
  verifyJobRun: Schema.optionalKey(
    VerifyJobRunSchema.annotate({
      description: 'Output only. Information specific to a verify `JobRun`.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A `JobRun` resource in the Google Cloud Deploy API. A `JobRun` contains information of a single `Rollout` job evaluation.',
})

export type JobRun = Schema.Schema.Type<typeof JobRunSchema>

export const JobRunNotificationEventSchema = Schema.Struct({
  jobRun: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the `JobRun`.' })),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Debug message for when a notification fails to send.' }),
  ),
  pipelineUid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the `DeliveryPipeline`.' }),
  ),
  releaseUid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the `Release`.' }),
  ),
  rolloutUid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the `Rollout`.' }),
  ),
  targetId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the `Target`.' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'TYPE_PUBSUB_NOTIFICATION_FAILURE',
      'TYPE_RENDER_STATUES_CHANGE',
    ]).annotate({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' }),
  ),
}).annotate({
  description:
    'Payload proto for "clouddeploy.googleapis.com/jobrun_notification" Platform Log event that describes the failure to send JobRun resource update Pub/Sub notification.',
})

export type JobRunNotificationEvent = Schema.Schema.Type<typeof JobRunNotificationEventSchema>

export const ListDeliveryPipelinesResponseSchema = Schema.Struct({
  deliveryPipelines: Schema.optionalKey(
    Schema.Array(DeliveryPipelineSchema).annotate({
      description: 'The `DeliveryPipeline` objects.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'The response object from `ListDeliveryPipelines`.' })

export type ListDeliveryPipelinesResponse = Schema.Schema.Type<
  typeof ListDeliveryPipelinesResponseSchema
>

export const ListJobRunsResponseSchema = Schema.Struct({
  jobRuns: Schema.optionalKey(
    Schema.Array(JobRunSchema).annotate({ description: 'The `JobRun` objects.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached' }),
  ),
}).annotate({
  description: 'ListJobRunsResponse is the response object returned by `ListJobRuns`.',
})

export type ListJobRunsResponse = Schema.Schema.Type<typeof ListJobRunsResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const ReleaseReadyConditionSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the Release is in a valid state. Otherwise at least one condition in `ReleaseCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Release.',
    }),
  ),
}).annotate({
  description:
    'ReleaseReadyCondition contains information around the status of the Release. If a release is not ready, you cannot create a rollout with the release.',
})

export type ReleaseReadyCondition = Schema.Schema.Type<typeof ReleaseReadyConditionSchema>

export const SkaffoldSupportedConditionSchema = Schema.Struct({
  maintenanceModeTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time at which this release's version of skaffold will enter maintenance mode.",
    }),
  ),
  skaffoldSupportState: Schema.optionalKey(
    Schema.Literals([
      'SKAFFOLD_SUPPORT_STATE_UNSPECIFIED',
      'SKAFFOLD_SUPPORT_STATE_SUPPORTED',
      'SKAFFOLD_SUPPORT_STATE_MAINTENANCE_MODE',
      'SKAFFOLD_SUPPORT_STATE_UNSUPPORTED',
    ]).annotate({
      description: "The skaffold support state for this release's version of skaffold.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the version of skaffold used by this release is supported.',
    }),
  ),
  supportExpirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time at which this release's version of skaffold will no longer be supported.",
    }),
  ),
}).annotate({
  description:
    "SkaffoldSupportedCondition contains information about when support for the release's version of skaffold ends.",
})

export type SkaffoldSupportedCondition = Schema.Schema.Type<typeof SkaffoldSupportedConditionSchema>

export const ReleaseConditionSchema = Schema.Struct({
  releaseReadyCondition: Schema.optionalKey(
    ReleaseReadyConditionSchema.annotate({
      description: "Details around the Releases's overall status.",
    }),
  ),
  skaffoldSupportedCondition: Schema.optionalKey(
    SkaffoldSupportedConditionSchema.annotate({
      description: "Details around the support state of the release's skaffold version.",
    }),
  ),
}).annotate({ description: 'ReleaseCondition contains all conditions relevant to a Release.' })

export type ReleaseCondition = Schema.Schema.Type<typeof ReleaseConditionSchema>

export const PhaseArtifactSchema = Schema.Struct({
  manifestPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. File path of the rendered manifest relative to the URI.',
      readOnly: true,
    }),
  ),
  skaffoldConfigPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. File path of the resolved Skaffold configuration relative to the URI.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Contains the paths to the artifacts, relative to the URI, for a phase.',
})

export type PhaseArtifact = Schema.Schema.Type<typeof PhaseArtifactSchema>

export const TargetArtifactSchema = Schema.Struct({
  artifactUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URI of a directory containing the artifacts. This contains deployment configuration used by Skaffold during a rollout, and all paths are relative to this location.',
      readOnly: true,
    }),
  ),
  manifestPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. File path of the rendered manifest relative to the URI.',
      readOnly: true,
    }),
  ),
  phaseArtifacts: Schema.optionalKey(
    Schema.Record(Schema.String, PhaseArtifactSchema).annotate({
      description: 'Output only. Map from the phase ID to the phase artifacts for the `Target`.',
      readOnly: true,
    }),
  ),
  skaffoldConfigPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. File path of the resolved Skaffold configuration relative to the URI.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The artifacts produced by a target render operation.' })

export type TargetArtifact = Schema.Schema.Type<typeof TargetArtifactSchema>

export const RenderMetadataSchema = Schema.Struct({
  cloudRun: Schema.optionalKey(
    CloudRunRenderMetadataSchema.annotate({
      description: 'Output only. Metadata associated with rendering for Cloud Run.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'RenderMetadata includes information associated with a `Release` render.',
})

export type RenderMetadata = Schema.Schema.Type<typeof RenderMetadataSchema>

export const TargetRenderSchema = Schema.Struct({
  failureCause: Schema.optionalKey(
    Schema.Literals([
      'FAILURE_CAUSE_UNSPECIFIED',
      'CLOUD_BUILD_UNAVAILABLE',
      'EXECUTION_FAILED',
      'CLOUD_BUILD_REQUEST_FAILED',
    ]).annotate({
      description:
        'Output only. Reason this render failed. This will always be unspecified while the render in progress.',
      readOnly: true,
    }),
  ),
  failureMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information about the render failure, if available.',
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    RenderMetadataSchema.annotate({
      description: 'Output only. Metadata related to the `Release` render for this Target.',
      readOnly: true,
    }),
  ),
  renderingBuild: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the Cloud Build `Build` object that is used to render the manifest for this target. Format is `projects/{project}/locations/{location}/builds/{build}`.',
      readOnly: true,
    }),
  ),
  renderingState: Schema.optionalKey(
    Schema.Literals([
      'TARGET_RENDER_STATE_UNSPECIFIED',
      'SUCCEEDED',
      'FAILED',
      'IN_PROGRESS',
    ]).annotate({
      description: 'Output only. Current state of the render operation for this Target.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Details of rendering for a single target.' })

export type TargetRender = Schema.Schema.Type<typeof TargetRenderSchema>

export const MultiTargetSchema = Schema.Struct({
  targetIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The target_ids of this multiTarget.',
    }),
  ),
}).annotate({ description: 'Information specifying a multiTarget.' })

export type MultiTarget = Schema.Schema.Type<typeof MultiTargetSchema>

export const TargetSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
    }),
  ),
  anthosCluster: Schema.optionalKey(
    AnthosClusterSchema.annotate({ description: 'Information specifying an Anthos Cluster.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `Target` was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description of the `Target`. Max length is 255 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  executionConfigs: Schema.optionalKey(
    Schema.Array(ExecutionConfigSchema).annotate({
      description:
        'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
    }),
  ),
  gke: Schema.optionalKey(
    GkeClusterSchema.annotate({ description: 'Information specifying a GKE Cluster.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
    }),
  ),
  multiTarget: Schema.optionalKey(
    MultiTargetSchema.annotate({ description: 'Information specifying a multiTarget.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
    }),
  ),
  requireApproval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether or not the `Target` requires approval.',
    }),
  ),
  run: Schema.optionalKey(
    CloudRunLocationSchema.annotate({
      description: 'Information specifying a Cloud Run deployment target.',
    }),
  ),
  targetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Resource id of the `Target`.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier of the `Target`.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Most recent time at which the `Target` was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A `Target` resource in the Google Cloud Deploy API. A `Target` defines a location to which a Skaffold configuration can be deployed.',
})

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const ReleaseSchema = Schema.Struct({
  abandoned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether this is an abandoned release.',
      readOnly: true,
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
    }),
  ),
  buildArtifacts: Schema.optionalKey(
    Schema.Array(BuildArtifactSchema).annotate({
      description: 'List of artifacts to pass through to Skaffold command.',
    }),
  ),
  condition: Schema.optionalKey(
    ReleaseConditionSchema.annotate({
      description: 'Output only. Information around the state of the Release.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `Release` was created.',
      readOnly: true,
    }),
  ),
  deliveryPipelineSnapshot: Schema.optionalKey(
    DeliveryPipelineSchema.annotate({
      description: 'Output only. Snapshot of the parent pipeline taken at release creation time.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the `Release`. Max length is 255 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
    }),
  ),
  renderEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the render completed.',
      readOnly: true,
    }),
  ),
  renderStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the render began.',
      readOnly: true,
    }),
  ),
  renderState: Schema.optionalKey(
    Schema.Literals(['RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS']).annotate({
      description: 'Output only. Current state of the render operation.',
      readOnly: true,
    }),
  ),
  skaffoldConfigPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filepath of the Skaffold config inside of the config URI.',
    }),
  ),
  skaffoldConfigUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
    }),
  ),
  skaffoldVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
    }),
  ),
  targetArtifacts: Schema.optionalKey(
    Schema.Record(Schema.String, TargetArtifactSchema).annotate({
      description:
        'Output only. Map from target ID to the target artifacts created during the render operation.',
      readOnly: true,
    }),
  ),
  targetRenders: Schema.optionalKey(
    Schema.Record(Schema.String, TargetRenderSchema).annotate({
      description:
        'Output only. Map from target ID to details of the render operation for that target.',
      readOnly: true,
    }),
  ),
  targetSnapshots: Schema.optionalKey(
    Schema.Array(TargetSchema).annotate({
      description: 'Output only. Snapshot of the targets taken at release creation time.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier of the `Release`.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A `Release` resource in the Google Cloud Deploy API. A `Release` defines a specific Skaffold configuration instance that can be deployed.',
})

export type Release = Schema.Schema.Type<typeof ReleaseSchema>

export const ListReleasesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  releases: Schema.optionalKey(
    Schema.Array(ReleaseSchema).annotate({ description: 'The `Release` objects.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'The response object from `ListReleases`.' })

export type ListReleasesResponse = Schema.Schema.Type<typeof ListReleasesResponseSchema>

export const MetadataSchema = Schema.Struct({
  cloudRun: Schema.optionalKey(
    CloudRunMetadataSchema.annotate({
      description:
        'Output only. The name of the Cloud Run Service that is associated with a `Rollout`.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata includes information associated with a `Rollout`.' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const PhaseSchema = Schema.Struct({
  childRolloutJobs: Schema.optionalKey(
    ChildRolloutJobsSchema.annotate({
      description: 'Output only. ChildRollout job composition.',
      readOnly: true,
    }),
  ),
  deploymentJobs: Schema.optionalKey(
    DeploymentJobsSchema.annotate({
      description: 'Output only. Deployment job composition.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the Phase.', readOnly: true }),
  ),
  skipMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Additional information on why the Phase was skipped, if available.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'IN_PROGRESS',
      'SUCCEEDED',
      'FAILED',
      'ABORTED',
      'SKIPPED',
    ]).annotate({ description: 'Output only. Current state of the Phase.', readOnly: true }),
  ),
}).annotate({
  description:
    'Phase represents a collection of jobs that are logically grouped together for a `Rollout`.',
})

export type Phase = Schema.Schema.Type<typeof PhaseSchema>

export const RolloutSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
    }),
  ),
  approvalState: Schema.optionalKey(
    Schema.Literals([
      'APPROVAL_STATE_UNSPECIFIED',
      'NEEDS_APPROVAL',
      'DOES_NOT_NEED_APPROVAL',
      'APPROVED',
      'REJECTED',
    ]).annotate({ description: 'Output only. Approval state of the `Rollout`.', readOnly: true }),
  ),
  approveTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `Rollout` was approved.',
      readOnly: true,
    }),
  ),
  controllerRollout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `Rollout` was created.',
      readOnly: true,
    }),
  ),
  deployEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `Rollout` finished deploying.',
      readOnly: true,
    }),
  ),
  deployFailureCause: Schema.optionalKey(
    Schema.Literals([
      'FAILURE_CAUSE_UNSPECIFIED',
      'CLOUD_BUILD_UNAVAILABLE',
      'EXECUTION_FAILED',
      'DEADLINE_EXCEEDED',
      'RELEASE_FAILED',
      'RELEASE_ABANDONED',
      'VERIFICATION_CONFIG_NOT_FOUND',
      'CLOUD_BUILD_REQUEST_FAILED',
    ]).annotate({
      description:
        'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
      readOnly: true,
    }),
  ),
  deployStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `Rollout` started deploying.',
      readOnly: true,
    }),
  ),
  deployingBuild: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the `Rollout` for user purposes. Max length is 255 characters.',
    }),
  ),
  enqueueTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the `Rollout` was enqueued.',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  failureReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information about the rollout failure, if available.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'Output only. Metadata contains information about the rollout.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
    }),
  ),
  phases: Schema.optionalKey(
    Schema.Array(PhaseSchema).annotate({
      description: 'Output only. The phases that represent the workflows of this `Rollout`.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. Current state of the `Rollout`.', readOnly: true }),
  ),
  targetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of Target to which this `Rollout` is deploying.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier of the `Rollout`.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A `Rollout` resource in the Google Cloud Deploy API. A `Rollout` contains information around a specific deployment to a `Target`.',
})

export type Rollout = Schema.Schema.Type<typeof RolloutSchema>

export const ListRolloutsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  rollouts: Schema.optionalKey(
    Schema.Array(RolloutSchema).annotate({ description: 'The `Rollout` objects.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({
  description: 'ListRolloutsResponse is the response object reutrned by `ListRollouts`.',
})

export type ListRolloutsResponse = Schema.Schema.Type<typeof ListRolloutsResponseSchema>

export const ListTargetsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  targets: Schema.optionalKey(
    Schema.Array(TargetSchema).annotate({ description: 'The `Target` objects.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'The response object from `ListTargets`.' })

export type ListTargetsResponse = Schema.Schema.Type<typeof ListTargetsResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const ReleaseNotificationEventSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Debug message for when a notification fails to send.' }),
  ),
  release: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the `Release`.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'TYPE_PUBSUB_NOTIFICATION_FAILURE',
      'TYPE_RENDER_STATUES_CHANGE',
    ]).annotate({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' }),
  ),
}).annotate({
  description:
    'Payload proto for "clouddeploy.googleapis.com/release_notification" Platform Log event that describes the failure to send release status change Pub/Sub notification.',
})

export type ReleaseNotificationEvent = Schema.Schema.Type<typeof ReleaseNotificationEventSchema>

export const ReleaseRenderEventSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Debug message for when a render transition occurs. Provides further details as rendering progresses through render states.',
    }),
  ),
  release: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the `Release`.' }),
  ),
}).annotate({
  description:
    'Payload proto for "clouddeploy.googleapis.com/release_render" Platform Log event that describes the render status change.',
})

export type ReleaseRenderEvent = Schema.Schema.Type<typeof ReleaseRenderEventSchema>

export const RetryJobRequestSchema = Schema.Struct({
  jobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The job ID for the Job to retry.' }),
  ),
  phaseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The phase ID the Job to retry belongs to.' }),
  ),
}).annotate({ description: 'RetryJobRequest is the request object used by `RetryJob`.' })

export type RetryJobRequest = Schema.Schema.Type<typeof RetryJobRequestSchema>

export const RetryJobResponseSchema = Schema.Struct({}).annotate({
  description: "The response object from 'RetryJob'.",
})

export type RetryJobResponse = Schema.Schema.Type<typeof RetryJobResponseSchema>

export const RolloutNotificationEventSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Debug message for when a notification fails to send.' }),
  ),
  pipelineUid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the `DeliveryPipeline`.' }),
  ),
  releaseUid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the `Release`.' }),
  ),
  rollout: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the `Rollout`.' }),
  ),
  targetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the `Target` that the rollout is deployed to.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'TYPE_PUBSUB_NOTIFICATION_FAILURE',
      'TYPE_RENDER_STATUES_CHANGE',
    ]).annotate({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' }),
  ),
}).annotate({
  description:
    'Payload proto for "clouddeploy.googleapis.com/rollout_notification" Platform Log event that describes the failure to send rollout status change Pub/Sub notification.',
})

export type RolloutNotificationEvent = Schema.Schema.Type<typeof RolloutNotificationEventSchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TargetNotificationEventSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Debug message for when a notification fails to send.' }),
  ),
  target: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the `Target`.' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'TYPE_PUBSUB_NOTIFICATION_FAILURE',
      'TYPE_RENDER_STATUES_CHANGE',
    ]).annotate({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' }),
  ),
}).annotate({
  description:
    'Payload proto for "clouddeploy.googleapis.com/target_notification" Platform Log event that describes the failure to send target status change Pub/Sub notification.',
})

export type TargetNotificationEvent = Schema.Schema.Type<typeof TargetNotificationEventSchema>

export const TerminateJobRunRequestSchema = Schema.Struct({}).annotate({
  description: 'The request object used by `TerminateJobRun`.',
})

export type TerminateJobRunRequest = Schema.Schema.Type<typeof TerminateJobRunRequestSchema>

export const TerminateJobRunResponseSchema = Schema.Struct({}).annotate({
  description: 'The response object from `TerminateJobRun`.',
})

export type TerminateJobRunResponse = Schema.Schema.Type<typeof TerminateJobRunResponseSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowMissing: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      etag: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowMissing: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      requestId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TargetSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1NameAbandonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AbandonReleaseRequestSchema),
  response: Schema.toStandardSchemaV1(AbandonReleaseResponseSchema),
})

export const postV1NameAdvanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdvanceRolloutRequestSchema),
  response: Schema.toStandardSchemaV1(AdvanceRolloutResponseSchema),
})

export const postV1NameApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApproveRolloutRequestSchema),
  response: Schema.toStandardSchemaV1(ApproveRolloutResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameTerminateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TerminateJobRunRequestSchema),
  response: Schema.toStandardSchemaV1(TerminateJobRunResponseSchema),
})

export const getV1ParentDeliveryPipelinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDeliveryPipelinesResponseSchema),
})

export const postV1ParentDeliveryPipelinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      deliveryPipelineId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeliveryPipelineSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentJobRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobRunsResponseSchema),
})

export const getV1ParentReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReleasesResponseSchema),
})

export const postV1ParentReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      releaseId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReleaseSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentRolloutsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRolloutsResponseSchema),
})

export const postV1ParentRolloutsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      rolloutId: Schema.optionalKey(Schema.String),
      startingPhaseId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RolloutSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTargetsResponseSchema),
})

export const postV1ParentTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      targetId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TargetSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'options.requestedPolicyVersion': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})

export const postV1RolloutIgnoreJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rollout: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(IgnoreJobRequestSchema),
  response: Schema.toStandardSchemaV1(IgnoreJobResponseSchema),
})

export const postV1RolloutRetryJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rollout: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RetryJobRequestSchema),
  response: Schema.toStandardSchemaV1(RetryJobResponseSchema),
})
