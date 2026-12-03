import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbortFunctionUpgradeRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `AbortFunctionUpgrade` method.' })

export type AbortFunctionUpgradeRequest = z.infer<typeof AbortFunctionUpgradeRequestSchema>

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

export const AutomaticUpdatePolicySchema = z
  .object({})
  .meta({
    description:
      'Security patches are applied automatically to the runtime without requiring the function to be redeployed.',
  })

export type AutomaticUpdatePolicy = z.infer<typeof AutomaticUpdatePolicySchema>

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
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const OnDeployUpdatePolicySchema = z
  .object({
    runtimeVersion: z
      .string()
      .meta({
        description:
          'Output only. contains the runtime version which was used during latest function deployment.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Security patches are only applied when a function is redeployed.' })

export type OnDeployUpdatePolicy = z.infer<typeof OnDeployUpdatePolicySchema>

export const RepoSourceSchema = z
  .object({
    branchName: z
      .string()
      .meta({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      })
      .exactOptional(),
    commitSha: z.string().meta({ description: 'Explicit commit SHA to build.' }).exactOptional(),
    dir: z
      .string()
      .meta({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution. eg. helloworld (no leading slash allowed)",
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      })
      .exactOptional(),
    repoName: z
      .string()
      .meta({ description: 'Name of the Cloud Source Repository.' })
      .exactOptional(),
    tagName: z
      .string()
      .meta({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the source in a Google Cloud Source Repository.' })

export type RepoSource = z.infer<typeof RepoSourceSchema>

export const StorageSourceSchema = z
  .object({
    bucket: z
      .string()
      .meta({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      })
      .exactOptional(),
    object: z
      .string()
      .meta({
        description:
          'Google Cloud Storage object containing the source. This object must be a gzipped archive file (`.tar.gz`) containing source to build.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the source in an archive file in Google Cloud Storage.' })

export type StorageSource = z.infer<typeof StorageSourceSchema>

export const SourceSchema = z
  .object({
    gitUri: z
      .string()
      .meta({
        description:
          'If provided, get the source from GitHub repository. This option is valid only for GCF 1st Gen function. Example: https://github.com///blob//',
      })
      .exactOptional(),
    repoSource: RepoSourceSchema.meta({
      description: 'If provided, get the source from this location in a Cloud Source Repository.',
    }).exactOptional(),
    storageSource: StorageSourceSchema.meta({
      description: 'If provided, get the source from this location in Google Cloud Storage.',
    }).exactOptional(),
  })
  .meta({ description: 'The location of the function source code.' })

export type Source = z.infer<typeof SourceSchema>

export const SourceProvenanceSchema = z
  .object({
    gitUri: z
      .string()
      .meta({
        description:
          "A copy of the build's `source.git_uri`, if exists, with any commits resolved.",
      })
      .exactOptional(),
    resolvedRepoSource: RepoSourceSchema.meta({
      description:
        "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
    }).exactOptional(),
    resolvedStorageSource: StorageSourceSchema.meta({
      description:
        "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  })

export type SourceProvenance = z.infer<typeof SourceProvenanceSchema>

export const BuildConfigSchema = z
  .object({
    automaticUpdatePolicy: AutomaticUpdatePolicySchema.exactOptional(),
    build: z
      .string()
      .meta({
        description:
          'Output only. The Cloud Build name of the latest successful deployment of the function.',
        readOnly: true,
      })
      .exactOptional(),
    dockerRegistry: z
      .enum(['DOCKER_REGISTRY_UNSPECIFIED', 'CONTAINER_REGISTRY', 'ARTIFACT_REGISTRY'])
      .meta({
        description:
          'Docker Registry to use for this deployment. This configuration is only applicable to 1st Gen functions, 2nd Gen functions can only use Artifact Registry. If `docker_repository` field is specified, this field will be automatically set as `ARTIFACT_REGISTRY`. If unspecified, it currently defaults to `CONTAINER_REGISTRY`. This field may be overridden by the backend for eligible deployments.',
      })
      .exactOptional(),
    dockerRepository: z
      .string()
      .meta({
        description:
          "Repository in Artifact Registry to which the function docker image will be pushed after it is built by Cloud Build. If specified by user, it is created and managed by user with a customer managed encryption key. Otherwise, GCF will create and use a repository named 'gcf-artifacts' for every deployed region. It must match the pattern `projects/{project}/locations/{location}/repositories/{repository}`. Cross-project repositories are not supported. Cross-location repositories are not supported. Repository format must be 'DOCKER'.",
      })
      .exactOptional(),
    entryPoint: z
      .string()
      .meta({
        description:
          'The name of the function (as defined in source code) that will be executed. Defaults to the resource name suffix, if not specified. For backward compatibility, if function with given name is not found, then the system will try to use function named "function". For Node.js this is name of a function exported by the module specified in `source_location`.',
      })
      .exactOptional(),
    environmentVariables: z
      .record(z.string(), z.string())
      .meta({ description: 'User-provided build-time environment variables for the function' })
      .exactOptional(),
    onDeployUpdatePolicy: OnDeployUpdatePolicySchema.exactOptional(),
    runtime: z
      .string()
      .meta({
        description:
          'The runtime in which to run the function. Required when deploying a new function, optional when updating an existing function. For a complete list of possible choices, see the [`gcloud` command reference](https://cloud.google.com/sdk/gcloud/reference/functions/deploy#--runtime).',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: '[Preview] Service account to be used for building the container' })
      .exactOptional(),
    source: SourceSchema.meta({
      description: 'The location of the function source code.',
    }).exactOptional(),
    sourceProvenance: SourceProvenanceSchema.meta({
      description: 'Output only. A permanent fixed identifier for source.',
      readOnly: true,
    }).exactOptional(),
    sourceToken: z
      .string()
      .meta({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      })
      .exactOptional(),
    workerPool: z
      .string()
      .meta({
        description:
          'Name of the Cloud Build Custom Worker Pool that should be used to build the function. The format of this field is `projects/{project}/locations/{region}/workerPools/{workerPool}` where {project} and {region} are the project id and region respectively where the worker pool is defined and {workerPool} is the short name of the worker pool. If the project id is not the same as the function, then the Cloud Functions Service Agent (service-@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role Cloud Build Custom Workers Builder (roles/cloudbuild.customworkers.builder) in the project.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Build step of the function that builds a container from the given source.',
  })

export type BuildConfig = z.infer<typeof BuildConfigSchema>

export const CommitFunctionUpgradeRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `CommitFunctionUpgrade` method.' })

export type CommitFunctionUpgradeRequest = z.infer<typeof CommitFunctionUpgradeRequestSchema>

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

export const EventFilterSchema = z
  .object({
    attribute: z
      .string()
      .meta({ description: 'Required. The name of a CloudEvents attribute.' })
      .exactOptional(),
    operator: z
      .string()
      .meta({
        description:
          'Optional. The operator used for matching the events with the value of the filter. If not specified, only events that have an exact key-value pair specified in the filter are matched. The only allowed value is `match-path-pattern`.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Required. The value for the attribute.' })
      .exactOptional(),
  })
  .meta({ description: 'Filters events based on exact matches on the CloudEvents attributes.' })

export type EventFilter = z.infer<typeof EventFilterSchema>

export const EventTriggerSchema = z
  .object({
    channel: z
      .string()
      .meta({
        description:
          'Optional. The name of the channel associated with the trigger in `projects/{project}/locations/{location}/channels/{channel}` format. You must provide a channel to receive events from Eventarc SaaS partners.',
      })
      .exactOptional(),
    eventFilters: z
      .array(EventFilterSchema)
      .meta({ description: 'Criteria used to filter events.' })
      .exactOptional(),
    eventType: z
      .string()
      .meta({
        description:
          'Required. The type of event to observe. For example: `google.cloud.audit.log.v1.written` or `google.cloud.pubsub.topic.v1.messagePublished`.',
      })
      .exactOptional(),
    pubsubTopic: z
      .string()
      .meta({
        description:
          'Optional. The name of a Pub/Sub topic in the same project that will be used as the transport topic for the event delivery. Format: `projects/{project}/topics/{topic}`. This is only valid for events of type `google.cloud.pubsub.topic.v1.messagePublished`. The topic provided here will not be deleted at function deletion.',
      })
      .exactOptional(),
    retryPolicy: z
      .enum(['RETRY_POLICY_UNSPECIFIED', 'RETRY_POLICY_DO_NOT_RETRY', 'RETRY_POLICY_RETRY'])
      .meta({
        description:
          'Optional. If unset, then defaults to ignoring failures (i.e. not retrying them).',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Optional. The hostname of the service that 1st Gen function should be observed. If no string is provided, the default service implementing the API will be used. For example, `storage.googleapis.com` is the default for all event types in the `google.storage` namespace. The field is only applicable to 1st Gen functions.',
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({
        description:
          "Optional. The email of the trigger's service account. The service account must have permission to invoke Cloud Run services, the permission is `run.routes.invoke`. If empty, defaults to the Compute Engine default service account: `{project_number}-compute@developer.gserviceaccount.com`.",
      })
      .exactOptional(),
    trigger: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the Eventarc trigger. The format of this field is `projects/{project}/locations/{region}/triggers/{trigger}`.',
        readOnly: true,
      })
      .exactOptional(),
    triggerRegion: z
      .string()
      .meta({
        description:
          'The region that the trigger will be in. The trigger will only receive events originating in this region. It can be the same region as the function, a different region or multi-region, or the global region. If not provided, defaults to the same region as the function.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Describes EventTrigger, used to request events to be sent from another service.',
  })

export type EventTrigger = z.infer<typeof EventTriggerSchema>

export const SecretEnvVarSchema = z
  .object({
    key: z.string().meta({ description: 'Name of the environment variable.' }).exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.',
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({ description: 'Name of the secret in secret manager (not the full resource name).' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          "Version of the secret (version number or the string 'latest'). It is recommended to use a numeric version for secret environment variables as any updates to the secret value is not reflected until new instances start.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for a secret environment variable. It has the information necessary to fetch the secret value from secret manager and expose it as an environment variable.',
  })

export type SecretEnvVar = z.infer<typeof SecretEnvVarSchema>

export const SecretVersionSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          "Relative path of the file under the mount path where the secret value for this version will be fetched and made available. For example, setting the mount_path as '/etc/secrets' and path as `secret_foo` would mount the secret value file at `/etc/secrets/secret_foo`.",
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          "Version of the secret (version number or the string 'latest'). It is preferable to use `latest` version with secret volumes as secret value changes are reflected immediately.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a single version.' })

export type SecretVersion = z.infer<typeof SecretVersionSchema>

export const SecretVolumeSchema = z
  .object({
    mountPath: z
      .string()
      .meta({
        description:
          'The path within the container to mount the secret volume. For example, setting the mount_path as `/etc/secrets` would mount the secret value files under the `/etc/secrets` directory. This directory will also be completely shadowed and unavailable to mount any other secrets. Recommended mount path: /etc/secrets',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.',
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({ description: 'Name of the secret in secret manager (not the full resource name).' })
      .exactOptional(),
    versions: z
      .array(SecretVersionSchema)
      .meta({
        description:
          'List of secret versions to mount for this secret. If empty, the `latest` version of the secret will be made available in a file named after the secret under the mount point.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for a secret volume. It has the information necessary to fetch the secret value from secret manager and make it available as files mounted at the requested paths within the application container.',
  })

export type SecretVolume = z.infer<typeof SecretVolumeSchema>

export const ServiceConfigSchema = z
  .object({
    allTrafficOnLatestRevision: z
      .boolean()
      .meta({
        description:
          'Whether 100% of traffic is routed to the latest revision. On CreateFunction and UpdateFunction, when set to true, the revision being deployed will serve 100% of traffic, ignoring any traffic split settings, if any. On GetFunction, true will be returned if the latest revision is serving 100% of traffic.',
      })
      .exactOptional(),
    availableCpu: z
      .string()
      .meta({
        description:
          'The number of CPUs used in a single container instance. Default value is calculated from available memory. Supports the same values as Cloud Run, see https://cloud.google.com/run/docs/reference/rest/v1/Container#resourcerequirements Example: "1" indicates 1 vCPU',
      })
      .exactOptional(),
    availableMemory: z
      .string()
      .meta({
        description:
          'The amount of memory available for a function. Defaults to 256M. Supported units are k, M, G, Mi, Gi. If no unit is supplied the value is interpreted as bytes. See https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/api/resource/quantity.go a full description.',
      })
      .exactOptional(),
    environmentVariables: z
      .record(z.string(), z.string())
      .meta({
        description: 'Environment variables that shall be available during function execution.',
      })
      .exactOptional(),
    ingressSettings: z
      .enum([
        'INGRESS_SETTINGS_UNSPECIFIED',
        'ALLOW_ALL',
        'ALLOW_INTERNAL_ONLY',
        'ALLOW_INTERNAL_AND_GCLB',
      ])
      .meta({
        description:
          'The ingress settings for the function, controlling what traffic can reach it.',
      })
      .exactOptional(),
    maxInstanceCount: z
      .int32()
      .meta({
        description:
          'The limit on the maximum number of function instances that may coexist at a given time. In some cases, such as rapid traffic surges, Cloud Functions may, for a short period of time, create more instances than the specified max instances limit. If your function cannot tolerate this temporary behavior, you may want to factor in a safety margin and set a lower max instances value than your function can tolerate. See the [Max Instances](https://cloud.google.com/functions/docs/max-instances) Guide for more details.',
      })
      .exactOptional(),
    maxInstanceRequestConcurrency: z
      .int32()
      .meta({
        description:
          'Sets the maximum number of concurrent requests that each instance can receive. Defaults to 1.',
      })
      .exactOptional(),
    minInstanceCount: z
      .int32()
      .meta({
        description:
          'The limit on the minimum number of function instances that may coexist at a given time. Function instances are kept in idle state for a short period after they finished executing the request to reduce cold start time for subsequent requests. Setting a minimum instance count will ensure that the given number of instances are kept running in idle state always. This can help with cold start times when jump in incoming request count occurs after the idle instance would have been stopped in the default case.',
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({ description: 'Output only. The name of service revision.', readOnly: true })
      .exactOptional(),
    secretEnvironmentVariables: z
      .array(SecretEnvVarSchema)
      .meta({ description: 'Secret environment variables configuration.' })
      .exactOptional(),
    secretVolumes: z
      .array(SecretVolumeSchema)
      .meta({ description: 'Secret volumes configuration.' })
      .exactOptional(),
    securityLevel: z
      .enum(['SECURITY_LEVEL_UNSPECIFIED', 'SECURE_ALWAYS', 'SECURE_OPTIONAL'])
      .meta({
        description:
          'Security level configure whether the function only accepts https. This configuration is only applicable to 1st Gen functions with Http trigger. By default https is optional for 1st Gen functions; 2nd Gen functions are https ONLY.',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Output only. Name of the service associated with a Function. The format of this field is `projects/{project}/locations/{region}/services/{service}`',
        readOnly: true,
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({
        description:
          "The email of the service's service account. If empty, defaults to `{project_number}-compute@developer.gserviceaccount.com`.",
      })
      .exactOptional(),
    timeoutSeconds: z
      .int32()
      .meta({
        description:
          'The function execution timeout. Execution is considered failed and can be terminated if the function is not completed at the end of the timeout period. Defaults to 60 seconds.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'Output only. URI of the Service deployed.', readOnly: true })
      .exactOptional(),
    vpcConnector: z
      .string()
      .meta({
        description:
          'The Serverless VPC Access connector that this cloud function can connect to. The format of this field is `projects/*/locations/*/connectors/*`.',
      })
      .exactOptional(),
    vpcConnectorEgressSettings: z
      .enum(['VPC_CONNECTOR_EGRESS_SETTINGS_UNSPECIFIED', 'PRIVATE_RANGES_ONLY', 'ALL_TRAFFIC'])
      .meta({
        description:
          'The egress settings for the connector, controlling what traffic is diverted through it.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Service being deployed. Currently Supported : Cloud Run (fully managed).',
  })

export type ServiceConfig = z.infer<typeof ServiceConfigSchema>

export const GoogleCloudFunctionsV2StateMessageSchema = z
  .object({
    message: z.string().meta({ description: 'The message.' }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'])
      .meta({ description: 'Severity of the state message.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'One-word CamelCase type of the state message.' })
      .exactOptional(),
  })
  .meta({
    description: 'Informational messages about the state of the Cloud Function or Operation.',
  })

export type GoogleCloudFunctionsV2StateMessage = z.infer<
  typeof GoogleCloudFunctionsV2StateMessageSchema
>

export const UpgradeInfoSchema = z
  .object({
    buildConfig: BuildConfigSchema.meta({
      description:
        'Describes the Build step of the function that builds a container to prepare for 2nd gen upgrade.',
    }).exactOptional(),
    eventTrigger: EventTriggerSchema.meta({
      description:
        'Describes the Event trigger which has been setup to prepare for 2nd gen upgrade.',
    }).exactOptional(),
    serviceConfig: ServiceConfigSchema.meta({
      description:
        'Describes the Cloud Run service which has been setup to prepare for 2nd gen upgrade.',
    }).exactOptional(),
    upgradeState: z
      .enum([
        'UPGRADE_STATE_UNSPECIFIED',
        'ELIGIBLE_FOR_2ND_GEN_UPGRADE',
        'UPGRADE_OPERATION_IN_PROGRESS',
        'SETUP_FUNCTION_UPGRADE_CONFIG_SUCCESSFUL',
        'SETUP_FUNCTION_UPGRADE_CONFIG_ERROR',
        'ABORT_FUNCTION_UPGRADE_ERROR',
        'REDIRECT_FUNCTION_UPGRADE_TRAFFIC_SUCCESSFUL',
        'REDIRECT_FUNCTION_UPGRADE_TRAFFIC_ERROR',
        'ROLLBACK_FUNCTION_UPGRADE_TRAFFIC_ERROR',
        'COMMIT_FUNCTION_UPGRADE_ERROR',
      ])
      .meta({ description: 'UpgradeState of the function' })
      .exactOptional(),
  })
  .meta({
    description:
      "Information related to: * A function's eligibility for 1st Gen to 2nd Gen migration * Current state of migration for function undergoing migration.",
  })

export type UpgradeInfo = z.infer<typeof UpgradeInfoSchema>

export const FunctionSchema = z
  .object({
    buildConfig: BuildConfigSchema.meta({
      description:
        'Describes the Build step of the function that builds a container from the given source.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User-provided description of a function.' })
      .exactOptional(),
    environment: z
      .enum(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2'])
      .meta({ description: 'Describe whether the function is 1st Gen or 2nd Gen.' })
      .exactOptional(),
    eventTrigger: EventTriggerSchema.meta({
      description:
        'An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service.',
    }).exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          '[Preview] Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels associated with this Cloud Function.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`',
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    serviceConfig: ServiceConfigSchema.meta({
      description:
        'Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed).',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'FAILED', 'DEPLOYING', 'DELETING', 'UNKNOWN'])
      .meta({ description: 'Output only. State of the function.', readOnly: true })
      .exactOptional(),
    stateMessages: z
      .array(GoogleCloudFunctionsV2StateMessageSchema)
      .meta({ description: 'Output only. State Messages for this Cloud Function.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of a Cloud Function.',
        readOnly: true,
      })
      .exactOptional(),
    upgradeInfo: UpgradeInfoSchema.meta({
      description: 'Output only. UpgradeInfo for this Cloud Function',
      readOnly: true,
    }).exactOptional(),
    url: z
      .string()
      .meta({ description: 'Output only. The deployed url for the function.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a Cloud Function that contains user computation executed in response to an event. It encapsulates function and trigger configurations.',
  })

export type Function = z.infer<typeof FunctionSchema>

export const GenerateDownloadUrlRequestSchema = z
  .object({})
  .meta({ description: 'Request of `GenerateDownloadUrl` method.' })

export type GenerateDownloadUrlRequest = z.infer<typeof GenerateDownloadUrlRequestSchema>

export const GenerateDownloadUrlResponseSchema = z
  .object({
    downloadUrl: z
      .string()
      .meta({
        description:
          'The generated Google Cloud Storage signed URL that should be used for function source code download.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response of `GenerateDownloadUrl` method.' })

export type GenerateDownloadUrlResponse = z.infer<typeof GenerateDownloadUrlResponseSchema>

export const GenerateUploadUrlRequestSchema = z
  .object({
    environment: z
      .enum(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2'])
      .meta({
        description:
          'The function environment the generated upload url will be used for. The upload url for 2nd Gen functions can also be used for 1st gen functions, but not vice versa. If not specified, 2nd generation-style upload URLs are generated.',
      })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          "[Preview] Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function source code objects in intermediate Cloud Storage buckets. When you generate an upload url and upload your source code, it gets copied to an intermediate Cloud Storage bucket. The source code is then copied to a versioned directory in the sources bucket in the consumer project during the function deployment. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`. The Google Cloud Functions service account (service-{project_number}@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role 'Cloud KMS CryptoKey Encrypter/Decrypter (roles/cloudkms.cryptoKeyEncrypterDecrypter)' on the Key/KeyRing/Project/Organization (least access preferred).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request of `GenerateSourceUploadUrl` method.' })

export type GenerateUploadUrlRequest = z.infer<typeof GenerateUploadUrlRequestSchema>

export const GenerateUploadUrlResponseSchema = z
  .object({
    storageSource: StorageSourceSchema.meta({
      description:
        'The location of the source code in the upload bucket. Once the archive is uploaded using the `upload_url` use this field to set the `function.build_config.source.storage_source` during CreateFunction and UpdateFunction. Generation defaults to 0, as Cloud Storage provides a new generation only upon uploading a new object or version of an object.',
    }).exactOptional(),
    uploadUrl: z
      .string()
      .meta({
        description:
          'The generated Google Cloud Storage signed URL that should be used for a function source code upload. The uploaded file should be a zip archive which contains a function.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response of `GenerateSourceUploadUrl` method.' })

export type GenerateUploadUrlResponse = z.infer<typeof GenerateUploadUrlResponseSchema>

export const GoogleCloudFunctionsV2LocationMetadataSchema = z
  .object({
    environments: z
      .array(z.enum(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2']))
      .meta({ description: 'The Cloud Function environments this location supports.' })
      .exactOptional(),
  })
  .meta({ description: 'Extra GCF specific location information.' })

export type GoogleCloudFunctionsV2LocationMetadata = z.infer<
  typeof GoogleCloudFunctionsV2LocationMetadataSchema
>

export const GoogleCloudFunctionsV2StageSchema = z
  .object({
    message: z.string().meta({ description: 'Message describing the Stage' }).exactOptional(),
    name: z
      .enum([
        'NAME_UNSPECIFIED',
        'ARTIFACT_REGISTRY',
        'BUILD',
        'SERVICE',
        'TRIGGER',
        'SERVICE_ROLLBACK',
        'TRIGGER_ROLLBACK',
      ])
      .meta({ description: 'Name of the Stage. This will be unique for each Stage.' })
      .exactOptional(),
    resource: z.string().meta({ description: 'Resource of the Stage' }).exactOptional(),
    resourceUri: z
      .string()
      .meta({ description: 'Link to the current Stage resource' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE'])
      .meta({ description: 'Current state of the Stage' })
      .exactOptional(),
    stateMessages: z
      .array(GoogleCloudFunctionsV2StateMessageSchema)
      .meta({ description: 'State messages from the current Stage.' })
      .exactOptional(),
  })
  .meta({ description: 'Each Stage of the deployment process' })

export type GoogleCloudFunctionsV2Stage = z.infer<typeof GoogleCloudFunctionsV2StageSchema>

export const GoogleCloudFunctionsV2OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'API version used to start the operation.' })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    operationType: z
      .enum([
        'OPERATIONTYPE_UNSPECIFIED',
        'CREATE_FUNCTION',
        'UPDATE_FUNCTION',
        'DELETE_FUNCTION',
        'REDIRECT_FUNCTION_UPGRADE_TRAFFIC',
        'ROLLBACK_FUNCTION_UPGRADE_TRAFFIC',
        'SETUP_FUNCTION_UPGRADE_CONFIG',
        'ABORT_FUNCTION_UPGRADE',
        'COMMIT_FUNCTION_UPGRADE',
      ])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    requestResource: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The original request that started the operation.' })
      .exactOptional(),
    sourceToken: z
      .string()
      .meta({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      })
      .exactOptional(),
    stages: z
      .array(GoogleCloudFunctionsV2StageSchema)
      .meta({ description: 'Mechanism for reporting in-progress stages' })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({ description: 'Human-readable status of the operation, if any.' })
      .exactOptional(),
    target: z
      .string()
      .meta({ description: 'Server-defined resource path for the target of the operation.' })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleCloudFunctionsV2OperationMetadata = z.infer<
  typeof GoogleCloudFunctionsV2OperationMetadataSchema
>

export const GoogleCloudFunctionsV2alphaLocationMetadataSchema = z
  .object({
    environments: z
      .array(z.enum(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2']))
      .meta({ description: 'The Cloud Function environments this location supports.' })
      .exactOptional(),
  })
  .meta({ description: 'Extra GCF specific location information.' })

export type GoogleCloudFunctionsV2alphaLocationMetadata = z.infer<
  typeof GoogleCloudFunctionsV2alphaLocationMetadataSchema
>

export const GoogleCloudFunctionsV2alphaStateMessageSchema = z
  .object({
    message: z.string().meta({ description: 'The message.' }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'])
      .meta({ description: 'Severity of the state message.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'One-word CamelCase type of the state message.' })
      .exactOptional(),
  })
  .meta({
    description: 'Informational messages about the state of the Cloud Function or Operation.',
  })

export type GoogleCloudFunctionsV2alphaStateMessage = z.infer<
  typeof GoogleCloudFunctionsV2alphaStateMessageSchema
>

export const GoogleCloudFunctionsV2alphaStageSchema = z
  .object({
    message: z.string().meta({ description: 'Message describing the Stage' }).exactOptional(),
    name: z
      .enum([
        'NAME_UNSPECIFIED',
        'ARTIFACT_REGISTRY',
        'BUILD',
        'SERVICE',
        'TRIGGER',
        'SERVICE_ROLLBACK',
        'TRIGGER_ROLLBACK',
      ])
      .meta({ description: 'Name of the Stage. This will be unique for each Stage.' })
      .exactOptional(),
    resource: z.string().meta({ description: 'Resource of the Stage' }).exactOptional(),
    resourceUri: z
      .string()
      .meta({ description: 'Link to the current Stage resource' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE'])
      .meta({ description: 'Current state of the Stage' })
      .exactOptional(),
    stateMessages: z
      .array(GoogleCloudFunctionsV2alphaStateMessageSchema)
      .meta({ description: 'State messages from the current Stage.' })
      .exactOptional(),
  })
  .meta({ description: 'Each Stage of the deployment process' })

export type GoogleCloudFunctionsV2alphaStage = z.infer<
  typeof GoogleCloudFunctionsV2alphaStageSchema
>

export const GoogleCloudFunctionsV2alphaOperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'API version used to start the operation.' })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    operationType: z
      .enum([
        'OPERATIONTYPE_UNSPECIFIED',
        'CREATE_FUNCTION',
        'UPDATE_FUNCTION',
        'DELETE_FUNCTION',
        'REDIRECT_FUNCTION_UPGRADE_TRAFFIC',
        'ROLLBACK_FUNCTION_UPGRADE_TRAFFIC',
        'SETUP_FUNCTION_UPGRADE_CONFIG',
        'ABORT_FUNCTION_UPGRADE',
        'COMMIT_FUNCTION_UPGRADE',
      ])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    requestResource: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The original request that started the operation.' })
      .exactOptional(),
    sourceToken: z
      .string()
      .meta({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      })
      .exactOptional(),
    stages: z
      .array(GoogleCloudFunctionsV2alphaStageSchema)
      .meta({ description: 'Mechanism for reporting in-progress stages' })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({ description: 'Human-readable status of the operation, if any.' })
      .exactOptional(),
    target: z
      .string()
      .meta({ description: 'Server-defined resource path for the target of the operation.' })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleCloudFunctionsV2alphaOperationMetadata = z.infer<
  typeof GoogleCloudFunctionsV2alphaOperationMetadataSchema
>

export const GoogleCloudFunctionsV2betaLocationMetadataSchema = z
  .object({
    environments: z
      .array(z.enum(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2']))
      .meta({ description: 'The Cloud Function environments this location supports.' })
      .exactOptional(),
  })
  .meta({ description: 'Extra GCF specific location information.' })

export type GoogleCloudFunctionsV2betaLocationMetadata = z.infer<
  typeof GoogleCloudFunctionsV2betaLocationMetadataSchema
>

export const GoogleCloudFunctionsV2betaStateMessageSchema = z
  .object({
    message: z.string().meta({ description: 'The message.' }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'])
      .meta({ description: 'Severity of the state message.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'One-word CamelCase type of the state message.' })
      .exactOptional(),
  })
  .meta({
    description: 'Informational messages about the state of the Cloud Function or Operation.',
  })

export type GoogleCloudFunctionsV2betaStateMessage = z.infer<
  typeof GoogleCloudFunctionsV2betaStateMessageSchema
>

export const GoogleCloudFunctionsV2betaStageSchema = z
  .object({
    message: z.string().meta({ description: 'Message describing the Stage' }).exactOptional(),
    name: z
      .enum([
        'NAME_UNSPECIFIED',
        'ARTIFACT_REGISTRY',
        'BUILD',
        'SERVICE',
        'TRIGGER',
        'SERVICE_ROLLBACK',
        'TRIGGER_ROLLBACK',
      ])
      .meta({ description: 'Name of the Stage. This will be unique for each Stage.' })
      .exactOptional(),
    resource: z.string().meta({ description: 'Resource of the Stage' }).exactOptional(),
    resourceUri: z
      .string()
      .meta({ description: 'Link to the current Stage resource' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE'])
      .meta({ description: 'Current state of the Stage' })
      .exactOptional(),
    stateMessages: z
      .array(GoogleCloudFunctionsV2betaStateMessageSchema)
      .meta({ description: 'State messages from the current Stage.' })
      .exactOptional(),
  })
  .meta({ description: 'Each Stage of the deployment process' })

export type GoogleCloudFunctionsV2betaStage = z.infer<typeof GoogleCloudFunctionsV2betaStageSchema>

export const GoogleCloudFunctionsV2betaOperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'API version used to start the operation.' })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    operationType: z
      .enum([
        'OPERATIONTYPE_UNSPECIFIED',
        'CREATE_FUNCTION',
        'UPDATE_FUNCTION',
        'DELETE_FUNCTION',
        'REDIRECT_FUNCTION_UPGRADE_TRAFFIC',
        'ROLLBACK_FUNCTION_UPGRADE_TRAFFIC',
        'SETUP_FUNCTION_UPGRADE_CONFIG',
        'ABORT_FUNCTION_UPGRADE',
        'COMMIT_FUNCTION_UPGRADE',
      ])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    requestResource: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The original request that started the operation.' })
      .exactOptional(),
    sourceToken: z
      .string()
      .meta({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      })
      .exactOptional(),
    stages: z
      .array(GoogleCloudFunctionsV2betaStageSchema)
      .meta({ description: 'Mechanism for reporting in-progress stages' })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({ description: 'Human-readable status of the operation, if any.' })
      .exactOptional(),
    target: z
      .string()
      .meta({ description: 'Server-defined resource path for the target of the operation.' })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleCloudFunctionsV2betaOperationMetadata = z.infer<
  typeof GoogleCloudFunctionsV2betaOperationMetadataSchema
>

export const ListFunctionsResponseSchema = z
  .object({
    functions: z
      .array(FunctionSchema)
      .meta({ description: 'The functions that match the request.' })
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
      .meta({
        description:
          'Locations that could not be reached. The response does not include any functions from these locations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListFunctions` method.' })

export type ListFunctionsResponse = z.infer<typeof ListFunctionsResponseSchema>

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
  .meta({ description: 'A resource that represents a Google Cloud location.' })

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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const RuntimeSchema = z
  .object({
    decommissionDate: DateSchema.meta({
      description: 'Decommission date for the runtime.',
    }).exactOptional(),
    deprecationDate: DateSchema.meta({
      description: 'Deprecation date for the runtime.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: "The user facing name, eg 'Go 1.13', 'Node.js 12', etc." })
      .exactOptional(),
    environment: z
      .enum(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2'])
      .meta({ description: 'The environment for the runtime.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The name of the runtime, e.g., 'go113', 'nodejs12', etc." })
      .exactOptional(),
    stage: z
      .enum([
        'RUNTIME_STAGE_UNSPECIFIED',
        'DEVELOPMENT',
        'ALPHA',
        'BETA',
        'GA',
        'DEPRECATED',
        'DECOMMISSIONED',
      ])
      .meta({ description: 'The stage of life this runtime is in, e.g., BETA, GA, etc.' })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({ description: 'Warning messages, e.g., a deprecation warning.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a runtime and any special information (e.g., deprecation status) related to it.',
  })

export type Runtime = z.infer<typeof RuntimeSchema>

export const ListRuntimesResponseSchema = z
  .object({
    runtimes: z
      .array(RuntimeSchema)
      .meta({ description: 'The runtimes that match the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListRuntimes` method.' })

export type ListRuntimesResponse = z.infer<typeof ListRuntimesResponseSchema>

export const OperationMetadataV1Schema = z
  .object({
    buildId: z
      .string()
      .meta({
        description:
          'The Cloud Build ID of the function created or updated by an API call. This field is only populated for Create and Update operations.',
      })
      .exactOptional(),
    buildName: z
      .string()
      .meta({
        description:
          'The Cloud Build Name of the function deployment. This field is only populated for Create and Update operations. `projects//locations//builds/`.',
      })
      .exactOptional(),
    request: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The original request that started the operation.' })
      .exactOptional(),
    sourceToken: z
      .string()
      .meta({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Target of the operation - for example `projects/project-1/locations/region-1/functions/function-1`',
      })
      .exactOptional(),
    type: z
      .enum(['OPERATION_UNSPECIFIED', 'CREATE_FUNCTION', 'UPDATE_FUNCTION', 'DELETE_FUNCTION'])
      .meta({ description: 'Type of operation.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update timestamp of the operation.' })
      .exactOptional(),
    versionId: z
      .string()
      .meta({
        description:
          'Version id of the function created or updated by an API call. This field is only populated for Create and Update operations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing an Operation' })

export type OperationMetadataV1 = z.infer<typeof OperationMetadataV1Schema>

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
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const RedirectFunctionUpgradeTrafficRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `RedirectFunctionUpgradeTraffic` method.' })

export type RedirectFunctionUpgradeTrafficRequest = z.infer<
  typeof RedirectFunctionUpgradeTrafficRequestSchema
>

export const RollbackFunctionUpgradeTrafficRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `RollbackFunctionUpgradeTraffic` method.' })

export type RollbackFunctionUpgradeTrafficRequest = z.infer<
  typeof RollbackFunctionUpgradeTrafficRequestSchema
>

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

export const SetupFunctionUpgradeConfigRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `SetupFunctionUpgradeConfig` method.' })

export type SetupFunctionUpgradeConfigRequest = z.infer<
  typeof SetupFunctionUpgradeConfigRequestSchema
>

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

export const getV2NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV2NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const patchV2NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
  }),
  json: FunctionSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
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

export const getV2NameOperationsHandler = defineHandler({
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

export const postV2NameAbortFunctionUpgradeHandler = defineHandler({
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
  json: AbortFunctionUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV2NameCommitFunctionUpgradeHandler = defineHandler({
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
  json: CommitFunctionUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV2NameGenerateDownloadUrlHandler = defineHandler({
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
  json: GenerateDownloadUrlRequestSchema,
  response: GenerateDownloadUrlResponseSchema,
})

export const postV2NameRedirectFunctionUpgradeTrafficHandler = defineHandler({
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
  json: RedirectFunctionUpgradeTrafficRequestSchema,
  response: OperationSchema,
})

export const postV2NameRollbackFunctionUpgradeTrafficHandler = defineHandler({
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
  json: RollbackFunctionUpgradeTrafficRequestSchema,
  response: OperationSchema,
})

export const postV2NameSetupFunctionUpgradeConfigHandler = defineHandler({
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
  json: SetupFunctionUpgradeConfigRequestSchema,
  response: OperationSchema,
})

export const getV2ParentFunctionsHandler = defineHandler({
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
  response: ListFunctionsResponseSchema,
})

export const postV2ParentFunctionsHandler = defineHandler({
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
    functionId: z.string().exactOptional(),
  }),
  json: FunctionSchema,
  response: OperationSchema,
})

export const postV2ParentFunctionsGenerateUploadUrlHandler = defineHandler({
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
  }),
  json: GenerateUploadUrlRequestSchema,
  response: GenerateUploadUrlResponseSchema,
})

export const getV2ParentRuntimesHandler = defineHandler({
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
  }),
  response: ListRuntimesResponseSchema,
})

export const getV2ResourceGetIamPolicyHandler = defineHandler({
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

export const postV2ResourceSetIamPolicyHandler = defineHandler({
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

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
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
