import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AbortFunctionUpgradeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `AbortFunctionUpgrade` method.'),
)

export type AbortFunctionUpgradeRequest = v.InferOutput<typeof AbortFunctionUpgradeRequestSchema>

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

export const AutomaticUpdatePolicySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Security patches are applied automatically to the runtime without requiring the function to be redeployed.',
  ),
)

export type AutomaticUpdatePolicy = v.InferOutput<typeof AutomaticUpdatePolicySchema>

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
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const OnDeployUpdatePolicySchema = v.pipe(
  v.partial(
    v.object({
      runtimeVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. contains the runtime version which was used during latest function deployment.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Security patches are only applied when a function is redeployed.'),
)

export type OnDeployUpdatePolicy = v.InferOutput<typeof OnDeployUpdatePolicySchema>

export const RepoSourceSchema = v.pipe(
  v.partial(
    v.object({
      branchName: v.pipe(
        v.string(),
        v.description(
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
        ),
      ),
      commitSha: v.pipe(v.string(), v.description('Explicit commit SHA to build.')),
      dir: v.pipe(
        v.string(),
        v.description(
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution. eg. helloworld (no leading slash allowed)",
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
        ),
      ),
      repoName: v.pipe(v.string(), v.description('Name of the Cloud Source Repository.')),
      tagName: v.pipe(
        v.string(),
        v.description(
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
        ),
      ),
    }),
  ),
  v.description('Location of the source in a Google Cloud Source Repository.'),
)

export type RepoSource = v.InferOutput<typeof RepoSourceSchema>

export const StorageSourceSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
        ),
      ),
      generation: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
        ),
      ),
      object: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage object containing the source. This object must be a gzipped archive file (`.tar.gz`) containing source to build.',
        ),
      ),
    }),
  ),
  v.description('Location of the source in an archive file in Google Cloud Storage.'),
)

export type StorageSource = v.InferOutput<typeof StorageSourceSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      gitUri: v.pipe(
        v.string(),
        v.description(
          'If provided, get the source from GitHub repository. This option is valid only for GCF 1st Gen function. Example: https://github.com///blob//',
        ),
      ),
      repoSource: v.pipe(
        RepoSourceSchema,
        v.description(
          'If provided, get the source from this location in a Cloud Source Repository.',
        ),
      ),
      storageSource: v.pipe(
        StorageSourceSchema,
        v.description('If provided, get the source from this location in Google Cloud Storage.'),
      ),
    }),
  ),
  v.description('The location of the function source code.'),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const SourceProvenanceSchema = v.pipe(
  v.partial(
    v.object({
      gitUri: v.pipe(
        v.string(),
        v.description(
          "A copy of the build's `source.git_uri`, if exists, with any commits resolved.",
        ),
      ),
      resolvedRepoSource: v.pipe(
        RepoSourceSchema,
        v.description(
          "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
        ),
      ),
      resolvedStorageSource: v.pipe(
        StorageSourceSchema,
        v.description(
          "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
        ),
      ),
    }),
  ),
  v.description(
    'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  ),
)

export type SourceProvenance = v.InferOutput<typeof SourceProvenanceSchema>

export const BuildConfigSchema = v.pipe(
  v.partial(
    v.object({
      automaticUpdatePolicy: AutomaticUpdatePolicySchema,
      build: v.pipe(
        v.string(),
        v.description(
          'Output only. The Cloud Build name of the latest successful deployment of the function.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dockerRegistry: v.pipe(
        v.picklist(['DOCKER_REGISTRY_UNSPECIFIED', 'CONTAINER_REGISTRY', 'ARTIFACT_REGISTRY']),
        v.description(
          'Docker Registry to use for this deployment. This configuration is only applicable to 1st Gen functions, 2nd Gen functions can only use Artifact Registry. If `docker_repository` field is specified, this field will be automatically set as `ARTIFACT_REGISTRY`. If unspecified, it currently defaults to `CONTAINER_REGISTRY`. This field may be overridden by the backend for eligible deployments.',
        ),
      ),
      dockerRepository: v.pipe(
        v.string(),
        v.description(
          "Repository in Artifact Registry to which the function docker image will be pushed after it is built by Cloud Build. If specified by user, it is created and managed by user with a customer managed encryption key. Otherwise, GCF will create and use a repository named 'gcf-artifacts' for every deployed region. It must match the pattern `projects/{project}/locations/{location}/repositories/{repository}`. Cross-project repositories are not supported. Cross-location repositories are not supported. Repository format must be 'DOCKER'.",
        ),
      ),
      entryPoint: v.pipe(
        v.string(),
        v.description(
          'The name of the function (as defined in source code) that will be executed. Defaults to the resource name suffix, if not specified. For backward compatibility, if function with given name is not found, then the system will try to use function named "function". For Node.js this is name of a function exported by the module specified in `source_location`.',
        ),
      ),
      environmentVariables: v.pipe(
        v.record(v.string(), v.string()),
        v.description('User-provided build-time environment variables for the function'),
      ),
      onDeployUpdatePolicy: OnDeployUpdatePolicySchema,
      runtime: v.pipe(
        v.string(),
        v.description(
          'The runtime in which to run the function. Required when deploying a new function, optional when updating an existing function. For a complete list of possible choices, see the [`gcloud` command reference](https://cloud.google.com/sdk/gcloud/reference/functions/deploy#--runtime).',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description('[Preview] Service account to be used for building the container'),
      ),
      source: v.pipe(SourceSchema, v.description('The location of the function source code.')),
      sourceProvenance: v.pipe(
        SourceProvenanceSchema,
        v.description('Output only. A permanent fixed identifier for source.'),
        v.metadata({ readOnly: true }),
      ),
      sourceToken: v.pipe(
        v.string(),
        v.description(
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
        ),
      ),
      workerPool: v.pipe(
        v.string(),
        v.description(
          'Name of the Cloud Build Custom Worker Pool that should be used to build the function. The format of this field is `projects/{project}/locations/{region}/workerPools/{workerPool}` where {project} and {region} are the project id and region respectively where the worker pool is defined and {workerPool} is the short name of the worker pool. If the project id is not the same as the function, then the Cloud Functions Service Agent (service-@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role Cloud Build Custom Workers Builder (roles/cloudbuild.customworkers.builder) in the project.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes the Build step of the function that builds a container from the given source.',
  ),
)

export type BuildConfig = v.InferOutput<typeof BuildConfigSchema>

export const CommitFunctionUpgradeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `CommitFunctionUpgrade` method.'),
)

export type CommitFunctionUpgradeRequest = v.InferOutput<typeof CommitFunctionUpgradeRequestSchema>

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

export const EventFilterSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.pipe(
        v.string(),
        v.description('Required. The name of a CloudEvents attribute.'),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'Optional. The operator used for matching the events with the value of the filter. If not specified, only events that have an exact key-value pair specified in the filter are matched. The only allowed value is `match-path-pattern`.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Required. The value for the attribute.')),
    }),
  ),
  v.description('Filters events based on exact matches on the CloudEvents attributes.'),
)

export type EventFilter = v.InferOutput<typeof EventFilterSchema>

export const EventTriggerSchema = v.pipe(
  v.partial(
    v.object({
      channel: v.pipe(
        v.string(),
        v.description(
          'Optional. The name of the channel associated with the trigger in `projects/{project}/locations/{location}/channels/{channel}` format. You must provide a channel to receive events from Eventarc SaaS partners.',
        ),
      ),
      eventFilters: v.pipe(
        v.array(EventFilterSchema),
        v.description('Criteria used to filter events.'),
      ),
      eventType: v.pipe(
        v.string(),
        v.description(
          'Required. The type of event to observe. For example: `google.cloud.audit.log.v1.written` or `google.cloud.pubsub.topic.v1.messagePublished`.',
        ),
      ),
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Optional. The name of a Pub/Sub topic in the same project that will be used as the transport topic for the event delivery. Format: `projects/{project}/topics/{topic}`. This is only valid for events of type `google.cloud.pubsub.topic.v1.messagePublished`. The topic provided here will not be deleted at function deletion.',
        ),
      ),
      retryPolicy: v.pipe(
        v.picklist(['RETRY_POLICY_UNSPECIFIED', 'RETRY_POLICY_DO_NOT_RETRY', 'RETRY_POLICY_RETRY']),
        v.description(
          'Optional. If unset, then defaults to ignoring failures (i.e. not retrying them).',
        ),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Optional. The hostname of the service that 1st Gen function should be observed. If no string is provided, the default service implementing the API will be used. For example, `storage.googleapis.com` is the default for all event types in the `google.storage` namespace. The field is only applicable to 1st Gen functions.',
        ),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description(
          "Optional. The email of the trigger's service account. The service account must have permission to invoke Cloud Run services, the permission is `run.routes.invoke`. If empty, defaults to the Compute Engine default service account: `{project_number}-compute@developer.gserviceaccount.com`.",
        ),
      ),
      trigger: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the Eventarc trigger. The format of this field is `projects/{project}/locations/{region}/triggers/{trigger}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      triggerRegion: v.pipe(
        v.string(),
        v.description(
          'The region that the trigger will be in. The trigger will only receive events originating in this region. It can be the same region as the function, a different region or multi-region, or the global region. If not provided, defaults to the same region as the function.',
        ),
      ),
    }),
  ),
  v.description('Describes EventTrigger, used to request events to be sent from another service.'),
)

export type EventTrigger = v.InferOutput<typeof EventTriggerSchema>

export const SecretEnvVarSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Name of the environment variable.')),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.',
        ),
      ),
      secret: v.pipe(
        v.string(),
        v.description('Name of the secret in secret manager (not the full resource name).'),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          "Version of the secret (version number or the string 'latest'). It is recommended to use a numeric version for secret environment variables as any updates to the secret value is not reflected until new instances start.",
        ),
      ),
    }),
  ),
  v.description(
    'Configuration for a secret environment variable. It has the information necessary to fetch the secret value from secret manager and expose it as an environment variable.',
  ),
)

export type SecretEnvVar = v.InferOutput<typeof SecretEnvVarSchema>

export const SecretVersionSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          "Relative path of the file under the mount path where the secret value for this version will be fetched and made available. For example, setting the mount_path as '/etc/secrets' and path as `secret_foo` would mount the secret value file at `/etc/secrets/secret_foo`.",
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          "Version of the secret (version number or the string 'latest'). It is preferable to use `latest` version with secret volumes as secret value changes are reflected immediately.",
        ),
      ),
    }),
  ),
  v.description('Configuration for a single version.'),
)

export type SecretVersion = v.InferOutput<typeof SecretVersionSchema>

export const SecretVolumeSchema = v.pipe(
  v.partial(
    v.object({
      mountPath: v.pipe(
        v.string(),
        v.description(
          'The path within the container to mount the secret volume. For example, setting the mount_path as `/etc/secrets` would mount the secret value files under the `/etc/secrets` directory. This directory will also be completely shadowed and unavailable to mount any other secrets. Recommended mount path: /etc/secrets',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.',
        ),
      ),
      secret: v.pipe(
        v.string(),
        v.description('Name of the secret in secret manager (not the full resource name).'),
      ),
      versions: v.pipe(
        v.array(SecretVersionSchema),
        v.description(
          'List of secret versions to mount for this secret. If empty, the `latest` version of the secret will be made available in a file named after the secret under the mount point.',
        ),
      ),
    }),
  ),
  v.description(
    'Configuration for a secret volume. It has the information necessary to fetch the secret value from secret manager and make it available as files mounted at the requested paths within the application container.',
  ),
)

export type SecretVolume = v.InferOutput<typeof SecretVolumeSchema>

export const ServiceConfigSchema = v.pipe(
  v.partial(
    v.object({
      allTrafficOnLatestRevision: v.pipe(
        v.boolean(),
        v.description(
          'Whether 100% of traffic is routed to the latest revision. On CreateFunction and UpdateFunction, when set to true, the revision being deployed will serve 100% of traffic, ignoring any traffic split settings, if any. On GetFunction, true will be returned if the latest revision is serving 100% of traffic.',
        ),
      ),
      availableCpu: v.pipe(
        v.string(),
        v.description(
          'The number of CPUs used in a single container instance. Default value is calculated from available memory. Supports the same values as Cloud Run, see https://cloud.google.com/run/docs/reference/rest/v1/Container#resourcerequirements Example: "1" indicates 1 vCPU',
        ),
      ),
      availableMemory: v.pipe(
        v.string(),
        v.description(
          'The amount of memory available for a function. Defaults to 256M. Supported units are k, M, G, Mi, Gi. If no unit is supplied the value is interpreted as bytes. See https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/api/resource/quantity.go a full description.',
        ),
      ),
      environmentVariables: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Environment variables that shall be available during function execution.'),
      ),
      ingressSettings: v.pipe(
        v.picklist([
          'INGRESS_SETTINGS_UNSPECIFIED',
          'ALLOW_ALL',
          'ALLOW_INTERNAL_ONLY',
          'ALLOW_INTERNAL_AND_GCLB',
        ]),
        v.description(
          'The ingress settings for the function, controlling what traffic can reach it.',
        ),
      ),
      maxInstanceCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The limit on the maximum number of function instances that may coexist at a given time. In some cases, such as rapid traffic surges, Cloud Functions may, for a short period of time, create more instances than the specified max instances limit. If your function cannot tolerate this temporary behavior, you may want to factor in a safety margin and set a lower max instances value than your function can tolerate. See the [Max Instances](https://cloud.google.com/functions/docs/max-instances) Guide for more details.',
        ),
      ),
      maxInstanceRequestConcurrency: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Sets the maximum number of concurrent requests that each instance can receive. Defaults to 1.',
        ),
      ),
      minInstanceCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The limit on the minimum number of function instances that may coexist at a given time. Function instances are kept in idle state for a short period after they finished executing the request to reduce cold start time for subsequent requests. Setting a minimum instance count will ensure that the given number of instances are kept running in idle state always. This can help with cold start times when jump in incoming request count occurs after the idle instance would have been stopped in the default case.',
        ),
      ),
      revision: v.pipe(
        v.string(),
        v.description('Output only. The name of service revision.'),
        v.metadata({ readOnly: true }),
      ),
      secretEnvironmentVariables: v.pipe(
        v.array(SecretEnvVarSchema),
        v.description('Secret environment variables configuration.'),
      ),
      secretVolumes: v.pipe(
        v.array(SecretVolumeSchema),
        v.description('Secret volumes configuration.'),
      ),
      securityLevel: v.pipe(
        v.picklist(['SECURITY_LEVEL_UNSPECIFIED', 'SECURE_ALWAYS', 'SECURE_OPTIONAL']),
        v.description(
          'Security level configure whether the function only accepts https. This configuration is only applicable to 1st Gen functions with Http trigger. By default https is optional for 1st Gen functions; 2nd Gen functions are https ONLY.',
        ),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the service associated with a Function. The format of this field is `projects/{project}/locations/{region}/services/{service}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description(
          "The email of the service's service account. If empty, defaults to `{project_number}-compute@developer.gserviceaccount.com`.",
        ),
      ),
      timeoutSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The function execution timeout. Execution is considered failed and can be terminated if the function is not completed at the end of the timeout period. Defaults to 60 seconds.',
        ),
      ),
      uri: v.pipe(
        v.string(),
        v.description('Output only. URI of the Service deployed.'),
        v.metadata({ readOnly: true }),
      ),
      vpcConnector: v.pipe(
        v.string(),
        v.description(
          'The Serverless VPC Access connector that this cloud function can connect to. The format of this field is `projects/*/locations/*/connectors/*`.',
        ),
      ),
      vpcConnectorEgressSettings: v.pipe(
        v.picklist([
          'VPC_CONNECTOR_EGRESS_SETTINGS_UNSPECIFIED',
          'PRIVATE_RANGES_ONLY',
          'ALL_TRAFFIC',
        ]),
        v.description(
          'The egress settings for the connector, controlling what traffic is diverted through it.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes the Service being deployed. Currently Supported : Cloud Run (fully managed).',
  ),
)

export type ServiceConfig = v.InferOutput<typeof ServiceConfigSchema>

export const GoogleCloudFunctionsV2StateMessageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('The message.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']),
        v.description('Severity of the state message.'),
      ),
      type: v.pipe(v.string(), v.description('One-word CamelCase type of the state message.')),
    }),
  ),
  v.description('Informational messages about the state of the Cloud Function or Operation.'),
)

export type GoogleCloudFunctionsV2StateMessage = v.InferOutput<
  typeof GoogleCloudFunctionsV2StateMessageSchema
>

export const UpgradeInfoSchema = v.pipe(
  v.partial(
    v.object({
      buildConfig: v.pipe(
        BuildConfigSchema,
        v.description(
          'Describes the Build step of the function that builds a container to prepare for 2nd gen upgrade.',
        ),
      ),
      eventTrigger: v.pipe(
        EventTriggerSchema,
        v.description(
          'Describes the Event trigger which has been setup to prepare for 2nd gen upgrade.',
        ),
      ),
      serviceConfig: v.pipe(
        ServiceConfigSchema,
        v.description(
          'Describes the Cloud Run service which has been setup to prepare for 2nd gen upgrade.',
        ),
      ),
      upgradeState: v.pipe(
        v.picklist([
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
        ]),
        v.description('UpgradeState of the function'),
      ),
    }),
  ),
  v.description(
    "Information related to: * A function's eligibility for 1st Gen to 2nd Gen migration * Current state of migration for function undergoing migration.",
  ),
)

export type UpgradeInfo = v.InferOutput<typeof UpgradeInfoSchema>

export const FunctionSchema = v.pipe(
  v.partial(
    v.object({
      buildConfig: v.pipe(
        BuildConfigSchema,
        v.description(
          'Describes the Build step of the function that builds a container from the given source.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('User-provided description of a function.')),
      environment: v.pipe(
        v.picklist(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2']),
        v.description('Describe whether the function is 1st Gen or 2nd Gen.'),
      ),
      eventTrigger: v.pipe(
        EventTriggerSchema,
        v.description(
          'An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service.',
        ),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          '[Preview] Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Labels associated with this Cloud Function.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`',
        ),
      ),
      satisfiesPzs: v.pipe(
        v.boolean(),
        v.description('Output only. Reserved for future use.'),
        v.metadata({ readOnly: true }),
      ),
      serviceConfig: v.pipe(
        ServiceConfigSchema,
        v.description(
          'Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed).',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'FAILED', 'DEPLOYING', 'DELETING', 'UNKNOWN']),
        v.description('Output only. State of the function.'),
        v.metadata({ readOnly: true }),
      ),
      stateMessages: v.pipe(
        v.array(GoogleCloudFunctionsV2StateMessageSchema),
        v.description('Output only. State Messages for this Cloud Function.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update timestamp of a Cloud Function.'),
        v.metadata({ readOnly: true }),
      ),
      upgradeInfo: v.pipe(
        UpgradeInfoSchema,
        v.description('Output only. UpgradeInfo for this Cloud Function'),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(
        v.string(),
        v.description('Output only. The deployed url for the function.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Describes a Cloud Function that contains user computation executed in response to an event. It encapsulates function and trigger configurations.',
  ),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const GenerateDownloadUrlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request of `GenerateDownloadUrl` method.'),
)

export type GenerateDownloadUrlRequest = v.InferOutput<typeof GenerateDownloadUrlRequestSchema>

export const GenerateDownloadUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      downloadUrl: v.pipe(
        v.string(),
        v.description(
          'The generated Google Cloud Storage signed URL that should be used for function source code download.',
        ),
      ),
    }),
  ),
  v.description('Response of `GenerateDownloadUrl` method.'),
)

export type GenerateDownloadUrlResponse = v.InferOutput<typeof GenerateDownloadUrlResponseSchema>

export const GenerateUploadUrlRequestSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        v.picklist(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2']),
        v.description(
          'The function environment the generated upload url will be used for. The upload url for 2nd Gen functions can also be used for 1st gen functions, but not vice versa. If not specified, 2nd generation-style upload URLs are generated.',
        ),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          "[Preview] Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function source code objects in intermediate Cloud Storage buckets. When you generate an upload url and upload your source code, it gets copied to an intermediate Cloud Storage bucket. The source code is then copied to a versioned directory in the sources bucket in the consumer project during the function deployment. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`. The Google Cloud Functions service account (service-{project_number}@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role 'Cloud KMS CryptoKey Encrypter/Decrypter (roles/cloudkms.cryptoKeyEncrypterDecrypter)' on the Key/KeyRing/Project/Organization (least access preferred).",
        ),
      ),
    }),
  ),
  v.description('Request of `GenerateSourceUploadUrl` method.'),
)

export type GenerateUploadUrlRequest = v.InferOutput<typeof GenerateUploadUrlRequestSchema>

export const GenerateUploadUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      storageSource: v.pipe(
        StorageSourceSchema,
        v.description(
          'The location of the source code in the upload bucket. Once the archive is uploaded using the `upload_url` use this field to set the `function.build_config.source.storage_source` during CreateFunction and UpdateFunction. Generation defaults to 0, as Cloud Storage provides a new generation only upon uploading a new object or version of an object.',
        ),
      ),
      uploadUrl: v.pipe(
        v.string(),
        v.description(
          'The generated Google Cloud Storage signed URL that should be used for a function source code upload. The uploaded file should be a zip archive which contains a function.',
        ),
      ),
    }),
  ),
  v.description('Response of `GenerateSourceUploadUrl` method.'),
)

export type GenerateUploadUrlResponse = v.InferOutput<typeof GenerateUploadUrlResponseSchema>

export const GoogleCloudFunctionsV2LocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.pipe(
        v.array(v.picklist(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2'])),
        v.description('The Cloud Function environments this location supports.'),
      ),
    }),
  ),
  v.description('Extra GCF specific location information.'),
)

export type GoogleCloudFunctionsV2LocationMetadata = v.InferOutput<
  typeof GoogleCloudFunctionsV2LocationMetadataSchema
>

export const GoogleCloudFunctionsV2StageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Message describing the Stage')),
      name: v.pipe(
        v.picklist([
          'NAME_UNSPECIFIED',
          'ARTIFACT_REGISTRY',
          'BUILD',
          'SERVICE',
          'TRIGGER',
          'SERVICE_ROLLBACK',
          'TRIGGER_ROLLBACK',
        ]),
        v.description('Name of the Stage. This will be unique for each Stage.'),
      ),
      resource: v.pipe(v.string(), v.description('Resource of the Stage')),
      resourceUri: v.pipe(v.string(), v.description('Link to the current Stage resource')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE']),
        v.description('Current state of the Stage'),
      ),
      stateMessages: v.pipe(
        v.array(GoogleCloudFunctionsV2StateMessageSchema),
        v.description('State messages from the current Stage.'),
      ),
    }),
  ),
  v.description('Each Stage of the deployment process'),
)

export type GoogleCloudFunctionsV2Stage = v.InferOutput<typeof GoogleCloudFunctionsV2StageSchema>

export const GoogleCloudFunctionsV2OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(v.string(), v.description('API version used to start the operation.')),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
      ),
      createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
      endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
      operationType: v.pipe(
        v.picklist([
          'OPERATIONTYPE_UNSPECIFIED',
          'CREATE_FUNCTION',
          'UPDATE_FUNCTION',
          'DELETE_FUNCTION',
          'REDIRECT_FUNCTION_UPGRADE_TRAFFIC',
          'ROLLBACK_FUNCTION_UPGRADE_TRAFFIC',
          'SETUP_FUNCTION_UPGRADE_CONFIG',
          'ABORT_FUNCTION_UPGRADE',
          'COMMIT_FUNCTION_UPGRADE',
        ]),
        v.description('The operation type.'),
      ),
      requestResource: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('The original request that started the operation.'),
      ),
      sourceToken: v.pipe(
        v.string(),
        v.description(
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
        ),
      ),
      stages: v.pipe(
        v.array(GoogleCloudFunctionsV2StageSchema),
        v.description('Mechanism for reporting in-progress stages'),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Human-readable status of the operation, if any.'),
      ),
      target: v.pipe(
        v.string(),
        v.description('Server-defined resource path for the target of the operation.'),
      ),
      verb: v.pipe(v.string(), v.description('Name of the verb executed by the operation.')),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type GoogleCloudFunctionsV2OperationMetadata = v.InferOutput<
  typeof GoogleCloudFunctionsV2OperationMetadataSchema
>

export const GoogleCloudFunctionsV2alphaLocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.pipe(
        v.array(v.picklist(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2'])),
        v.description('The Cloud Function environments this location supports.'),
      ),
    }),
  ),
  v.description('Extra GCF specific location information.'),
)

export type GoogleCloudFunctionsV2alphaLocationMetadata = v.InferOutput<
  typeof GoogleCloudFunctionsV2alphaLocationMetadataSchema
>

export const GoogleCloudFunctionsV2alphaStateMessageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('The message.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']),
        v.description('Severity of the state message.'),
      ),
      type: v.pipe(v.string(), v.description('One-word CamelCase type of the state message.')),
    }),
  ),
  v.description('Informational messages about the state of the Cloud Function or Operation.'),
)

export type GoogleCloudFunctionsV2alphaStateMessage = v.InferOutput<
  typeof GoogleCloudFunctionsV2alphaStateMessageSchema
>

export const GoogleCloudFunctionsV2alphaStageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Message describing the Stage')),
      name: v.pipe(
        v.picklist([
          'NAME_UNSPECIFIED',
          'ARTIFACT_REGISTRY',
          'BUILD',
          'SERVICE',
          'TRIGGER',
          'SERVICE_ROLLBACK',
          'TRIGGER_ROLLBACK',
        ]),
        v.description('Name of the Stage. This will be unique for each Stage.'),
      ),
      resource: v.pipe(v.string(), v.description('Resource of the Stage')),
      resourceUri: v.pipe(v.string(), v.description('Link to the current Stage resource')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE']),
        v.description('Current state of the Stage'),
      ),
      stateMessages: v.pipe(
        v.array(GoogleCloudFunctionsV2alphaStateMessageSchema),
        v.description('State messages from the current Stage.'),
      ),
    }),
  ),
  v.description('Each Stage of the deployment process'),
)

export type GoogleCloudFunctionsV2alphaStage = v.InferOutput<
  typeof GoogleCloudFunctionsV2alphaStageSchema
>

export const GoogleCloudFunctionsV2alphaOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(v.string(), v.description('API version used to start the operation.')),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
      ),
      createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
      endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
      operationType: v.pipe(
        v.picklist([
          'OPERATIONTYPE_UNSPECIFIED',
          'CREATE_FUNCTION',
          'UPDATE_FUNCTION',
          'DELETE_FUNCTION',
          'REDIRECT_FUNCTION_UPGRADE_TRAFFIC',
          'ROLLBACK_FUNCTION_UPGRADE_TRAFFIC',
          'SETUP_FUNCTION_UPGRADE_CONFIG',
          'ABORT_FUNCTION_UPGRADE',
          'COMMIT_FUNCTION_UPGRADE',
        ]),
        v.description('The operation type.'),
      ),
      requestResource: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('The original request that started the operation.'),
      ),
      sourceToken: v.pipe(
        v.string(),
        v.description(
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
        ),
      ),
      stages: v.pipe(
        v.array(GoogleCloudFunctionsV2alphaStageSchema),
        v.description('Mechanism for reporting in-progress stages'),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Human-readable status of the operation, if any.'),
      ),
      target: v.pipe(
        v.string(),
        v.description('Server-defined resource path for the target of the operation.'),
      ),
      verb: v.pipe(v.string(), v.description('Name of the verb executed by the operation.')),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type GoogleCloudFunctionsV2alphaOperationMetadata = v.InferOutput<
  typeof GoogleCloudFunctionsV2alphaOperationMetadataSchema
>

export const GoogleCloudFunctionsV2betaLocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.pipe(
        v.array(v.picklist(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2'])),
        v.description('The Cloud Function environments this location supports.'),
      ),
    }),
  ),
  v.description('Extra GCF specific location information.'),
)

export type GoogleCloudFunctionsV2betaLocationMetadata = v.InferOutput<
  typeof GoogleCloudFunctionsV2betaLocationMetadataSchema
>

export const GoogleCloudFunctionsV2betaStateMessageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('The message.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']),
        v.description('Severity of the state message.'),
      ),
      type: v.pipe(v.string(), v.description('One-word CamelCase type of the state message.')),
    }),
  ),
  v.description('Informational messages about the state of the Cloud Function or Operation.'),
)

export type GoogleCloudFunctionsV2betaStateMessage = v.InferOutput<
  typeof GoogleCloudFunctionsV2betaStateMessageSchema
>

export const GoogleCloudFunctionsV2betaStageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Message describing the Stage')),
      name: v.pipe(
        v.picklist([
          'NAME_UNSPECIFIED',
          'ARTIFACT_REGISTRY',
          'BUILD',
          'SERVICE',
          'TRIGGER',
          'SERVICE_ROLLBACK',
          'TRIGGER_ROLLBACK',
        ]),
        v.description('Name of the Stage. This will be unique for each Stage.'),
      ),
      resource: v.pipe(v.string(), v.description('Resource of the Stage')),
      resourceUri: v.pipe(v.string(), v.description('Link to the current Stage resource')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE']),
        v.description('Current state of the Stage'),
      ),
      stateMessages: v.pipe(
        v.array(GoogleCloudFunctionsV2betaStateMessageSchema),
        v.description('State messages from the current Stage.'),
      ),
    }),
  ),
  v.description('Each Stage of the deployment process'),
)

export type GoogleCloudFunctionsV2betaStage = v.InferOutput<
  typeof GoogleCloudFunctionsV2betaStageSchema
>

export const GoogleCloudFunctionsV2betaOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(v.string(), v.description('API version used to start the operation.')),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
      ),
      createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
      endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
      operationType: v.pipe(
        v.picklist([
          'OPERATIONTYPE_UNSPECIFIED',
          'CREATE_FUNCTION',
          'UPDATE_FUNCTION',
          'DELETE_FUNCTION',
          'REDIRECT_FUNCTION_UPGRADE_TRAFFIC',
          'ROLLBACK_FUNCTION_UPGRADE_TRAFFIC',
          'SETUP_FUNCTION_UPGRADE_CONFIG',
          'ABORT_FUNCTION_UPGRADE',
          'COMMIT_FUNCTION_UPGRADE',
        ]),
        v.description('The operation type.'),
      ),
      requestResource: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('The original request that started the operation.'),
      ),
      sourceToken: v.pipe(
        v.string(),
        v.description(
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
        ),
      ),
      stages: v.pipe(
        v.array(GoogleCloudFunctionsV2betaStageSchema),
        v.description('Mechanism for reporting in-progress stages'),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Human-readable status of the operation, if any.'),
      ),
      target: v.pipe(
        v.string(),
        v.description('Server-defined resource path for the target of the operation.'),
      ),
      verb: v.pipe(v.string(), v.description('Name of the verb executed by the operation.')),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type GoogleCloudFunctionsV2betaOperationMetadata = v.InferOutput<
  typeof GoogleCloudFunctionsV2betaOperationMetadataSchema
>

export const ListFunctionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      functions: v.pipe(
        v.array(FunctionSchema),
        v.description('The functions that match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description(
          'Locations that could not be reached. The response does not include any functions from these locations.',
        ),
      ),
    }),
  ),
  v.description('Response for the `ListFunctions` method.'),
)

export type ListFunctionsResponse = v.InferOutput<typeof ListFunctionsResponseSchema>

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
  v.description('A resource that represents a Google Cloud location.'),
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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const RuntimeSchema = v.pipe(
  v.partial(
    v.object({
      decommissionDate: v.pipe(DateSchema, v.description('Decommission date for the runtime.')),
      deprecationDate: v.pipe(DateSchema, v.description('Deprecation date for the runtime.')),
      displayName: v.pipe(
        v.string(),
        v.description("The user facing name, eg 'Go 1.13', 'Node.js 12', etc."),
      ),
      environment: v.pipe(
        v.picklist(['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2']),
        v.description('The environment for the runtime.'),
      ),
      name: v.pipe(
        v.string(),
        v.description("The name of the runtime, e.g., 'go113', 'nodejs12', etc."),
      ),
      stage: v.pipe(
        v.picklist([
          'RUNTIME_STAGE_UNSPECIFIED',
          'DEVELOPMENT',
          'ALPHA',
          'BETA',
          'GA',
          'DEPRECATED',
          'DECOMMISSIONED',
        ]),
        v.description('The stage of life this runtime is in, e.g., BETA, GA, etc.'),
      ),
      warnings: v.pipe(
        v.array(v.string()),
        v.description('Warning messages, e.g., a deprecation warning.'),
      ),
    }),
  ),
  v.description(
    'Describes a runtime and any special information (e.g., deprecation status) related to it.',
  ),
)

export type Runtime = v.InferOutput<typeof RuntimeSchema>

export const ListRuntimesResponseSchema = v.pipe(
  v.partial(
    v.object({
      runtimes: v.pipe(
        v.array(RuntimeSchema),
        v.description('The runtimes that match the request.'),
      ),
    }),
  ),
  v.description('Response for the `ListRuntimes` method.'),
)

export type ListRuntimesResponse = v.InferOutput<typeof ListRuntimesResponseSchema>

export const OperationMetadataV1Schema = v.pipe(
  v.partial(
    v.object({
      buildId: v.pipe(
        v.string(),
        v.description(
          'The Cloud Build ID of the function created or updated by an API call. This field is only populated for Create and Update operations.',
        ),
      ),
      buildName: v.pipe(
        v.string(),
        v.description(
          'The Cloud Build Name of the function deployment. This field is only populated for Create and Update operations. `projects//locations//builds/`.',
        ),
      ),
      request: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('The original request that started the operation.'),
      ),
      sourceToken: v.pipe(
        v.string(),
        v.description(
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
        ),
      ),
      target: v.pipe(
        v.string(),
        v.description(
          'Target of the operation - for example `projects/project-1/locations/region-1/functions/function-1`',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'OPERATION_UNSPECIFIED',
          'CREATE_FUNCTION',
          'UPDATE_FUNCTION',
          'DELETE_FUNCTION',
        ]),
        v.description('Type of operation.'),
      ),
      updateTime: v.pipe(v.string(), v.description('The last update timestamp of the operation.')),
      versionId: v.pipe(
        v.string(),
        v.description(
          'Version id of the function created or updated by an API call. This field is only populated for Create and Update operations.',
        ),
      ),
    }),
  ),
  v.description('Metadata describing an Operation'),
)

export type OperationMetadataV1 = v.InferOutput<typeof OperationMetadataV1Schema>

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
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const RedirectFunctionUpgradeTrafficRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `RedirectFunctionUpgradeTraffic` method.'),
)

export type RedirectFunctionUpgradeTrafficRequest = v.InferOutput<
  typeof RedirectFunctionUpgradeTrafficRequestSchema
>

export const RollbackFunctionUpgradeTrafficRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `RollbackFunctionUpgradeTraffic` method.'),
)

export type RollbackFunctionUpgradeTrafficRequest = v.InferOutput<
  typeof RollbackFunctionUpgradeTrafficRequestSchema
>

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

export const SetupFunctionUpgradeConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `SetupFunctionUpgradeConfig` method.'),
)

export type SetupFunctionUpgradeConfigRequest = v.InferOutput<
  typeof SetupFunctionUpgradeConfigRequestSchema
>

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

export const getV2NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV2NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const patchV2NameHandler = defineHandler({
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
      updateMask: v.string(),
    }),
  ),
  json: FunctionSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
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

export const getV2NameOperationsHandler = defineHandler({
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

export const postV2NameAbortFunctionUpgradeHandler = defineHandler({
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
  json: AbortFunctionUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV2NameCommitFunctionUpgradeHandler = defineHandler({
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
  json: CommitFunctionUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV2NameGenerateDownloadUrlHandler = defineHandler({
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
  json: GenerateDownloadUrlRequestSchema,
  response: GenerateDownloadUrlResponseSchema,
})

export const postV2NameRedirectFunctionUpgradeTrafficHandler = defineHandler({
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
  json: RedirectFunctionUpgradeTrafficRequestSchema,
  response: OperationSchema,
})

export const postV2NameRollbackFunctionUpgradeTrafficHandler = defineHandler({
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
  json: RollbackFunctionUpgradeTrafficRequestSchema,
  response: OperationSchema,
})

export const postV2NameSetupFunctionUpgradeConfigHandler = defineHandler({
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
  json: SetupFunctionUpgradeConfigRequestSchema,
  response: OperationSchema,
})

export const getV2ParentFunctionsHandler = defineHandler({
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
  response: ListFunctionsResponseSchema,
})

export const postV2ParentFunctionsHandler = defineHandler({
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
      functionId: v.string(),
    }),
  ),
  json: FunctionSchema,
  response: OperationSchema,
})

export const postV2ParentFunctionsGenerateUploadUrlHandler = defineHandler({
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
    }),
  ),
  json: GenerateUploadUrlRequestSchema,
  response: GenerateUploadUrlResponseSchema,
})

export const getV2ParentRuntimesHandler = defineHandler({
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
    }),
  ),
  response: ListRuntimesResponseSchema,
})

export const getV2ResourceGetIamPolicyHandler = defineHandler({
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

export const postV2ResourceSetIamPolicyHandler = defineHandler({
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

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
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
