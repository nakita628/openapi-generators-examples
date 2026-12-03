import { t } from 'elysia'

export const AptArtifactSchema = t.Object(
  {
    architecture: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Operating system architecture of the artifact.',
        readOnly: true,
      }),
    ),
    component: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Repository component of the artifact.',
        readOnly: true,
      }),
    ),
    controlFile: t.ReadonlyOptional(
      t.String({
        format: 'byte',
        description: "Output only. Contents of the artifact's control metadata file.",
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The Artifact Registry resource name of the artifact.',
        readOnly: true,
      }),
    ),
    packageName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The Apt package name of the artifact.',
        readOnly: true,
      }),
    ),
    packageType: t.ReadonlyOptional(
      t.UnionEnum(['PACKAGE_TYPE_UNSPECIFIED', 'BINARY', 'SOURCE'], {
        description: 'Output only. An artifact is a binary or source package.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A detailed representation of an Apt artifact. Information in the record is derived from the archive's control file. See https://www.debian.org/doc/debian-policy/ch-controlfields.html",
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

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const HashSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['HASH_TYPE_UNSPECIFIED', 'SHA256', 'MD5'], {
        description: 'The algorithm used to compute the hash value.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.String({ format: 'byte', description: 'The hash value.' })),
  },
  { description: 'A hash of file content.' },
)

export const GoogleDevtoolsArtifactregistryV1beta2FileSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the File was created.', readOnly: true }),
    ),
    hashes: t.Optional(t.Array(HashSchema, { description: 'The hashes of the file content.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the file, for example: "projects/p1/locations/us-central1/repositories/repo1/files/a%2Fb%2Fc.txt". If the file ID part contains slashes, they are escaped.',
      }),
    ),
    owner: t.Optional(
      t.String({ description: 'The name of the Package or Version that owns this file, if any.' }),
    ),
    sizeBytes: t.Optional(t.String({ description: 'The size of the File in bytes.' })),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the File was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Files store content that is potentially associated with Packages or Versions.' },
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

export const ImportAptArtifactsGcsSourceSchema = t.Object(
  {
    uris: t.Optional(
      t.Array(t.String(), {
        description: 'Cloud Storage paths URI (e.g., gs://my_bucket//my_object).',
      }),
    ),
    useWildcards: t.Optional(
      t.Boolean({
        description: 'Supports URI wildcards for matching multiple objects from a single URI.',
      }),
    ),
  },
  { description: 'Google Cloud Storage location where the artifacts currently reside.' },
)

export const ImportAptArtifactsErrorInfoSchema = t.Object(
  { error: t.Optional(StatusSchema), gcsSource: t.Optional(ImportAptArtifactsGcsSourceSchema) },
  { description: 'Error information explaining why a package was not imported.' },
)

export const ImportAptArtifactsMetadataSchema = t.Object(
  {},
  { description: 'The operation metadata for importing artifacts.' },
)

export const ImportAptArtifactsRequestSchema = t.Object(
  { gcsSource: t.Optional(ImportAptArtifactsGcsSourceSchema) },
  { description: 'The request to import new apt artifacts.' },
)

export const ImportAptArtifactsResponseSchema = t.Object(
  {
    aptArtifacts: t.Optional(
      t.Array(AptArtifactSchema, { description: 'The Apt artifacts imported.' }),
    ),
    errors: t.Optional(
      t.Array(ImportAptArtifactsErrorInfoSchema, {
        description: 'Detailed error info for packages that were not imported.',
      }),
    ),
  },
  { description: 'The response message from importing APT artifacts.' },
)

export const ImportYumArtifactsGcsSourceSchema = t.Object(
  {
    uris: t.Optional(
      t.Array(t.String(), {
        description: 'Cloud Storage paths URI (e.g., gs://my_bucket//my_object).',
      }),
    ),
    useWildcards: t.Optional(
      t.Boolean({
        description: 'Supports URI wildcards for matching multiple objects from a single URI.',
      }),
    ),
  },
  { description: 'Google Cloud Storage location where the artifacts currently reside.' },
)

export const ImportYumArtifactsErrorInfoSchema = t.Object(
  { error: t.Optional(StatusSchema), gcsSource: t.Optional(ImportYumArtifactsGcsSourceSchema) },
  { description: 'Error information explaining why a package was not imported.' },
)

export const ImportYumArtifactsMetadataSchema = t.Object(
  {},
  { description: 'The operation metadata for importing artifacts.' },
)

export const ImportYumArtifactsRequestSchema = t.Object(
  { gcsSource: t.Optional(ImportYumArtifactsGcsSourceSchema) },
  { description: 'The request to import new yum artifacts.' },
)

export const YumArtifactSchema = t.Object(
  {
    architecture: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Operating system architecture of the artifact.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The Artifact Registry resource name of the artifact.',
        readOnly: true,
      }),
    ),
    packageName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The yum package name of the artifact.',
        readOnly: true,
      }),
    ),
    packageType: t.ReadonlyOptional(
      t.UnionEnum(['PACKAGE_TYPE_UNSPECIFIED', 'BINARY', 'SOURCE'], {
        description: 'Output only. An artifact is a binary or source package.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'A detailed representation of a Yum artifact.' },
)

export const ImportYumArtifactsResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(ImportYumArtifactsErrorInfoSchema, {
        description: 'Detailed error info for packages that were not imported.',
      }),
    ),
    yumArtifacts: t.Optional(
      t.Array(YumArtifactSchema, { description: 'The yum artifacts imported.' }),
    ),
  },
  { description: 'The response message from importing YUM artifacts.' },
)

export const ListFilesResponseSchema = t.Object(
  {
    files: t.Optional(
      t.Array(GoogleDevtoolsArtifactregistryV1beta2FileSchema, {
        description: 'The files returned.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to retrieve the next page of files, or empty if there are no more files to return.',
      }),
    ),
  },
  { description: 'The response from listing files.' },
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

export const PackageSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'The time when the package was created.' })),
    displayName: t.Optional(t.String({ description: 'The display name of the package.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the package, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1". If the package ID part contains slashes, the slashes are escaped.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'The time when the package was last updated. This includes publishing a new version of the package.',
      }),
    ),
  },
  { description: 'Packages are named collections of versions.' },
)

export const ListPackagesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to retrieve the next page of packages, or empty if there are no more packages to return.',
      }),
    ),
    packages: t.Optional(t.Array(PackageSchema, { description: 'The packages returned.' })),
  },
  { description: 'The response from listing packages.' },
)

export const MavenRepositoryConfigSchema = t.Object(
  {
    allowSnapshotOverwrites: t.Optional(
      t.Boolean({
        description:
          'The repository with this flag will allow publishing the same snapshot versions.',
      }),
    ),
    versionPolicy: t.Optional(
      t.UnionEnum(['VERSION_POLICY_UNSPECIFIED', 'RELEASE', 'SNAPSHOT'], {
        description: 'Version policy defines the versions that the registry will accept.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'MavenRepositoryConfig is maven related repository details. Provides additional configuration details for repositories of the maven format type.',
  },
)

export const RepositorySchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the repository was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'The user-provided description of the repository.' }),
    ),
    format: t.Optional(
      t.UnionEnum(['FORMAT_UNSPECIFIED', 'DOCKER', 'MAVEN', 'NPM', 'APT', 'YUM', 'PYTHON'], {
        description: 'The format of packages that are stored in the repository.',
        default: undefined,
      }),
    ),
    kmsKeyName: t.Optional(
      t.String({
        description:
          "The Cloud KMS resource name of the customer managed encryption key that's used to encrypt the contents of the Repository. Has the form: `projects/my-project/locations/my-region/keyRings/my-kr/cryptoKeys/my-key`. This value may not be changed after the Repository has been created.",
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels with user-defined metadata. This field may contain up to 64 entries. Label keys and values may be no longer than 63 characters. Label keys must begin with a lowercase letter and may only contain lowercase letters, numeric characters, underscores, and dashes.',
      }),
    ),
    mavenConfig: t.Optional(MavenRepositoryConfigSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the repository, for example: "projects/p1/locations/us-central1/repositories/repo1".',
      }),
    ),
    satisfiesPzs: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. If set, the repository satisfies physical zone separation.',
        readOnly: true,
      }),
    ),
    sizeBytes: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The size, in bytes, of all artifact storage in this repository. Repositories that are generally available or in public preview use this to calculate storage costs.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the repository was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A Repository for storing artifacts with a specific format.' },
)

export const ListRepositoriesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to retrieve the next page of repositories, or empty if there are no more repositories to return.',
      }),
    ),
    repositories: t.Optional(
      t.Array(RepositorySchema, { description: 'The repositories returned.' }),
    ),
  },
  { description: 'The response from listing repositories.' },
)

export const TagSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the tag, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/tags/tag1". If the package part contains slashes, the slashes are escaped. The tag part can only have characters in [a-zA-Z0-9\\-._~:@], anything else must be URL encoded.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The name of the version the tag refers to, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/sha256:5243811" If the package or version ID parts contain slashes, the slashes are escaped.',
      }),
    ),
  },
  {
    description:
      'Tags point to a version and represent an alternative name that can be used to access the version.',
  },
)

export const ListTagsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to retrieve the next page of tags, or empty if there are no more tags to return.',
      }),
    ),
    tags: t.Optional(t.Array(TagSchema, { description: 'The tags returned.' })),
  },
  { description: 'The response from listing tags.' },
)

export const VersionSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'The time when the version was created.' })),
    description: t.Optional(
      t.String({
        description: 'Optional. Description of the version, as specified in its metadata.',
      }),
    ),
    metadata: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Output only. Repository-specific Metadata stored against this version. The fields returned are defined by the underlying repository-specific resource. Currently, the resources could be: DockerImage MavenArtifact',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the version, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/art1". If the package or version ID parts contain slashes, the slashes are escaped.',
      }),
    ),
    relatedTags: t.Optional(
      t.Array(TagSchema, {
        description:
          'Output only. A list of related tags. Will contain up to 100 tags that reference this version.',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The time when the version was last updated.' }),
    ),
  },
  {
    description:
      'The body of a version resource. A version resource represents a collection of components, such as files and other data. This may correspond to a version in many package management schemes.',
  },
)

export const ListVersionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to retrieve the next page of versions, or empty if there are no more versions to return.',
      }),
    ),
    versions: t.Optional(t.Array(VersionSchema, { description: 'The versions returned.' })),
  },
  { description: 'The response from listing versions.' },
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

export const OperationMetadataSchema = t.Object(
  {},
  { description: 'Metadata type for longrunning-operations, currently empty.' },
)

export const PolicySchema = t.Object(
  {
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

export const ProjectSettingsSchema = t.Object(
  {
    legacyRedirectionState: t.Optional(
      t.UnionEnum(
        [
          'REDIRECTION_STATE_UNSPECIFIED',
          'REDIRECTION_FROM_GCR_IO_DISABLED',
          'REDIRECTION_FROM_GCR_IO_ENABLED',
          'REDIRECTION_FROM_GCR_IO_FINALIZED',
        ],
        {
          description: 'The redirection state of the legacy repositories in this project.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of the project's settings. Always of the form: projects/{project-id}/projectSettings In update request: never set In response: always set",
      }),
    ),
  },
  { description: 'The Artifact Registry settings that apply to a Project.' },
)

export const SetIamPolicyRequestSchema = t.Object(
  { policy: t.Optional(PolicySchema) },
  { description: 'Request message for `SetIamPolicy` method.' },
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

export const UploadAptArtifactMediaResponseSchema = t.Object(
  { operation: t.Optional(OperationSchema) },
  { description: 'The response to upload an artifact.' },
)

export const UploadAptArtifactMetadataSchema = t.Object(
  {},
  { description: 'The operation metadata for uploading artifacts.' },
)

export const UploadAptArtifactRequestSchema = t.Object(
  {},
  { description: 'The request to upload an artifact.' },
)

export const UploadAptArtifactResponseSchema = t.Object(
  {
    aptArtifacts: t.Optional(
      t.Array(AptArtifactSchema, { description: 'The Apt artifacts updated.' }),
    ),
  },
  {
    description:
      'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  },
)

export const UploadYumArtifactMediaResponseSchema = t.Object(
  { operation: t.Optional(OperationSchema) },
  { description: 'The response to upload an artifact.' },
)

export const UploadYumArtifactMetadataSchema = t.Object(
  {},
  { description: 'The operation metadata for uploading artifacts.' },
)

export const UploadYumArtifactRequestSchema = t.Object(
  {},
  { description: 'The request to upload an artifact.' },
)

export const UploadYumArtifactResponseSchema = t.Object(
  {
    yumArtifacts: t.Optional(
      t.Array(YumArtifactSchema, { description: 'The Apt artifacts updated.' }),
    ),
  },
  {
    description:
      'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  },
)
