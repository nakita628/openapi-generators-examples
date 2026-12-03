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

export const AbortFunctionUpgradeRequestSchema = Type.Object(
  {},
  {
    ref: 'AbortFunctionUpgradeRequest',
    description: 'Request for the `AbortFunctionUpgrade` method.',
  },
)

export type AbortFunctionUpgradeRequest = Static<typeof AbortFunctionUpgradeRequestSchema>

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

export const AutomaticUpdatePolicySchema = Type.Object(
  {},
  {
    ref: 'AutomaticUpdatePolicy',
    description:
      'Security patches are applied automatically to the runtime without requiring the function to be redeployed.',
  },
)

export type AutomaticUpdatePolicy = Static<typeof AutomaticUpdatePolicySchema>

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
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const OnDeployUpdatePolicySchema = Type.Object(
  {
    runtimeVersion: Type.Optional(
      Type.String({
        description:
          'Output only. contains the runtime version which was used during latest function deployment.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OnDeployUpdatePolicy',
    description: 'Security patches are only applied when a function is redeployed.',
  },
)

export type OnDeployUpdatePolicy = Static<typeof OnDeployUpdatePolicySchema>

export const RepoSourceSchema = Type.Object(
  {
    branchName: Type.Optional(
      Type.String({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
    commitSha: Type.Optional(Type.String({ description: 'Explicit commit SHA to build.' })),
    dir: Type.Optional(
      Type.String({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution. eg. helloworld (no leading slash allowed)",
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      }),
    ),
    repoName: Type.Optional(Type.String({ description: 'Name of the Cloud Source Repository.' })),
    tagName: Type.Optional(
      Type.String({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
  },
  { ref: 'RepoSource', description: 'Location of the source in a Google Cloud Source Repository.' },
)

export type RepoSource = Static<typeof RepoSourceSchema>

export const StorageSourceSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage object containing the source. This object must be a gzipped archive file (`.tar.gz`) containing source to build.',
      }),
    ),
  },
  {
    ref: 'StorageSource',
    description: 'Location of the source in an archive file in Google Cloud Storage.',
  },
)

export type StorageSource = Static<typeof StorageSourceSchema>

export const SourceSchema = Type.Object(
  {
    gitUri: Type.Optional(
      Type.String({
        description:
          'If provided, get the source from GitHub repository. This option is valid only for GCF 1st Gen function. Example: https://github.com///blob//',
      }),
    ),
    repoSource: Type.Optional(RepoSourceSchema),
    storageSource: Type.Optional(StorageSourceSchema),
  },
  { ref: 'Source', description: 'The location of the function source code.' },
)

export type Source = Static<typeof SourceSchema>

export const SourceProvenanceSchema = Type.Object(
  {
    gitUri: Type.Optional(
      Type.String({
        description:
          "A copy of the build's `source.git_uri`, if exists, with any commits resolved.",
      }),
    ),
    resolvedRepoSource: Type.Optional(RepoSourceSchema),
    resolvedStorageSource: Type.Optional(StorageSourceSchema),
  },
  {
    ref: 'SourceProvenance',
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  },
)

export type SourceProvenance = Static<typeof SourceProvenanceSchema>

export const BuildConfigSchema = Type.Object(
  {
    automaticUpdatePolicy: Type.Optional(AutomaticUpdatePolicySchema),
    build: Type.Optional(
      Type.String({
        description:
          'Output only. The Cloud Build name of the latest successful deployment of the function.',
        readOnly: true,
      }),
    ),
    dockerRegistry: Type.Optional(
      Type.Union(
        [
          Type.Literal('DOCKER_REGISTRY_UNSPECIFIED'),
          Type.Literal('CONTAINER_REGISTRY'),
          Type.Literal('ARTIFACT_REGISTRY'),
        ],
        {
          description:
            'Docker Registry to use for this deployment. This configuration is only applicable to 1st Gen functions, 2nd Gen functions can only use Artifact Registry. If `docker_repository` field is specified, this field will be automatically set as `ARTIFACT_REGISTRY`. If unspecified, it currently defaults to `CONTAINER_REGISTRY`. This field may be overridden by the backend for eligible deployments.',
        },
      ),
    ),
    dockerRepository: Type.Optional(
      Type.String({
        description:
          "Repository in Artifact Registry to which the function docker image will be pushed after it is built by Cloud Build. If specified by user, it is created and managed by user with a customer managed encryption key. Otherwise, GCF will create and use a repository named 'gcf-artifacts' for every deployed region. It must match the pattern `projects/{project}/locations/{location}/repositories/{repository}`. Cross-project repositories are not supported. Cross-location repositories are not supported. Repository format must be 'DOCKER'.",
      }),
    ),
    entryPoint: Type.Optional(
      Type.String({
        description:
          'The name of the function (as defined in source code) that will be executed. Defaults to the resource name suffix, if not specified. For backward compatibility, if function with given name is not found, then the system will try to use function named "function". For Node.js this is name of a function exported by the module specified in `source_location`.',
      }),
    ),
    environmentVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'User-provided build-time environment variables for the function',
      }),
    ),
    onDeployUpdatePolicy: Type.Optional(OnDeployUpdatePolicySchema),
    runtime: Type.Optional(
      Type.String({
        description:
          'The runtime in which to run the function. Required when deploying a new function, optional when updating an existing function. For a complete list of possible choices, see the [`gcloud` command reference](https://cloud.google.com/sdk/gcloud/reference/functions/deploy#--runtime).',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description: '[Preview] Service account to be used for building the container',
      }),
    ),
    source: Type.Optional(SourceSchema),
    sourceProvenance: Type.Optional(SourceProvenanceSchema),
    sourceToken: Type.Optional(
      Type.String({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      }),
    ),
    workerPool: Type.Optional(
      Type.String({
        description:
          'Name of the Cloud Build Custom Worker Pool that should be used to build the function. The format of this field is `projects/{project}/locations/{region}/workerPools/{workerPool}` where {project} and {region} are the project id and region respectively where the worker pool is defined and {workerPool} is the short name of the worker pool. If the project id is not the same as the function, then the Cloud Functions Service Agent (service-@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role Cloud Build Custom Workers Builder (roles/cloudbuild.customworkers.builder) in the project.',
      }),
    ),
  },
  {
    ref: 'BuildConfig',
    description:
      'Describes the Build step of the function that builds a container from the given source.',
  },
)

export type BuildConfig = Static<typeof BuildConfigSchema>

export const CommitFunctionUpgradeRequestSchema = Type.Object(
  {},
  {
    ref: 'CommitFunctionUpgradeRequest',
    description: 'Request for the `CommitFunctionUpgrade` method.',
  },
)

export type CommitFunctionUpgradeRequest = Static<typeof CommitFunctionUpgradeRequestSchema>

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

export const EventFilterSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.String({ description: 'Required. The name of a CloudEvents attribute.' }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          'Optional. The operator used for matching the events with the value of the filter. If not specified, only events that have an exact key-value pair specified in the filter are matched. The only allowed value is `match-path-pattern`.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'Required. The value for the attribute.' })),
  },
  {
    ref: 'EventFilter',
    description: 'Filters events based on exact matches on the CloudEvents attributes.',
  },
)

export type EventFilter = Static<typeof EventFilterSchema>

export const EventTriggerSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the channel associated with the trigger in `projects/{project}/locations/{location}/channels/{channel}` format. You must provide a channel to receive events from Eventarc SaaS partners.',
      }),
    ),
    eventFilters: Type.Optional(
      Type.Array(EventFilterSchema, { description: 'Criteria used to filter events.' }),
    ),
    eventType: Type.Optional(
      Type.String({
        description:
          'Required. The type of event to observe. For example: `google.cloud.audit.log.v1.written` or `google.cloud.pubsub.topic.v1.messagePublished`.',
      }),
    ),
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          'Optional. The name of a Pub/Sub topic in the same project that will be used as the transport topic for the event delivery. Format: `projects/{project}/topics/{topic}`. This is only valid for events of type `google.cloud.pubsub.topic.v1.messagePublished`. The topic provided here will not be deleted at function deletion.',
      }),
    ),
    retryPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('RETRY_POLICY_UNSPECIFIED'),
          Type.Literal('RETRY_POLICY_DO_NOT_RETRY'),
          Type.Literal('RETRY_POLICY_RETRY'),
        ],
        {
          description:
            'Optional. If unset, then defaults to ignoring failures (i.e. not retrying them).',
        },
      ),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Optional. The hostname of the service that 1st Gen function should be observed. If no string is provided, the default service implementing the API will be used. For example, `storage.googleapis.com` is the default for all event types in the `google.storage` namespace. The field is only applicable to 1st Gen functions.',
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({
        description:
          "Optional. The email of the trigger's service account. The service account must have permission to invoke Cloud Run services, the permission is `run.routes.invoke`. If empty, defaults to the Compute Engine default service account: `{project_number}-compute@developer.gserviceaccount.com`.",
      }),
    ),
    trigger: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the Eventarc trigger. The format of this field is `projects/{project}/locations/{region}/triggers/{trigger}`.',
        readOnly: true,
      }),
    ),
    triggerRegion: Type.Optional(
      Type.String({
        description:
          'The region that the trigger will be in. The trigger will only receive events originating in this region. It can be the same region as the function, a different region or multi-region, or the global region. If not provided, defaults to the same region as the function.',
      }),
    ),
  },
  {
    ref: 'EventTrigger',
    description: 'Describes EventTrigger, used to request events to be sent from another service.',
  },
)

export type EventTrigger = Static<typeof EventTriggerSchema>

export const SecretEnvVarSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Name of the environment variable.' })),
    projectId: Type.Optional(
      Type.String({
        description:
          'Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.',
      }),
    ),
    secret: Type.Optional(
      Type.String({
        description: 'Name of the secret in secret manager (not the full resource name).',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          "Version of the secret (version number or the string 'latest'). It is recommended to use a numeric version for secret environment variables as any updates to the secret value is not reflected until new instances start.",
      }),
    ),
  },
  {
    ref: 'SecretEnvVar',
    description:
      'Configuration for a secret environment variable. It has the information necessary to fetch the secret value from secret manager and expose it as an environment variable.',
  },
)

export type SecretEnvVar = Static<typeof SecretEnvVarSchema>

export const SecretVersionSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          "Relative path of the file under the mount path where the secret value for this version will be fetched and made available. For example, setting the mount_path as '/etc/secrets' and path as `secret_foo` would mount the secret value file at `/etc/secrets/secret_foo`.",
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          "Version of the secret (version number or the string 'latest'). It is preferable to use `latest` version with secret volumes as secret value changes are reflected immediately.",
      }),
    ),
  },
  { ref: 'SecretVersion', description: 'Configuration for a single version.' },
)

export type SecretVersion = Static<typeof SecretVersionSchema>

export const SecretVolumeSchema = Type.Object(
  {
    mountPath: Type.Optional(
      Type.String({
        description:
          'The path within the container to mount the secret volume. For example, setting the mount_path as `/etc/secrets` would mount the secret value files under the `/etc/secrets` directory. This directory will also be completely shadowed and unavailable to mount any other secrets. Recommended mount path: /etc/secrets',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.',
      }),
    ),
    secret: Type.Optional(
      Type.String({
        description: 'Name of the secret in secret manager (not the full resource name).',
      }),
    ),
    versions: Type.Optional(
      Type.Array(SecretVersionSchema, {
        description:
          'List of secret versions to mount for this secret. If empty, the `latest` version of the secret will be made available in a file named after the secret under the mount point.',
      }),
    ),
  },
  {
    ref: 'SecretVolume',
    description:
      'Configuration for a secret volume. It has the information necessary to fetch the secret value from secret manager and make it available as files mounted at the requested paths within the application container.',
  },
)

export type SecretVolume = Static<typeof SecretVolumeSchema>

export const ServiceConfigSchema = Type.Object(
  {
    allTrafficOnLatestRevision: Type.Optional(
      Type.Boolean({
        description:
          'Whether 100% of traffic is routed to the latest revision. On CreateFunction and UpdateFunction, when set to true, the revision being deployed will serve 100% of traffic, ignoring any traffic split settings, if any. On GetFunction, true will be returned if the latest revision is serving 100% of traffic.',
      }),
    ),
    availableCpu: Type.Optional(
      Type.String({
        description:
          'The number of CPUs used in a single container instance. Default value is calculated from available memory. Supports the same values as Cloud Run, see https://cloud.google.com/run/docs/reference/rest/v1/Container#resourcerequirements Example: "1" indicates 1 vCPU',
      }),
    ),
    availableMemory: Type.Optional(
      Type.String({
        description:
          'The amount of memory available for a function. Defaults to 256M. Supported units are k, M, G, Mi, Gi. If no unit is supplied the value is interpreted as bytes. See https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/api/resource/quantity.go a full description.',
      }),
    ),
    environmentVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Environment variables that shall be available during function execution.',
      }),
    ),
    ingressSettings: Type.Optional(
      Type.Union(
        [
          Type.Literal('INGRESS_SETTINGS_UNSPECIFIED'),
          Type.Literal('ALLOW_ALL'),
          Type.Literal('ALLOW_INTERNAL_ONLY'),
          Type.Literal('ALLOW_INTERNAL_AND_GCLB'),
        ],
        {
          description:
            'The ingress settings for the function, controlling what traffic can reach it.',
        },
      ),
    ),
    maxInstanceCount: Type.Optional(
      Type.Integer({
        description:
          'The limit on the maximum number of function instances that may coexist at a given time. In some cases, such as rapid traffic surges, Cloud Functions may, for a short period of time, create more instances than the specified max instances limit. If your function cannot tolerate this temporary behavior, you may want to factor in a safety margin and set a lower max instances value than your function can tolerate. See the [Max Instances](https://cloud.google.com/functions/docs/max-instances) Guide for more details.',
      }),
    ),
    maxInstanceRequestConcurrency: Type.Optional(
      Type.Integer({
        description:
          'Sets the maximum number of concurrent requests that each instance can receive. Defaults to 1.',
      }),
    ),
    minInstanceCount: Type.Optional(
      Type.Integer({
        description:
          'The limit on the minimum number of function instances that may coexist at a given time. Function instances are kept in idle state for a short period after they finished executing the request to reduce cold start time for subsequent requests. Setting a minimum instance count will ensure that the given number of instances are kept running in idle state always. This can help with cold start times when jump in incoming request count occurs after the idle instance would have been stopped in the default case.',
      }),
    ),
    revision: Type.Optional(
      Type.String({ description: 'Output only. The name of service revision.', readOnly: true }),
    ),
    secretEnvironmentVariables: Type.Optional(
      Type.Array(SecretEnvVarSchema, {
        description: 'Secret environment variables configuration.',
      }),
    ),
    secretVolumes: Type.Optional(
      Type.Array(SecretVolumeSchema, { description: 'Secret volumes configuration.' }),
    ),
    securityLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECURITY_LEVEL_UNSPECIFIED'),
          Type.Literal('SECURE_ALWAYS'),
          Type.Literal('SECURE_OPTIONAL'),
        ],
        {
          description:
            'Security level configure whether the function only accepts https. This configuration is only applicable to 1st Gen functions with Http trigger. By default https is optional for 1st Gen functions; 2nd Gen functions are https ONLY.',
        },
      ),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the service associated with a Function. The format of this field is `projects/{project}/locations/{region}/services/{service}`',
        readOnly: true,
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({
        description:
          "The email of the service's service account. If empty, defaults to `{project_number}-compute@developer.gserviceaccount.com`.",
      }),
    ),
    timeoutSeconds: Type.Optional(
      Type.Integer({
        description:
          'The function execution timeout. Execution is considered failed and can be terminated if the function is not completed at the end of the timeout period. Defaults to 60 seconds.',
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'Output only. URI of the Service deployed.', readOnly: true }),
    ),
    vpcConnector: Type.Optional(
      Type.String({
        description:
          'The Serverless VPC Access connector that this cloud function can connect to. The format of this field is `projects/*/locations/*/connectors/*`.',
      }),
    ),
    vpcConnectorEgressSettings: Type.Optional(
      Type.Union(
        [
          Type.Literal('VPC_CONNECTOR_EGRESS_SETTINGS_UNSPECIFIED'),
          Type.Literal('PRIVATE_RANGES_ONLY'),
          Type.Literal('ALL_TRAFFIC'),
        ],
        {
          description:
            'The egress settings for the connector, controlling what traffic is diverted through it.',
        },
      ),
    ),
  },
  {
    ref: 'ServiceConfig',
    description:
      'Describes the Service being deployed. Currently Supported : Cloud Run (fully managed).',
  },
)

export type ServiceConfig = Static<typeof ServiceConfigSchema>

export const GoogleCloudFunctionsV2StateMessageSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'The message.' })),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ],
        { description: 'Severity of the state message.' },
      ),
    ),
    type: Type.Optional(
      Type.String({ description: 'One-word CamelCase type of the state message.' }),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2StateMessage',
    description: 'Informational messages about the state of the Cloud Function or Operation.',
  },
)

export type GoogleCloudFunctionsV2StateMessage = Static<
  typeof GoogleCloudFunctionsV2StateMessageSchema
>

export const UpgradeInfoSchema = Type.Object(
  {
    buildConfig: Type.Optional(BuildConfigSchema),
    eventTrigger: Type.Optional(EventTriggerSchema),
    serviceConfig: Type.Optional(ServiceConfigSchema),
    upgradeState: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPGRADE_STATE_UNSPECIFIED'),
          Type.Literal('ELIGIBLE_FOR_2ND_GEN_UPGRADE'),
          Type.Literal('UPGRADE_OPERATION_IN_PROGRESS'),
          Type.Literal('SETUP_FUNCTION_UPGRADE_CONFIG_SUCCESSFUL'),
          Type.Literal('SETUP_FUNCTION_UPGRADE_CONFIG_ERROR'),
          Type.Literal('ABORT_FUNCTION_UPGRADE_ERROR'),
          Type.Literal('REDIRECT_FUNCTION_UPGRADE_TRAFFIC_SUCCESSFUL'),
          Type.Literal('REDIRECT_FUNCTION_UPGRADE_TRAFFIC_ERROR'),
          Type.Literal('ROLLBACK_FUNCTION_UPGRADE_TRAFFIC_ERROR'),
          Type.Literal('COMMIT_FUNCTION_UPGRADE_ERROR'),
        ],
        { description: 'UpgradeState of the function' },
      ),
    ),
  },
  {
    ref: 'UpgradeInfo',
    description:
      "Information related to: * A function's eligibility for 1st Gen to 2nd Gen migration * Current state of migration for function undergoing migration.",
  },
)

export type UpgradeInfo = Static<typeof UpgradeInfoSchema>

export const FunctionSchema = Type.Object(
  {
    buildConfig: Type.Optional(BuildConfigSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User-provided description of a function.' }),
    ),
    environment: Type.Optional(
      Type.Union(
        [Type.Literal('ENVIRONMENT_UNSPECIFIED'), Type.Literal('GEN_1'), Type.Literal('GEN_2')],
        { description: 'Describe whether the function is 1st Gen or 2nd Gen.' },
      ),
    ),
    eventTrigger: Type.Optional(EventTriggerSchema),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          '[Preview] Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Labels associated with this Cloud Function.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`',
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    serviceConfig: Type.Optional(ServiceConfigSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
          Type.Literal('DEPLOYING'),
          Type.Literal('DELETING'),
          Type.Literal('UNKNOWN'),
        ],
        { description: 'Output only. State of the function.', readOnly: true },
      ),
    ),
    stateMessages: Type.Optional(
      Type.Array(GoogleCloudFunctionsV2StateMessageSchema, {
        description: 'Output only. State Messages for this Cloud Function.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of a Cloud Function.',
        readOnly: true,
      }),
    ),
    upgradeInfo: Type.Optional(UpgradeInfoSchema),
    url: Type.Optional(
      Type.String({
        description: 'Output only. The deployed url for the function.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Function',
    description:
      'Describes a Cloud Function that contains user computation executed in response to an event. It encapsulates function and trigger configurations.',
  },
)

export type Function = Static<typeof FunctionSchema>

export const GenerateDownloadUrlRequestSchema = Type.Object(
  {},
  { ref: 'GenerateDownloadUrlRequest', description: 'Request of `GenerateDownloadUrl` method.' },
)

export type GenerateDownloadUrlRequest = Static<typeof GenerateDownloadUrlRequestSchema>

export const GenerateDownloadUrlResponseSchema = Type.Object(
  {
    downloadUrl: Type.Optional(
      Type.String({
        description:
          'The generated Google Cloud Storage signed URL that should be used for function source code download.',
      }),
    ),
  },
  { ref: 'GenerateDownloadUrlResponse', description: 'Response of `GenerateDownloadUrl` method.' },
)

export type GenerateDownloadUrlResponse = Static<typeof GenerateDownloadUrlResponseSchema>

export const GenerateUploadUrlRequestSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.Union(
        [Type.Literal('ENVIRONMENT_UNSPECIFIED'), Type.Literal('GEN_1'), Type.Literal('GEN_2')],
        {
          description:
            'The function environment the generated upload url will be used for. The upload url for 2nd Gen functions can also be used for 1st gen functions, but not vice versa. If not specified, 2nd generation-style upload URLs are generated.',
        },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          "[Preview] Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function source code objects in intermediate Cloud Storage buckets. When you generate an upload url and upload your source code, it gets copied to an intermediate Cloud Storage bucket. The source code is then copied to a versioned directory in the sources bucket in the consumer project during the function deployment. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`. The Google Cloud Functions service account (service-{project_number}@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role 'Cloud KMS CryptoKey Encrypter/Decrypter (roles/cloudkms.cryptoKeyEncrypterDecrypter)' on the Key/KeyRing/Project/Organization (least access preferred).",
      }),
    ),
  },
  { ref: 'GenerateUploadUrlRequest', description: 'Request of `GenerateSourceUploadUrl` method.' },
)

export type GenerateUploadUrlRequest = Static<typeof GenerateUploadUrlRequestSchema>

export const GenerateUploadUrlResponseSchema = Type.Object(
  {
    storageSource: Type.Optional(StorageSourceSchema),
    uploadUrl: Type.Optional(
      Type.String({
        description:
          'The generated Google Cloud Storage signed URL that should be used for a function source code upload. The uploaded file should be a zip archive which contains a function.',
      }),
    ),
  },
  {
    ref: 'GenerateUploadUrlResponse',
    description: 'Response of `GenerateSourceUploadUrl` method.',
  },
)

export type GenerateUploadUrlResponse = Static<typeof GenerateUploadUrlResponseSchema>

export const GoogleCloudFunctionsV2LocationMetadataSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('GEN_1'),
          Type.Literal('GEN_2'),
        ]),
        { description: 'The Cloud Function environments this location supports.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2LocationMetadata',
    description: 'Extra GCF specific location information.',
  },
)

export type GoogleCloudFunctionsV2LocationMetadata = Static<
  typeof GoogleCloudFunctionsV2LocationMetadataSchema
>

export const GoogleCloudFunctionsV2StageSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Message describing the Stage' })),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAME_UNSPECIFIED'),
          Type.Literal('ARTIFACT_REGISTRY'),
          Type.Literal('BUILD'),
          Type.Literal('SERVICE'),
          Type.Literal('TRIGGER'),
          Type.Literal('SERVICE_ROLLBACK'),
          Type.Literal('TRIGGER_ROLLBACK'),
        ],
        { description: 'Name of the Stage. This will be unique for each Stage.' },
      ),
    ),
    resource: Type.Optional(Type.String({ description: 'Resource of the Stage' })),
    resourceUri: Type.Optional(Type.String({ description: 'Link to the current Stage resource' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('COMPLETE'),
        ],
        { description: 'Current state of the Stage' },
      ),
    ),
    stateMessages: Type.Optional(
      Type.Array(GoogleCloudFunctionsV2StateMessageSchema, {
        description: 'State messages from the current Stage.',
      }),
    ),
  },
  { ref: 'GoogleCloudFunctionsV2Stage', description: 'Each Stage of the deployment process' },
)

export type GoogleCloudFunctionsV2Stage = Static<typeof GoogleCloudFunctionsV2StageSchema>

export const GoogleCloudFunctionsV2OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version used to start the operation.' }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATIONTYPE_UNSPECIFIED'),
          Type.Literal('CREATE_FUNCTION'),
          Type.Literal('UPDATE_FUNCTION'),
          Type.Literal('DELETE_FUNCTION'),
          Type.Literal('REDIRECT_FUNCTION_UPGRADE_TRAFFIC'),
          Type.Literal('ROLLBACK_FUNCTION_UPGRADE_TRAFFIC'),
          Type.Literal('SETUP_FUNCTION_UPGRADE_CONFIG'),
          Type.Literal('ABORT_FUNCTION_UPGRADE'),
          Type.Literal('COMMIT_FUNCTION_UPGRADE'),
        ],
        { description: 'The operation type.' },
      ),
    ),
    requestResource: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The original request that started the operation.' },
      ),
    ),
    sourceToken: Type.Optional(
      Type.String({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      }),
    ),
    stages: Type.Optional(
      Type.Array(GoogleCloudFunctionsV2StageSchema, {
        description: 'Mechanism for reporting in-progress stages',
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleCloudFunctionsV2OperationMetadata = Static<
  typeof GoogleCloudFunctionsV2OperationMetadataSchema
>

export const GoogleCloudFunctionsV2alphaLocationMetadataSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('GEN_1'),
          Type.Literal('GEN_2'),
        ]),
        { description: 'The Cloud Function environments this location supports.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2alphaLocationMetadata',
    description: 'Extra GCF specific location information.',
  },
)

export type GoogleCloudFunctionsV2alphaLocationMetadata = Static<
  typeof GoogleCloudFunctionsV2alphaLocationMetadataSchema
>

export const GoogleCloudFunctionsV2alphaStateMessageSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'The message.' })),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ],
        { description: 'Severity of the state message.' },
      ),
    ),
    type: Type.Optional(
      Type.String({ description: 'One-word CamelCase type of the state message.' }),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2alphaStateMessage',
    description: 'Informational messages about the state of the Cloud Function or Operation.',
  },
)

export type GoogleCloudFunctionsV2alphaStateMessage = Static<
  typeof GoogleCloudFunctionsV2alphaStateMessageSchema
>

export const GoogleCloudFunctionsV2alphaStageSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Message describing the Stage' })),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAME_UNSPECIFIED'),
          Type.Literal('ARTIFACT_REGISTRY'),
          Type.Literal('BUILD'),
          Type.Literal('SERVICE'),
          Type.Literal('TRIGGER'),
          Type.Literal('SERVICE_ROLLBACK'),
          Type.Literal('TRIGGER_ROLLBACK'),
        ],
        { description: 'Name of the Stage. This will be unique for each Stage.' },
      ),
    ),
    resource: Type.Optional(Type.String({ description: 'Resource of the Stage' })),
    resourceUri: Type.Optional(Type.String({ description: 'Link to the current Stage resource' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('COMPLETE'),
        ],
        { description: 'Current state of the Stage' },
      ),
    ),
    stateMessages: Type.Optional(
      Type.Array(GoogleCloudFunctionsV2alphaStateMessageSchema, {
        description: 'State messages from the current Stage.',
      }),
    ),
  },
  { ref: 'GoogleCloudFunctionsV2alphaStage', description: 'Each Stage of the deployment process' },
)

export type GoogleCloudFunctionsV2alphaStage = Static<typeof GoogleCloudFunctionsV2alphaStageSchema>

export const GoogleCloudFunctionsV2alphaOperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version used to start the operation.' }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATIONTYPE_UNSPECIFIED'),
          Type.Literal('CREATE_FUNCTION'),
          Type.Literal('UPDATE_FUNCTION'),
          Type.Literal('DELETE_FUNCTION'),
          Type.Literal('REDIRECT_FUNCTION_UPGRADE_TRAFFIC'),
          Type.Literal('ROLLBACK_FUNCTION_UPGRADE_TRAFFIC'),
          Type.Literal('SETUP_FUNCTION_UPGRADE_CONFIG'),
          Type.Literal('ABORT_FUNCTION_UPGRADE'),
          Type.Literal('COMMIT_FUNCTION_UPGRADE'),
        ],
        { description: 'The operation type.' },
      ),
    ),
    requestResource: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The original request that started the operation.' },
      ),
    ),
    sourceToken: Type.Optional(
      Type.String({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      }),
    ),
    stages: Type.Optional(
      Type.Array(GoogleCloudFunctionsV2alphaStageSchema, {
        description: 'Mechanism for reporting in-progress stages',
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2alphaOperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleCloudFunctionsV2alphaOperationMetadata = Static<
  typeof GoogleCloudFunctionsV2alphaOperationMetadataSchema
>

export const GoogleCloudFunctionsV2betaLocationMetadataSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('GEN_1'),
          Type.Literal('GEN_2'),
        ]),
        { description: 'The Cloud Function environments this location supports.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2betaLocationMetadata',
    description: 'Extra GCF specific location information.',
  },
)

export type GoogleCloudFunctionsV2betaLocationMetadata = Static<
  typeof GoogleCloudFunctionsV2betaLocationMetadataSchema
>

export const GoogleCloudFunctionsV2betaStateMessageSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'The message.' })),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ],
        { description: 'Severity of the state message.' },
      ),
    ),
    type: Type.Optional(
      Type.String({ description: 'One-word CamelCase type of the state message.' }),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2betaStateMessage',
    description: 'Informational messages about the state of the Cloud Function or Operation.',
  },
)

export type GoogleCloudFunctionsV2betaStateMessage = Static<
  typeof GoogleCloudFunctionsV2betaStateMessageSchema
>

export const GoogleCloudFunctionsV2betaStageSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Message describing the Stage' })),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAME_UNSPECIFIED'),
          Type.Literal('ARTIFACT_REGISTRY'),
          Type.Literal('BUILD'),
          Type.Literal('SERVICE'),
          Type.Literal('TRIGGER'),
          Type.Literal('SERVICE_ROLLBACK'),
          Type.Literal('TRIGGER_ROLLBACK'),
        ],
        { description: 'Name of the Stage. This will be unique for each Stage.' },
      ),
    ),
    resource: Type.Optional(Type.String({ description: 'Resource of the Stage' })),
    resourceUri: Type.Optional(Type.String({ description: 'Link to the current Stage resource' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('COMPLETE'),
        ],
        { description: 'Current state of the Stage' },
      ),
    ),
    stateMessages: Type.Optional(
      Type.Array(GoogleCloudFunctionsV2betaStateMessageSchema, {
        description: 'State messages from the current Stage.',
      }),
    ),
  },
  { ref: 'GoogleCloudFunctionsV2betaStage', description: 'Each Stage of the deployment process' },
)

export type GoogleCloudFunctionsV2betaStage = Static<typeof GoogleCloudFunctionsV2betaStageSchema>

export const GoogleCloudFunctionsV2betaOperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version used to start the operation.' }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have google.longrunning.Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATIONTYPE_UNSPECIFIED'),
          Type.Literal('CREATE_FUNCTION'),
          Type.Literal('UPDATE_FUNCTION'),
          Type.Literal('DELETE_FUNCTION'),
          Type.Literal('REDIRECT_FUNCTION_UPGRADE_TRAFFIC'),
          Type.Literal('ROLLBACK_FUNCTION_UPGRADE_TRAFFIC'),
          Type.Literal('SETUP_FUNCTION_UPGRADE_CONFIG'),
          Type.Literal('ABORT_FUNCTION_UPGRADE'),
          Type.Literal('COMMIT_FUNCTION_UPGRADE'),
        ],
        { description: 'The operation type.' },
      ),
    ),
    requestResource: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The original request that started the operation.' },
      ),
    ),
    sourceToken: Type.Optional(
      Type.String({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      }),
    ),
    stages: Type.Optional(
      Type.Array(GoogleCloudFunctionsV2betaStageSchema, {
        description: 'Mechanism for reporting in-progress stages',
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudFunctionsV2betaOperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleCloudFunctionsV2betaOperationMetadata = Static<
  typeof GoogleCloudFunctionsV2betaOperationMetadataSchema
>

export const ListFunctionsResponseSchema = Type.Object(
  {
    functions: Type.Optional(
      Type.Array(FunctionSchema, { description: 'The functions that match the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Locations that could not be reached. The response does not include any functions from these locations.',
      }),
    ),
  },
  { ref: 'ListFunctionsResponse', description: 'Response for the `ListFunctions` method.' },
)

export type ListFunctionsResponse = Static<typeof ListFunctionsResponseSchema>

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
  { ref: 'Location', description: 'A resource that represents a Google Cloud location.' },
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
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const RuntimeSchema = Type.Object(
  {
    decommissionDate: Type.Optional(DateSchema),
    deprecationDate: Type.Optional(DateSchema),
    displayName: Type.Optional(
      Type.String({ description: "The user facing name, eg 'Go 1.13', 'Node.js 12', etc." }),
    ),
    environment: Type.Optional(
      Type.Union(
        [Type.Literal('ENVIRONMENT_UNSPECIFIED'), Type.Literal('GEN_1'), Type.Literal('GEN_2')],
        { description: 'The environment for the runtime.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: "The name of the runtime, e.g., 'go113', 'nodejs12', etc." }),
    ),
    stage: Type.Optional(
      Type.Union(
        [
          Type.Literal('RUNTIME_STAGE_UNSPECIFIED'),
          Type.Literal('DEVELOPMENT'),
          Type.Literal('ALPHA'),
          Type.Literal('BETA'),
          Type.Literal('GA'),
          Type.Literal('DEPRECATED'),
          Type.Literal('DECOMMISSIONED'),
        ],
        { description: 'The stage of life this runtime is in, e.g., BETA, GA, etc.' },
      ),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), { description: 'Warning messages, e.g., a deprecation warning.' }),
    ),
  },
  {
    ref: 'Runtime',
    description:
      'Describes a runtime and any special information (e.g., deprecation status) related to it.',
  },
)

export type Runtime = Static<typeof RuntimeSchema>

export const ListRuntimesResponseSchema = Type.Object(
  {
    runtimes: Type.Optional(
      Type.Array(RuntimeSchema, { description: 'The runtimes that match the request.' }),
    ),
  },
  { ref: 'ListRuntimesResponse', description: 'Response for the `ListRuntimes` method.' },
)

export type ListRuntimesResponse = Static<typeof ListRuntimesResponseSchema>

export const OperationMetadataV1Schema = Type.Object(
  {
    buildId: Type.Optional(
      Type.String({
        description:
          'The Cloud Build ID of the function created or updated by an API call. This field is only populated for Create and Update operations.',
      }),
    ),
    buildName: Type.Optional(
      Type.String({
        description:
          'The Cloud Build Name of the function deployment. This field is only populated for Create and Update operations. `projects//locations//builds/`.',
      }),
    ),
    request: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The original request that started the operation.' },
      ),
    ),
    sourceToken: Type.Optional(
      Type.String({
        description:
          'An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Target of the operation - for example `projects/project-1/locations/region-1/functions/function-1`',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_UNSPECIFIED'),
          Type.Literal('CREATE_FUNCTION'),
          Type.Literal('UPDATE_FUNCTION'),
          Type.Literal('DELETE_FUNCTION'),
        ],
        { description: 'Type of operation.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update timestamp of the operation.' }),
    ),
    versionId: Type.Optional(
      Type.String({
        description:
          'Version id of the function created or updated by an API call. This field is only populated for Create and Update operations.',
      }),
    ),
  },
  { ref: 'OperationMetadataV1', description: 'Metadata describing an Operation' },
)

export type OperationMetadataV1 = Static<typeof OperationMetadataV1Schema>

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
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const RedirectFunctionUpgradeTrafficRequestSchema = Type.Object(
  {},
  {
    ref: 'RedirectFunctionUpgradeTrafficRequest',
    description: 'Request for the `RedirectFunctionUpgradeTraffic` method.',
  },
)

export type RedirectFunctionUpgradeTrafficRequest = Static<
  typeof RedirectFunctionUpgradeTrafficRequestSchema
>

export const RollbackFunctionUpgradeTrafficRequestSchema = Type.Object(
  {},
  {
    ref: 'RollbackFunctionUpgradeTrafficRequest',
    description: 'Request for the `RollbackFunctionUpgradeTraffic` method.',
  },
)

export type RollbackFunctionUpgradeTrafficRequest = Static<
  typeof RollbackFunctionUpgradeTrafficRequestSchema
>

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

export const SetupFunctionUpgradeConfigRequestSchema = Type.Object(
  {},
  {
    ref: 'SetupFunctionUpgradeConfigRequest',
    description: 'Request for the `SetupFunctionUpgradeConfig` method.',
  },
)

export type SetupFunctionUpgradeConfigRequest = Static<
  typeof SetupFunctionUpgradeConfigRequestSchema
>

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
