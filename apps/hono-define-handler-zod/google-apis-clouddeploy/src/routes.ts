import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbandonReleaseRequestSchema = z
  .object({})
  .meta({ description: 'The request object used by `AbandonRelease`.' })

export type AbandonReleaseRequest = z.infer<typeof AbandonReleaseRequestSchema>

export const AbandonReleaseResponseSchema = z
  .object({})
  .meta({ description: 'The response object for `AbandonRelease`.' })

export type AbandonReleaseResponse = z.infer<typeof AbandonReleaseResponseSchema>

export const AdvanceChildRolloutJobSchema = z
  .object({})
  .meta({ description: 'An advanceChildRollout Job.' })

export type AdvanceChildRolloutJob = z.infer<typeof AdvanceChildRolloutJobSchema>

export const AdvanceChildRolloutJobRunSchema = z
  .object({
    rollout: z
      .string()
      .meta({
        description:
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      })
      .exactOptional(),
    rolloutPhaseId: z
      .string()
      .meta({ description: "Output only. the ID of the ChildRollout's Phase.", readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'AdvanceChildRolloutJobRun contains information specific to a advanceChildRollout `JobRun`.',
  })

export type AdvanceChildRolloutJobRun = z.infer<typeof AdvanceChildRolloutJobRunSchema>

export const AdvanceRolloutRequestSchema = z
  .object({
    phaseId: z
      .string()
      .meta({ description: 'Required. The phase ID to advance the `Rollout` to.' })
      .exactOptional(),
  })
  .meta({ description: 'The request object used by `AdvanceRollout`.' })

export type AdvanceRolloutRequest = z.infer<typeof AdvanceRolloutRequestSchema>

export const AdvanceRolloutResponseSchema = z
  .object({})
  .meta({ description: 'The response object from `AdvanceRollout`.' })

export type AdvanceRolloutResponse = z.infer<typeof AdvanceRolloutResponseSchema>

export const AnthosClusterSchema = z
  .object({
    membership: z
      .string()
      .meta({
        description:
          'Membership of the GKE Hub-registered cluster to which to apply the Skaffold configuration. Format is `projects/{project}/locations/{location}/memberships/{membership_name}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information specifying an Anthos Cluster.' })

export type AnthosCluster = z.infer<typeof AnthosClusterSchema>

export const ApproveRolloutRequestSchema = z
  .object({
    approved: z
      .boolean()
      .meta({ description: 'Required. True = approve; false = reject' })
      .exactOptional(),
  })
  .meta({ description: 'The request object used by `ApproveRollout`.' })

export type ApproveRolloutRequest = z.infer<typeof ApproveRolloutRequestSchema>

export const ApproveRolloutResponseSchema = z
  .object({})
  .meta({ description: 'The response object from `ApproveRollout`.' })

export type ApproveRolloutResponse = z.infer<typeof ApproveRolloutResponseSchema>

export const AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const BuildArtifactSchema = z
  .object({
    image: z
      .string()
      .meta({ description: 'Image name in Skaffold configuration.' })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'Image tag to use. This will generally be the full path to an image, such as "gcr.io/my-project/busybox:1.2.3" or "gcr.io/my-project/busybox@sha256:abc123".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of an a image to use during Skaffold rendering.' })

export type BuildArtifact = z.infer<typeof BuildArtifactSchema>

export const CanaryDeploymentSchema = z
  .object({
    percentages: z
      .array(z.int32())
      .meta({
        description:
          'Required. The percentage based deployments that will occur as a part of a `Rollout`. List is expected in ascending order and each integer n is 0 <= n < 100.',
      })
      .exactOptional(),
    verify: z
      .boolean()
      .meta({ description: 'Whether to run verify tests after each percentage deployment.' })
      .exactOptional(),
  })
  .meta({ description: 'CanaryDeployment represents the canary deployment configuration' })

export type CanaryDeployment = z.infer<typeof CanaryDeploymentSchema>

export const PhaseConfigSchema = z
  .object({
    percentage: z
      .int32()
      .meta({ description: 'Required. Percentage deployment for the phase.' })
      .exactOptional(),
    phaseId: z
      .string()
      .meta({
        description:
          'Required. The ID to assign to the `Rollout` phase. This value must consist of lower-case letters, numbers, and hyphens, start with a letter and end with a letter or a number, and have a max length of 63 characters. In other words, it must match the following regex: `^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$`.',
      })
      .exactOptional(),
    profiles: z
      .array(z.string())
      .meta({
        description:
          'Skaffold profiles to use when rendering the manifest for this phase. These are in addition to the profiles list specified in the `DeliveryPipeline` stage.',
      })
      .exactOptional(),
    verify: z
      .boolean()
      .meta({ description: 'Whether to run verify tests after the deployment.' })
      .exactOptional(),
  })
  .meta({
    description:
      'PhaseConfig represents the configuration for a phase in the custom canary deployment.',
  })

export type PhaseConfig = z.infer<typeof PhaseConfigSchema>

export const CustomCanaryDeploymentSchema = z
  .object({
    phaseConfigs: z
      .array(PhaseConfigSchema)
      .meta({
        description:
          'Required. Configuration for each phase in the canary deployment in the order executed.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'CustomCanaryDeployment represents the custom canary deployment configuration.',
  })

export type CustomCanaryDeployment = z.infer<typeof CustomCanaryDeploymentSchema>

export const CloudRunConfigSchema = z
  .object({
    automaticTrafficControl: z
      .boolean()
      .meta({
        description:
          "Whether Cloud Deploy should update the traffic stanza in a Cloud Run Service on the user's behalf to facilitate traffic splitting. This is required to be true for CanaryDeployments, but optional for CustomCanaryDeployments.",
      })
      .exactOptional(),
  })
  .meta({ description: 'CloudRunConfig contains the Cloud Run runtime configuration.' })

export type CloudRunConfig = z.infer<typeof CloudRunConfigSchema>

export const GatewayServiceMeshSchema = z
  .object({
    deployment: z
      .string()
      .meta({
        description:
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified HTTPRoute and Service.',
      })
      .exactOptional(),
    httpRoute: z
      .string()
      .meta({ description: 'Required. Name of the Gateway API HTTPRoute.' })
      .exactOptional(),
    service: z
      .string()
      .meta({ description: 'Required. Name of the Kubernetes Service.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the Kubernetes Gateway API service mesh configuration.' })

export type GatewayServiceMesh = z.infer<typeof GatewayServiceMeshSchema>

export const ServiceNetworkingSchema = z
  .object({
    deployment: z
      .string()
      .meta({
        description:
          'Required. Name of the Kubernetes Deployment whose traffic is managed by the specified Service.',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({ description: 'Required. Name of the Kubernetes Service.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the Kubernetes Service networking configuration.' })

export type ServiceNetworking = z.infer<typeof ServiceNetworkingSchema>

export const KubernetesConfigSchema = z
  .object({
    gatewayServiceMesh: GatewayServiceMeshSchema.meta({
      description: 'Kubernetes Gateway API service mesh configuration.',
    }).exactOptional(),
    serviceNetworking: ServiceNetworkingSchema.meta({
      description: 'Kubernetes Service networking configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'KubernetesConfig contains the Kubernetes runtime configuration.' })

export type KubernetesConfig = z.infer<typeof KubernetesConfigSchema>

export const RuntimeConfigSchema = z
  .object({
    cloudRun: CloudRunConfigSchema.meta({
      description: 'Cloud Run runtime configuration.',
    }).exactOptional(),
    kubernetes: KubernetesConfigSchema.meta({
      description: 'Kubernetes runtime configuration.',
    }).exactOptional(),
  })
  .meta({
    description:
      'RuntimeConfig contains the runtime specific configurations for a deployment strategy.',
  })

export type RuntimeConfig = z.infer<typeof RuntimeConfigSchema>

export const CanarySchema = z
  .object({
    canaryDeployment: CanaryDeploymentSchema.meta({
      description: 'Configures the progressive based deployment for a Target.',
    }).exactOptional(),
    customCanaryDeployment: CustomCanaryDeploymentSchema.meta({
      description:
        'Configures the progressive based deployment for a Target, but allows customizing at the phase level where a phase represents each of the percentage deployments.',
    }).exactOptional(),
    runtimeConfig: RuntimeConfigSchema.meta({
      description:
        'Optional. Runtime specific configurations for the deployment strategy. The runtime configuration is used to determine how Cloud Deploy will split traffic to enable a progressive deployment.',
    }).exactOptional(),
  })
  .meta({ description: 'Canary represents the canary deployment strategy.' })

export type Canary = z.infer<typeof CanarySchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CancelRolloutRequestSchema = z
  .object({})
  .meta({ description: 'The request object used by `CancelRollout`.' })

export type CancelRolloutRequest = z.infer<typeof CancelRolloutRequestSchema>

export const CancelRolloutResponseSchema = z
  .object({})
  .meta({ description: 'The response object from `CancelRollout`.' })

export type CancelRolloutResponse = z.infer<typeof CancelRolloutResponseSchema>

export const CreateChildRolloutJobSchema = z
  .object({})
  .meta({ description: 'A createChildRollout Job.' })

export type CreateChildRolloutJob = z.infer<typeof CreateChildRolloutJobSchema>

export const DeployJobSchema = z.object({}).meta({ description: 'A deploy Job.' })

export type DeployJob = z.infer<typeof DeployJobSchema>

export const VerifyJobSchema = z.object({}).meta({ description: 'A verify Job.' })

export type VerifyJob = z.infer<typeof VerifyJobSchema>

export const JobSchema = z
  .object({
    advanceChildRolloutJob: AdvanceChildRolloutJobSchema.meta({
      description: 'Output only. An advanceChildRollout Job.',
      readOnly: true,
    }).exactOptional(),
    createChildRolloutJob: CreateChildRolloutJobSchema.meta({
      description: 'Output only. A createChildRollout Job.',
      readOnly: true,
    }).exactOptional(),
    deployJob: DeployJobSchema.meta({
      description: 'Output only. A deploy Job.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the Job.', readOnly: true })
      .exactOptional(),
    jobRun: z
      .string()
      .meta({
        description:
          'Output only. The name of the `JobRun` responsible for the most recent invocation of this Job.',
        readOnly: true,
      })
      .exactOptional(),
    skipMessage: z
      .string()
      .meta({
        description:
          'Output only. Additional information on why the Job was skipped, if available.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'DISABLED',
        'IN_PROGRESS',
        'SUCCEEDED',
        'FAILED',
        'ABORTED',
        'SKIPPED',
        'IGNORED',
      ])
      .meta({ description: 'Output only. The current state of the Job.', readOnly: true })
      .exactOptional(),
    verifyJob: VerifyJobSchema.meta({
      description: 'Output only. A verify Job.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Job represents an operation for a `Rollout`.' })

export type Job = z.infer<typeof JobSchema>

export const ChildRolloutJobsSchema = z
  .object({
    advanceRolloutJobs: z
      .array(JobSchema)
      .meta({ description: 'Output only. List of AdvanceChildRolloutJobs', readOnly: true })
      .exactOptional(),
    createRolloutJobs: z
      .array(JobSchema)
      .meta({ description: 'Output only. List of CreateChildRolloutJobs', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'ChildRollouts job composition' })

export type ChildRolloutJobs = z.infer<typeof ChildRolloutJobsSchema>

export const CloudRunLocationSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'Required. The location for the Cloud Run Service. Format must be `projects/{project}/locations/{location}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information specifying where to deploy a Cloud Run Service.' })

export type CloudRunLocation = z.infer<typeof CloudRunLocationSchema>

export const CloudRunMetadataSchema = z
  .object({
    revision: z
      .string()
      .meta({
        description: 'Output only. The Cloud Run Revision id associated with a `Rollout`.',
        readOnly: true,
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Output only. The name of the Cloud Run Service that is associated with a `Rollout`. Format is projects/{project}/locations/{location}/services/{service}.',
        readOnly: true,
      })
      .exactOptional(),
    serviceUrls: z
      .array(z.string())
      .meta({
        description:
          'Output only. The Cloud Run Service urls that are associated with a `Rollout`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'CloudRunMetadata contains information from a Cloud Run deployment.' })

export type CloudRunMetadata = z.infer<typeof CloudRunMetadataSchema>

export const CloudRunRenderMetadataSchema = z
  .object({
    service: z
      .string()
      .meta({
        description:
          'Output only. The name of the Cloud Run Service in the rendered manifest. Format is projects/{project}/locations/{location}/services/{service}.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'CloudRunRenderMetadata contains Cloud Run information associated with a `Release` render.',
  })

export type CloudRunRenderMetadata = z.infer<typeof CloudRunRenderMetadataSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const SkaffoldVersionSchema = z
  .object({
    maintenanceModeTime: z
      .string()
      .meta({
        description: 'The time at which this version of skaffold will enter maintenance mode.',
      })
      .exactOptional(),
    supportEndDate: DateSchema.meta({
      description: 'Date when this version is expected to no longer be supported.',
    }).exactOptional(),
    supportExpirationTime: z
      .string()
      .meta({
        description: 'The time at which this version of skaffold will no longer be supported.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Release version number. For example, "1.20.3".' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a supported Skaffold version.' })

export type SkaffoldVersion = z.infer<typeof SkaffoldVersionSchema>

export const ConfigSchema = z
  .object({
    defaultSkaffoldVersion: z
      .string()
      .meta({
        description:
          'Default Skaffold version that is assigned when a Release is created without specifying a Skaffold version.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the configuration.' }).exactOptional(),
    supportedVersions: z
      .array(SkaffoldVersionSchema)
      .meta({ description: 'All supported versions of Skaffold.' })
      .exactOptional(),
  })
  .meta({ description: 'Service-wide configuration.' })

export type Config = z.infer<typeof ConfigSchema>

export const CreateChildRolloutJobRunSchema = z
  .object({
    rollout: z
      .string()
      .meta({
        description:
          'Output only. Name of the `ChildRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      })
      .exactOptional(),
    rolloutPhaseId: z
      .string()
      .meta({
        description: 'Output only. The ID of the childRollout Phase initiated by this JobRun.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'CreateChildRolloutJobRun contains information specific to a createChildRollout `JobRun`.',
  })

export type CreateChildRolloutJobRun = z.infer<typeof CreateChildRolloutJobRunSchema>

export const DefaultPoolSchema = z
  .object({
    artifactStorage: z
      .string()
      .meta({
        description:
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Execution using the default Cloud Build pool.' })

export type DefaultPool = z.infer<typeof DefaultPoolSchema>

export const PipelineReadyConditionSchema = z
  .object({
    status: z
      .boolean()
      .meta({
        description:
          'True if the Pipeline is in a valid state. Otherwise at least one condition in `PipelineCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Pipeline.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Last time the condition was updated.' })
      .exactOptional(),
  })
  .meta({
    description: 'PipelineReadyCondition contains information around the status of the Pipeline.',
  })

export type PipelineReadyCondition = z.infer<typeof PipelineReadyConditionSchema>

export const TargetsPresentConditionSchema = z
  .object({
    missingTargets: z
      .array(z.string())
      .meta({
        description:
          'The list of Target names that do not exist. For example, projects/{project_id}/locations/{location_name}/targets/{target_name}.',
      })
      .exactOptional(),
    status: z
      .boolean()
      .meta({ description: "True if there aren't any missing Targets." })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Last time the condition was updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'TargetsPresentCondition contains information on any Targets defined in the Delivery Pipeline that do not actually exist.',
  })

export type TargetsPresentCondition = z.infer<typeof TargetsPresentConditionSchema>

export const TargetsTypeConditionSchema = z
  .object({
    errorDetails: z.string().meta({ description: 'Human readable error message.' }).exactOptional(),
    status: z
      .boolean()
      .meta({
        description:
          'True if the targets are all a comparable type. For example this is true if all targets are GKE clusters. This is false if some targets are Cloud Run targets and others are GKE clusters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'TargetsTypeCondition contains information on whether the Targets defined in the Delivery Pipeline are of the same type.',
  })

export type TargetsTypeCondition = z.infer<typeof TargetsTypeConditionSchema>

export const PipelineConditionSchema = z
  .object({
    pipelineReadyCondition: PipelineReadyConditionSchema.meta({
      description: "Details around the Pipeline's overall status.",
    }).exactOptional(),
    targetsPresentCondition: TargetsPresentConditionSchema.meta({
      description: 'Details around targets enumerated in the pipeline.',
    }).exactOptional(),
    targetsTypeCondition: TargetsTypeConditionSchema.meta({
      description:
        'Details on the whether the targets enumerated in the pipeline are of the same type.',
    }).exactOptional(),
  })
  .meta({
    description: 'PipelineCondition contains all conditions relevant to a Delivery Pipeline.',
  })

export type PipelineCondition = z.infer<typeof PipelineConditionSchema>

export const StandardSchema = z
  .object({
    verify: z.boolean().meta({ description: 'Whether to verify a deployment.' }).exactOptional(),
  })
  .meta({ description: 'Standard represents the standard deployment strategy.' })

export type Standard = z.infer<typeof StandardSchema>

export const StrategySchema = z
  .object({
    canary: CanarySchema.meta({
      description:
        'Canary deployment strategy provides progressive percentage based deployments to a Target.',
    }).exactOptional(),
    standard: StandardSchema.meta({
      description:
        'Standard deployment strategy executes a single deploy and allows verifying the deployment.',
    }).exactOptional(),
  })
  .meta({ description: 'Strategy contains deployment strategy information.' })

export type Strategy = z.infer<typeof StrategySchema>

export const StageSchema = z
  .object({
    profiles: z
      .array(z.string())
      .meta({
        description:
          "Skaffold profiles to use when rendering the manifest for this stage's `Target`.",
      })
      .exactOptional(),
    strategy: StrategySchema.meta({
      description: 'Optional. The strategy to use for a `Rollout` to this stage.',
    }).exactOptional(),
    targetId: z
      .string()
      .meta({
        description:
          'The target_id to which this stage points. This field refers exclusively to the last segment of a target name. For example, this field would just be `my-target` (rather than `projects/project/locations/location/targets/my-target`). The location of the `Target` is inferred to be the same as the location of the `DeliveryPipeline` that contains this `Stage`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Stage specifies a location to which to deploy.' })

export type Stage = z.infer<typeof StageSchema>

export const SerialPipelineSchema = z
  .object({
    stages: z
      .array(StageSchema)
      .meta({
        description:
          'Each stage specifies configuration for a `Target`. The ordering of this list defines the promotion flow.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
  })

export type SerialPipeline = z.infer<typeof SerialPipelineSchema>

export const DeliveryPipelineSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
      })
      .exactOptional(),
    condition: PipelineConditionSchema.meta({
      description: 'Output only. Information around the state of the Delivery Pipeline.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time at which the pipeline was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the `DeliveryPipeline`. Max length is 255 characters.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
      })
      .exactOptional(),
    serialPipeline: SerialPipelineSchema.meta({
      description: 'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
    }).exactOptional(),
    suspended: z
      .boolean()
      .meta({
        description:
          'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description: 'Output only. Unique identifier of the `DeliveryPipeline`.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Most recent time at which the pipeline was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `DeliveryPipeline` resource in the Google Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress.',
  })

export type DeliveryPipeline = z.infer<typeof DeliveryPipelineSchema>

export const DeliveryPipelineNotificationEventSchema = z
  .object({
    deliveryPipeline: z
      .string()
      .meta({ description: 'The name of the `Delivery Pipeline`.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Debug message for when a notification fails to send.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'])
      .meta({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Payload proto for "clouddeploy.googleapis.com/deliverypipeline_notification" Platform Log event that describes the failure to send delivery pipeline status change Pub/Sub notification.',
  })

export type DeliveryPipelineNotificationEvent = z.infer<
  typeof DeliveryPipelineNotificationEventSchema
>

export const DeployJobRunMetadataSchema = z
  .object({
    cloudRun: CloudRunMetadataSchema.meta({
      description:
        'Output only. The name of the Cloud Run Service that is associated with a `DeployJobRun`.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'DeployJobRunMetadata surfaces information associated with a `DeployJobRun` to the user.',
  })

export type DeployJobRunMetadata = z.infer<typeof DeployJobRunMetadataSchema>

export const DeployJobRunSchema = z
  .object({
    build: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy. Format is projects/{project}/locations/{location}/builds/{build}.',
        readOnly: true,
      })
      .exactOptional(),
    failureCause: z
      .enum([
        'FAILURE_CAUSE_UNSPECIFIED',
        'CLOUD_BUILD_UNAVAILABLE',
        'EXECUTION_FAILED',
        'DEADLINE_EXCEEDED',
        'MISSING_RESOURCES_FOR_CANARY',
        'CLOUD_BUILD_REQUEST_FAILED',
      ])
      .meta({
        description:
          'Output only. The reason the deploy failed. This will always be unspecified while the deploy is in progress or if it succeeded.',
        readOnly: true,
      })
      .exactOptional(),
    failureMessage: z
      .string()
      .meta({
        description: 'Output only. Additional information about the deploy failure, if available.',
        readOnly: true,
      })
      .exactOptional(),
    metadata: DeployJobRunMetadataSchema.meta({
      description: 'Output only. Metadata containing information about the deploy job run.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'DeployJobRun contains information specific to a deploy `JobRun`.' })

export type DeployJobRun = z.infer<typeof DeployJobRunSchema>

export const DeploymentJobsSchema = z
  .object({
    deployJob: JobSchema.meta({
      description: 'Output only. The deploy Job. This is the first job run in the phase.',
      readOnly: true,
    }).exactOptional(),
    verifyJob: JobSchema.meta({
      description: 'Output only. The verify Job. Runs after a deploy if the deploy succeeds.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Deployment job composition.' })

export type DeploymentJobs = z.infer<typeof DeploymentJobsSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const PrivatePoolSchema = z
  .object({
    artifactStorage: z
      .string()
      .meta({
        description:
          'Optional. Cloud Storage location where execution outputs should be stored. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) will be used.',
      })
      .exactOptional(),
    workerPool: z
      .string()
      .meta({
        description:
          'Required. Resource name of the Cloud Build worker pool to use. The format is `projects/{project}/locations/{location}/workerPools/{pool}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Execution using a private Cloud Build pool.' })

export type PrivatePool = z.infer<typeof PrivatePoolSchema>

export const ExecutionConfigSchema = z
  .object({
    artifactStorage: z
      .string()
      .meta({
        description:
          'Optional. Cloud Storage location in which to store execution outputs. This can either be a bucket ("gs://my-bucket") or a path within a bucket ("gs://my-bucket/my-dir"). If unspecified, a default bucket located in the same region will be used.',
      })
      .exactOptional(),
    defaultPool: DefaultPoolSchema.meta({
      description: 'Optional. Use default Cloud Build pool.',
    }).exactOptional(),
    executionTimeout: z
      .string()
      .meta({
        description:
          'Optional. Execution timeout for a Cloud Build Execution. This must be between 10m and 24h in seconds format. If unspecified, a default timeout of 1h is used.',
      })
      .exactOptional(),
    privatePool: PrivatePoolSchema.meta({
      description: 'Optional. Use private Cloud Build pool.',
    }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Optional. Google service account to use for execution. If unspecified, the project execution service account (-compute@developer.gserviceaccount.com) is used.',
      })
      .exactOptional(),
    usages: z
      .array(z.enum(['EXECUTION_ENVIRONMENT_USAGE_UNSPECIFIED', 'RENDER', 'DEPLOY', 'VERIFY']))
      .meta({ description: 'Required. Usages when this configuration should be applied.' })
      .exactOptional(),
    workerPool: z
      .string()
      .meta({
        description:
          'Optional. The resource name of the `WorkerPool`, with the format `projects/{project}/locations/{location}/workerPools/{worker_pool}`. If this optional field is unspecified, the default Cloud Build pool will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the environment to use when calling Skaffold.' })

export type ExecutionConfig = z.infer<typeof ExecutionConfigSchema>

export const GkeClusterSchema = z
  .object({
    cluster: z
      .string()
      .meta({
        description:
          'Information specifying a GKE Cluster. Format is `projects/{project_id}/locations/{location_id}/clusters/{cluster_id}.',
      })
      .exactOptional(),
    internalIp: z
      .boolean()
      .meta({
        description:
          'Optional. If true, `cluster` is accessed using the private IP address of the control plane endpoint. Otherwise, the default IP address of the control plane endpoint is used. The default IP address is the private IP address for clusters with private control-plane endpoints and the public IP address otherwise. Only specify this option when `cluster` is a [private GKE cluster](https://cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information specifying a GKE Cluster.' })

export type GkeCluster = z.infer<typeof GkeClusterSchema>

export const IgnoreJobRequestSchema = z
  .object({
    jobId: z
      .string()
      .meta({ description: 'Required. The job ID for the Job to ignore.' })
      .exactOptional(),
    phaseId: z
      .string()
      .meta({ description: 'Required. The phase ID the Job to ignore belongs to.' })
      .exactOptional(),
  })
  .meta({ description: 'The request object used by `IgnoreJob`.' })

export type IgnoreJobRequest = z.infer<typeof IgnoreJobRequestSchema>

export const IgnoreJobResponseSchema = z
  .object({})
  .meta({ description: 'The response object from `IgnoreJob`.' })

export type IgnoreJobResponse = z.infer<typeof IgnoreJobResponseSchema>

export const VerifyJobRunSchema = z
  .object({
    artifactUri: z
      .string()
      .meta({
        description:
          'Output only. URI of a directory containing the verify artifacts. This contains the Skaffold event log.',
        readOnly: true,
      })
      .exactOptional(),
    build: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to verify. Format is projects/{project}/locations/{location}/builds/{build}.',
        readOnly: true,
      })
      .exactOptional(),
    eventLogPath: z
      .string()
      .meta({
        description:
          'Output only. File path of the Skaffold event log relative to the artifact URI.',
        readOnly: true,
      })
      .exactOptional(),
    failureCause: z
      .enum([
        'FAILURE_CAUSE_UNSPECIFIED',
        'CLOUD_BUILD_UNAVAILABLE',
        'EXECUTION_FAILED',
        'DEADLINE_EXCEEDED',
        'VERIFICATION_CONFIG_NOT_FOUND',
        'CLOUD_BUILD_REQUEST_FAILED',
      ])
      .meta({
        description:
          'Output only. The reason the verify failed. This will always be unspecified while the verify is in progress or if it succeeded.',
        readOnly: true,
      })
      .exactOptional(),
    failureMessage: z
      .string()
      .meta({
        description: 'Output only. Additional information about the verify failure, if available.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'VerifyJobRun contains information specific to a verify `JobRun`.' })

export type VerifyJobRun = z.infer<typeof VerifyJobRunSchema>

export const JobRunSchema = z
  .object({
    advanceChildRolloutJobRun: AdvanceChildRolloutJobRunSchema.meta({
      description: 'Output only. Information specific to an advanceChildRollout `JobRun`',
      readOnly: true,
    }).exactOptional(),
    createChildRolloutJobRun: CreateChildRolloutJobRunSchema.meta({
      description: 'Output only. Information specific to a createChildRollout `JobRun`.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time at which the `JobRun` was created.', readOnly: true })
      .exactOptional(),
    deployJobRun: DeployJobRunSchema.meta({
      description: 'Output only. Information specific to a deploy `JobRun`.',
      readOnly: true,
    }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. Time at which the `JobRun` ended.', readOnly: true })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        readOnly: true,
      })
      .exactOptional(),
    jobId: z
      .string()
      .meta({
        description: 'Output only. ID of the `Rollout` job this `JobRun` corresponds to.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. Name of the `JobRun`. Format is projects/{project}/locations/{location}/ deliveryPipelines/{deliveryPipeline}/releases/{releases}/rollouts/ {rollouts}/jobRuns/{uuid}.',
      })
      .exactOptional(),
    phaseId: z
      .string()
      .meta({
        description: 'Output only. ID of the `Rollout` phase this `JobRun` belongs in.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Time at which the `JobRun` was started.', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'IN_PROGRESS',
        'SUCCEEDED',
        'FAILED',
        'TERMINATING',
        'TERMINATED',
      ])
      .meta({ description: 'Output only. The current state of the `JobRun`.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({ description: 'Output only. Unique identifier of the `JobRun`.', readOnly: true })
      .exactOptional(),
    verifyJobRun: VerifyJobRunSchema.meta({
      description: 'Output only. Information specific to a verify `JobRun`.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'A `JobRun` resource in the Google Cloud Deploy API. A `JobRun` contains information of a single `Rollout` job evaluation.',
  })

export type JobRun = z.infer<typeof JobRunSchema>

export const JobRunNotificationEventSchema = z
  .object({
    jobRun: z.string().meta({ description: 'The name of the `JobRun`.' }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'Debug message for when a notification fails to send.' })
      .exactOptional(),
    pipelineUid: z
      .string()
      .meta({ description: 'Unique identifier of the `DeliveryPipeline`.' })
      .exactOptional(),
    releaseUid: z
      .string()
      .meta({ description: 'Unique identifier of the `Release`.' })
      .exactOptional(),
    rolloutUid: z
      .string()
      .meta({ description: 'Unique identifier of the `Rollout`.' })
      .exactOptional(),
    targetId: z.string().meta({ description: 'ID of the `Target`.' }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'])
      .meta({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Payload proto for "clouddeploy.googleapis.com/jobrun_notification" Platform Log event that describes the failure to send JobRun resource update Pub/Sub notification.',
  })

export type JobRunNotificationEvent = z.infer<typeof JobRunNotificationEventSchema>

export const ListDeliveryPipelinesResponseSchema = z
  .object({
    deliveryPipelines: z
      .array(DeliveryPipelineSchema)
      .meta({ description: 'The `DeliveryPipeline` objects.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'The response object from `ListDeliveryPipelines`.' })

export type ListDeliveryPipelinesResponse = z.infer<typeof ListDeliveryPipelinesResponseSchema>

export const ListJobRunsResponseSchema = z
  .object({
    jobRuns: z.array(JobRunSchema).meta({ description: 'The `JobRun` objects.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached' })
      .exactOptional(),
  })
  .meta({ description: 'ListJobRunsResponse is the response object returned by `ListJobRuns`.' })

export type ListJobRunsResponse = z.infer<typeof ListJobRunsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const ReleaseReadyConditionSchema = z
  .object({
    status: z
      .boolean()
      .meta({
        description:
          'True if the Release is in a valid state. Otherwise at least one condition in `ReleaseCondition` is in an invalid state. Iterate over those conditions and see which condition(s) has status = false to find out what is wrong with the Release.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ReleaseReadyCondition contains information around the status of the Release. If a release is not ready, you cannot create a rollout with the release.',
  })

export type ReleaseReadyCondition = z.infer<typeof ReleaseReadyConditionSchema>

export const SkaffoldSupportedConditionSchema = z
  .object({
    maintenanceModeTime: z
      .string()
      .meta({
        description:
          "The time at which this release's version of skaffold will enter maintenance mode.",
      })
      .exactOptional(),
    skaffoldSupportState: z
      .enum([
        'SKAFFOLD_SUPPORT_STATE_UNSPECIFIED',
        'SKAFFOLD_SUPPORT_STATE_SUPPORTED',
        'SKAFFOLD_SUPPORT_STATE_MAINTENANCE_MODE',
        'SKAFFOLD_SUPPORT_STATE_UNSUPPORTED',
      ])
      .meta({ description: "The skaffold support state for this release's version of skaffold." })
      .exactOptional(),
    status: z
      .boolean()
      .meta({ description: 'True if the version of skaffold used by this release is supported.' })
      .exactOptional(),
    supportExpirationTime: z
      .string()
      .meta({
        description:
          "The time at which this release's version of skaffold will no longer be supported.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "SkaffoldSupportedCondition contains information about when support for the release's version of skaffold ends.",
  })

export type SkaffoldSupportedCondition = z.infer<typeof SkaffoldSupportedConditionSchema>

export const ReleaseConditionSchema = z
  .object({
    releaseReadyCondition: ReleaseReadyConditionSchema.meta({
      description: "Details around the Releases's overall status.",
    }).exactOptional(),
    skaffoldSupportedCondition: SkaffoldSupportedConditionSchema.meta({
      description: "Details around the support state of the release's skaffold version.",
    }).exactOptional(),
  })
  .meta({ description: 'ReleaseCondition contains all conditions relevant to a Release.' })

export type ReleaseCondition = z.infer<typeof ReleaseConditionSchema>

export const PhaseArtifactSchema = z
  .object({
    manifestPath: z
      .string()
      .meta({
        description: 'Output only. File path of the rendered manifest relative to the URI.',
        readOnly: true,
      })
      .exactOptional(),
    skaffoldConfigPath: z
      .string()
      .meta({
        description:
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the paths to the artifacts, relative to the URI, for a phase.' })

export type PhaseArtifact = z.infer<typeof PhaseArtifactSchema>

export const TargetArtifactSchema = z
  .object({
    artifactUri: z
      .string()
      .meta({
        description:
          'Output only. URI of a directory containing the artifacts. This contains deployment configuration used by Skaffold during a rollout, and all paths are relative to this location.',
        readOnly: true,
      })
      .exactOptional(),
    manifestPath: z
      .string()
      .meta({
        description: 'Output only. File path of the rendered manifest relative to the URI.',
        readOnly: true,
      })
      .exactOptional(),
    phaseArtifacts: z
      .record(z.string(), PhaseArtifactSchema)
      .meta({
        description: 'Output only. Map from the phase ID to the phase artifacts for the `Target`.',
        readOnly: true,
      })
      .exactOptional(),
    skaffoldConfigPath: z
      .string()
      .meta({
        description:
          'Output only. File path of the resolved Skaffold configuration relative to the URI.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The artifacts produced by a target render operation.' })

export type TargetArtifact = z.infer<typeof TargetArtifactSchema>

export const RenderMetadataSchema = z
  .object({
    cloudRun: CloudRunRenderMetadataSchema.meta({
      description: 'Output only. Metadata associated with rendering for Cloud Run.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'RenderMetadata includes information associated with a `Release` render.' })

export type RenderMetadata = z.infer<typeof RenderMetadataSchema>

export const TargetRenderSchema = z
  .object({
    failureCause: z
      .enum([
        'FAILURE_CAUSE_UNSPECIFIED',
        'CLOUD_BUILD_UNAVAILABLE',
        'EXECUTION_FAILED',
        'CLOUD_BUILD_REQUEST_FAILED',
      ])
      .meta({
        description:
          'Output only. Reason this render failed. This will always be unspecified while the render in progress.',
        readOnly: true,
      })
      .exactOptional(),
    failureMessage: z
      .string()
      .meta({
        description: 'Output only. Additional information about the render failure, if available.',
        readOnly: true,
      })
      .exactOptional(),
    metadata: RenderMetadataSchema.meta({
      description: 'Output only. Metadata related to the `Release` render for this Target.',
      readOnly: true,
    }).exactOptional(),
    renderingBuild: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to render the manifest for this target. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        readOnly: true,
      })
      .exactOptional(),
    renderingState: z
      .enum(['TARGET_RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS'])
      .meta({
        description: 'Output only. Current state of the render operation for this Target.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of rendering for a single target.' })

export type TargetRender = z.infer<typeof TargetRenderSchema>

export const MultiTargetSchema = z
  .object({
    targetIds: z
      .array(z.string())
      .meta({ description: 'Required. The target_ids of this multiTarget.' })
      .exactOptional(),
  })
  .meta({ description: 'Information specifying a multiTarget.' })

export type MultiTarget = z.infer<typeof MultiTargetSchema>

export const TargetSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      })
      .exactOptional(),
    anthosCluster: AnthosClusterSchema.meta({
      description: 'Information specifying an Anthos Cluster.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time at which the `Target` was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the `Target`. Max length is 255 characters.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    executionConfigs: z
      .array(ExecutionConfigSchema)
      .meta({
        description:
          'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
      })
      .exactOptional(),
    gke: GkeClusterSchema.meta({
      description: 'Information specifying a GKE Cluster.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      })
      .exactOptional(),
    multiTarget: MultiTargetSchema.meta({
      description: 'Information specifying a multiTarget.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
      })
      .exactOptional(),
    requireApproval: z
      .boolean()
      .meta({ description: 'Optional. Whether or not the `Target` requires approval.' })
      .exactOptional(),
    run: CloudRunLocationSchema.meta({
      description: 'Information specifying a Cloud Run deployment target.',
    }).exactOptional(),
    targetId: z
      .string()
      .meta({ description: 'Output only. Resource id of the `Target`.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({ description: 'Output only. Unique identifier of the `Target`.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Most recent time at which the `Target` was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `Target` resource in the Google Cloud Deploy API. A `Target` defines a location to which a Skaffold configuration can be deployed.',
  })

export type Target = z.infer<typeof TargetSchema>

export const ReleaseSchema = z
  .object({
    abandoned: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether this is an abandoned release.',
        readOnly: true,
      })
      .exactOptional(),
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      })
      .exactOptional(),
    buildArtifacts: z
      .array(BuildArtifactSchema)
      .meta({ description: 'List of artifacts to pass through to Skaffold command.' })
      .exactOptional(),
    condition: ReleaseConditionSchema.meta({
      description: 'Output only. Information around the state of the Release.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the `Release` was created.',
        readOnly: true,
      })
      .exactOptional(),
    deliveryPipelineSnapshot: DeliveryPipelineSchema.meta({
      description: 'Output only. Snapshot of the parent pipeline taken at release creation time.',
      readOnly: true,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the `Release`. Max length is 255 characters.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
      })
      .exactOptional(),
    renderEndTime: z
      .string()
      .meta({ description: 'Output only. Time at which the render completed.', readOnly: true })
      .exactOptional(),
    renderStartTime: z
      .string()
      .meta({ description: 'Output only. Time at which the render began.', readOnly: true })
      .exactOptional(),
    renderState: z
      .enum(['RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS'])
      .meta({ description: 'Output only. Current state of the render operation.', readOnly: true })
      .exactOptional(),
    skaffoldConfigPath: z
      .string()
      .meta({ description: 'Filepath of the Skaffold config inside of the config URI.' })
      .exactOptional(),
    skaffoldConfigUri: z
      .string()
      .meta({
        description: 'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
      })
      .exactOptional(),
    skaffoldVersion: z
      .string()
      .meta({
        description:
          'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
      })
      .exactOptional(),
    targetArtifacts: z
      .record(z.string(), TargetArtifactSchema)
      .meta({
        description:
          'Output only. Map from target ID to the target artifacts created during the render operation.',
        readOnly: true,
      })
      .exactOptional(),
    targetRenders: z
      .record(z.string(), TargetRenderSchema)
      .meta({
        description:
          'Output only. Map from target ID to details of the render operation for that target.',
        readOnly: true,
      })
      .exactOptional(),
    targetSnapshots: z
      .array(TargetSchema)
      .meta({
        description: 'Output only. Snapshot of the targets taken at release creation time.',
        readOnly: true,
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({ description: 'Output only. Unique identifier of the `Release`.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A `Release` resource in the Google Cloud Deploy API. A `Release` defines a specific Skaffold configuration instance that can be deployed.',
  })

export type Release = z.infer<typeof ReleaseSchema>

export const ListReleasesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    releases: z
      .array(ReleaseSchema)
      .meta({ description: 'The `Release` objects.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'The response object from `ListReleases`.' })

export type ListReleasesResponse = z.infer<typeof ListReleasesResponseSchema>

export const MetadataSchema = z
  .object({
    cloudRun: CloudRunMetadataSchema.meta({
      description:
        'Output only. The name of the Cloud Run Service that is associated with a `Rollout`.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Metadata includes information associated with a `Rollout`.' })

export type Metadata = z.infer<typeof MetadataSchema>

export const PhaseSchema = z
  .object({
    childRolloutJobs: ChildRolloutJobsSchema.meta({
      description: 'Output only. ChildRollout job composition.',
      readOnly: true,
    }).exactOptional(),
    deploymentJobs: DeploymentJobsSchema.meta({
      description: 'Output only. Deployment job composition.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the Phase.', readOnly: true })
      .exactOptional(),
    skipMessage: z
      .string()
      .meta({
        description:
          'Output only. Additional information on why the Phase was skipped, if available.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'IN_PROGRESS',
        'SUCCEEDED',
        'FAILED',
        'ABORTED',
        'SKIPPED',
      ])
      .meta({ description: 'Output only. Current state of the Phase.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Phase represents a collection of jobs that are logically grouped together for a `Rollout`.',
  })

export type Phase = z.infer<typeof PhaseSchema>

export const RolloutSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      })
      .exactOptional(),
    approvalState: z
      .enum([
        'APPROVAL_STATE_UNSPECIFIED',
        'NEEDS_APPROVAL',
        'DOES_NOT_NEED_APPROVAL',
        'APPROVED',
        'REJECTED',
      ])
      .meta({ description: 'Output only. Approval state of the `Rollout`.', readOnly: true })
      .exactOptional(),
    approveTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the `Rollout` was approved.',
        readOnly: true,
      })
      .exactOptional(),
    controllerRollout: z
      .string()
      .meta({
        description:
          'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the `Rollout` was created.',
        readOnly: true,
      })
      .exactOptional(),
    deployEndTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the `Rollout` finished deploying.',
        readOnly: true,
      })
      .exactOptional(),
    deployFailureCause: z
      .enum([
        'FAILURE_CAUSE_UNSPECIFIED',
        'CLOUD_BUILD_UNAVAILABLE',
        'EXECUTION_FAILED',
        'DEADLINE_EXCEEDED',
        'RELEASE_FAILED',
        'RELEASE_ABANDONED',
        'VERIFICATION_CONFIG_NOT_FOUND',
        'CLOUD_BUILD_REQUEST_FAILED',
      ])
      .meta({
        description:
          'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
        readOnly: true,
      })
      .exactOptional(),
    deployStartTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the `Rollout` started deploying.',
        readOnly: true,
      })
      .exactOptional(),
    deployingBuild: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of the `Rollout` for user purposes. Max length is 255 characters.',
      })
      .exactOptional(),
    enqueueTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the `Rollout` was enqueued.',
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    failureReason: z
      .string()
      .meta({
        description: 'Output only. Additional information about the rollout failure, if available.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Output only. Metadata contains information about the rollout.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      })
      .exactOptional(),
    phases: z
      .array(PhaseSchema)
      .meta({
        description: 'Output only. The phases that represent the workflows of this `Rollout`.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'Output only. Current state of the `Rollout`.', readOnly: true })
      .exactOptional(),
    targetId: z
      .string()
      .meta({ description: 'Required. The ID of Target to which this `Rollout` is deploying.' })
      .exactOptional(),
    uid: z
      .string()
      .meta({ description: 'Output only. Unique identifier of the `Rollout`.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A `Rollout` resource in the Google Cloud Deploy API. A `Rollout` contains information around a specific deployment to a `Target`.',
  })

export type Rollout = z.infer<typeof RolloutSchema>

export const ListRolloutsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    rollouts: z
      .array(RolloutSchema)
      .meta({ description: 'The `Rollout` objects.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'ListRolloutsResponse is the response object reutrned by `ListRollouts`.' })

export type ListRolloutsResponse = z.infer<typeof ListRolloutsResponseSchema>

export const ListTargetsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    targets: z.array(TargetSchema).meta({ description: 'The `Target` objects.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'The response object from `ListTargets`.' })

export type ListTargetsResponse = z.infer<typeof ListTargetsResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const ReleaseNotificationEventSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Debug message for when a notification fails to send.' })
      .exactOptional(),
    release: z.string().meta({ description: 'The name of the `Release`.' }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'])
      .meta({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Payload proto for "clouddeploy.googleapis.com/release_notification" Platform Log event that describes the failure to send release status change Pub/Sub notification.',
  })

export type ReleaseNotificationEvent = z.infer<typeof ReleaseNotificationEventSchema>

export const ReleaseRenderEventSchema = z
  .object({
    message: z
      .string()
      .meta({
        description:
          'Debug message for when a render transition occurs. Provides further details as rendering progresses through render states.',
      })
      .exactOptional(),
    release: z.string().meta({ description: 'The name of the `Release`.' }).exactOptional(),
  })
  .meta({
    description:
      'Payload proto for "clouddeploy.googleapis.com/release_render" Platform Log event that describes the render status change.',
  })

export type ReleaseRenderEvent = z.infer<typeof ReleaseRenderEventSchema>

export const RetryJobRequestSchema = z
  .object({
    jobId: z
      .string()
      .meta({ description: 'Required. The job ID for the Job to retry.' })
      .exactOptional(),
    phaseId: z
      .string()
      .meta({ description: 'Required. The phase ID the Job to retry belongs to.' })
      .exactOptional(),
  })
  .meta({ description: 'RetryJobRequest is the request object used by `RetryJob`.' })

export type RetryJobRequest = z.infer<typeof RetryJobRequestSchema>

export const RetryJobResponseSchema = z
  .object({})
  .meta({ description: "The response object from 'RetryJob'." })

export type RetryJobResponse = z.infer<typeof RetryJobResponseSchema>

export const RolloutNotificationEventSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Debug message for when a notification fails to send.' })
      .exactOptional(),
    pipelineUid: z
      .string()
      .meta({ description: 'Unique identifier of the `DeliveryPipeline`.' })
      .exactOptional(),
    releaseUid: z
      .string()
      .meta({ description: 'Unique identifier of the `Release`.' })
      .exactOptional(),
    rollout: z.string().meta({ description: 'The name of the `Rollout`.' }).exactOptional(),
    targetId: z
      .string()
      .meta({ description: 'ID of the `Target` that the rollout is deployed to.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'])
      .meta({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Payload proto for "clouddeploy.googleapis.com/rollout_notification" Platform Log event that describes the failure to send rollout status change Pub/Sub notification.',
  })

export type RolloutNotificationEvent = z.infer<typeof RolloutNotificationEventSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TargetNotificationEventSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Debug message for when a notification fails to send.' })
      .exactOptional(),
    target: z.string().meta({ description: 'The name of the `Target`.' }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TYPE_PUBSUB_NOTIFICATION_FAILURE', 'TYPE_RENDER_STATUES_CHANGE'])
      .meta({ description: 'Type of this notification, e.g. for a Pub/Sub failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Payload proto for "clouddeploy.googleapis.com/target_notification" Platform Log event that describes the failure to send target status change Pub/Sub notification.',
  })

export type TargetNotificationEvent = z.infer<typeof TargetNotificationEventSchema>

export const TerminateJobRunRequestSchema = z
  .object({})
  .meta({ description: 'The request object used by `TerminateJobRun`.' })

export type TerminateJobRunRequest = z.infer<typeof TerminateJobRunRequestSchema>

export const TerminateJobRunResponseSchema = z
  .object({})
  .meta({ description: 'The response object from `TerminateJobRun`.' })

export type TerminateJobRunResponse = z.infer<typeof TerminateJobRunResponseSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TargetSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowMissing: z.stringbool().exactOptional(),
    etag: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowMissing: z.stringbool().exactOptional(),
    requestId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: TargetSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1NameAbandonHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AbandonReleaseRequestSchema,
  response: AbandonReleaseResponseSchema,
})

export const postV1NameAdvanceHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdvanceRolloutRequestSchema,
  response: AdvanceRolloutResponseSchema,
})

export const postV1NameApproveHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ApproveRolloutRequestSchema,
  response: ApproveRolloutResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NameTerminateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TerminateJobRunRequestSchema,
  response: TerminateJobRunResponseSchema,
})

export const getV1ParentDeliveryPipelinesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDeliveryPipelinesResponseSchema,
})

export const postV1ParentDeliveryPipelinesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    deliveryPipelineId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: DeliveryPipelineSchema,
  response: OperationSchema,
})

export const getV1ParentJobRunsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListJobRunsResponseSchema,
})

export const getV1ParentReleasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReleasesResponseSchema,
})

export const postV1ParentReleasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    releaseId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: ReleaseSchema,
  response: OperationSchema,
})

export const getV1ParentRolloutsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRolloutsResponseSchema,
})

export const postV1ParentRolloutsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    rolloutId: z.string().exactOptional(),
    startingPhaseId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: RolloutSchema,
  response: OperationSchema,
})

export const getV1ParentTargetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTargetsResponseSchema,
})

export const postV1ParentTargetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    targetId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: TargetSchema,
  response: OperationSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const postV1RolloutIgnoreJobHandler = defineHandler({
  param: z.object({ rollout: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: IgnoreJobRequestSchema,
  response: IgnoreJobResponseSchema,
})

export const postV1RolloutRetryJobHandler = defineHandler({
  param: z.object({ rollout: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RetryJobRequestSchema,
  response: RetryJobResponseSchema,
})
