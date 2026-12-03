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

export const AptArtifactSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.String({
        description: 'Output only. Operating system architecture of the artifact.',
        readOnly: true,
      }),
    ),
    component: Type.Optional(
      Type.String({
        description: 'Output only. Repository component of the artifact.',
        readOnly: true,
      }),
    ),
    controlFile: Type.Optional(
      Type.String({
        description: "Output only. Contents of the artifact's control metadata file.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The Artifact Registry resource name of the artifact.',
        readOnly: true,
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description: 'Output only. The Apt package name of the artifact.',
        readOnly: true,
      }),
    ),
    packageType: Type.Optional(
      Type.Union(
        [Type.Literal('PACKAGE_TYPE_UNSPECIFIED'), Type.Literal('BINARY'), Type.Literal('SOURCE')],
        { description: 'Output only. An artifact is a binary or source package.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'AptArtifact',
    description:
      "A detailed representation of an Apt artifact. Information in the record is derived from the archive's control file. See https://www.debian.org/doc/debian-policy/ch-controlfields.html",
  },
)

export type AptArtifact = Static<typeof AptArtifactSchema>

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

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const HashSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('HASH_TYPE_UNSPECIFIED'), Type.Literal('SHA256'), Type.Literal('MD5')],
        { description: 'The algorithm used to compute the hash value.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The hash value.' })),
  },
  { ref: 'Hash', description: 'A hash of file content.' },
)

export type Hash = Static<typeof HashSchema>

export const GoogleDevtoolsArtifactregistryV1beta2FileSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the File was created.',
        readOnly: true,
      }),
    ),
    hashes: Type.Optional(
      Type.Array(HashSchema, { description: 'The hashes of the file content.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the file, for example: "projects/p1/locations/us-central1/repositories/repo1/files/a%2Fb%2Fc.txt". If the file ID part contains slashes, they are escaped.',
      }),
    ),
    owner: Type.Optional(
      Type.String({
        description: 'The name of the Package or Version that owns this file, if any.',
      }),
    ),
    sizeBytes: Type.Optional(Type.String({ description: 'The size of the File in bytes.' })),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the File was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleDevtoolsArtifactregistryV1beta2File',
    description: 'Files store content that is potentially associated with Packages or Versions.',
  },
)

export type GoogleDevtoolsArtifactregistryV1beta2File = Static<
  typeof GoogleDevtoolsArtifactregistryV1beta2FileSchema
>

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

export const ImportAptArtifactsGcsSourceSchema = Type.Object(
  {
    uris: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Cloud Storage paths URI (e.g., gs://my_bucket//my_object).',
      }),
    ),
    useWildcards: Type.Optional(
      Type.Boolean({
        description: 'Supports URI wildcards for matching multiple objects from a single URI.',
      }),
    ),
  },
  {
    ref: 'ImportAptArtifactsGcsSource',
    description: 'Google Cloud Storage location where the artifacts currently reside.',
  },
)

export type ImportAptArtifactsGcsSource = Static<typeof ImportAptArtifactsGcsSourceSchema>

export const ImportAptArtifactsErrorInfoSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    gcsSource: Type.Optional(ImportAptArtifactsGcsSourceSchema),
  },
  {
    ref: 'ImportAptArtifactsErrorInfo',
    description: 'Error information explaining why a package was not imported.',
  },
)

export type ImportAptArtifactsErrorInfo = Static<typeof ImportAptArtifactsErrorInfoSchema>

export const ImportAptArtifactsMetadataSchema = Type.Object(
  {},
  {
    ref: 'ImportAptArtifactsMetadata',
    description: 'The operation metadata for importing artifacts.',
  },
)

export type ImportAptArtifactsMetadata = Static<typeof ImportAptArtifactsMetadataSchema>

export const ImportAptArtifactsRequestSchema = Type.Object(
  { gcsSource: Type.Optional(ImportAptArtifactsGcsSourceSchema) },
  { ref: 'ImportAptArtifactsRequest', description: 'The request to import new apt artifacts.' },
)

export type ImportAptArtifactsRequest = Static<typeof ImportAptArtifactsRequestSchema>

export const ImportAptArtifactsResponseSchema = Type.Object(
  {
    aptArtifacts: Type.Optional(
      Type.Array(AptArtifactSchema, { description: 'The Apt artifacts imported.' }),
    ),
    errors: Type.Optional(
      Type.Array(ImportAptArtifactsErrorInfoSchema, {
        description: 'Detailed error info for packages that were not imported.',
      }),
    ),
  },
  {
    ref: 'ImportAptArtifactsResponse',
    description: 'The response message from importing APT artifacts.',
  },
)

export type ImportAptArtifactsResponse = Static<typeof ImportAptArtifactsResponseSchema>

export const ImportYumArtifactsGcsSourceSchema = Type.Object(
  {
    uris: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Cloud Storage paths URI (e.g., gs://my_bucket//my_object).',
      }),
    ),
    useWildcards: Type.Optional(
      Type.Boolean({
        description: 'Supports URI wildcards for matching multiple objects from a single URI.',
      }),
    ),
  },
  {
    ref: 'ImportYumArtifactsGcsSource',
    description: 'Google Cloud Storage location where the artifacts currently reside.',
  },
)

export type ImportYumArtifactsGcsSource = Static<typeof ImportYumArtifactsGcsSourceSchema>

export const ImportYumArtifactsErrorInfoSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    gcsSource: Type.Optional(ImportYumArtifactsGcsSourceSchema),
  },
  {
    ref: 'ImportYumArtifactsErrorInfo',
    description: 'Error information explaining why a package was not imported.',
  },
)

export type ImportYumArtifactsErrorInfo = Static<typeof ImportYumArtifactsErrorInfoSchema>

export const ImportYumArtifactsMetadataSchema = Type.Object(
  {},
  {
    ref: 'ImportYumArtifactsMetadata',
    description: 'The operation metadata for importing artifacts.',
  },
)

export type ImportYumArtifactsMetadata = Static<typeof ImportYumArtifactsMetadataSchema>

export const ImportYumArtifactsRequestSchema = Type.Object(
  { gcsSource: Type.Optional(ImportYumArtifactsGcsSourceSchema) },
  { ref: 'ImportYumArtifactsRequest', description: 'The request to import new yum artifacts.' },
)

export type ImportYumArtifactsRequest = Static<typeof ImportYumArtifactsRequestSchema>

export const YumArtifactSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.String({
        description: 'Output only. Operating system architecture of the artifact.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The Artifact Registry resource name of the artifact.',
        readOnly: true,
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description: 'Output only. The yum package name of the artifact.',
        readOnly: true,
      }),
    ),
    packageType: Type.Optional(
      Type.Union(
        [Type.Literal('PACKAGE_TYPE_UNSPECIFIED'), Type.Literal('BINARY'), Type.Literal('SOURCE')],
        { description: 'Output only. An artifact is a binary or source package.', readOnly: true },
      ),
    ),
  },
  { ref: 'YumArtifact', description: 'A detailed representation of a Yum artifact.' },
)

export type YumArtifact = Static<typeof YumArtifactSchema>

export const ImportYumArtifactsResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(ImportYumArtifactsErrorInfoSchema, {
        description: 'Detailed error info for packages that were not imported.',
      }),
    ),
    yumArtifacts: Type.Optional(
      Type.Array(YumArtifactSchema, { description: 'The yum artifacts imported.' }),
    ),
  },
  {
    ref: 'ImportYumArtifactsResponse',
    description: 'The response message from importing YUM artifacts.',
  },
)

export type ImportYumArtifactsResponse = Static<typeof ImportYumArtifactsResponseSchema>

export const ListFilesResponseSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(GoogleDevtoolsArtifactregistryV1beta2FileSchema, {
        description: 'The files returned.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to retrieve the next page of files, or empty if there are no more files to return.',
      }),
    ),
  },
  { ref: 'ListFilesResponse', description: 'The response from listing files.' },
)

export type ListFilesResponse = Static<typeof ListFilesResponseSchema>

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

export const PackageSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the package was created.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the package.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the package, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1". If the package ID part contains slashes, the slashes are escaped.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'The time when the package was last updated. This includes publishing a new version of the package.',
      }),
    ),
  },
  { ref: 'Package', description: 'Packages are named collections of versions.' },
)

export type Package = Static<typeof PackageSchema>

export const ListPackagesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to retrieve the next page of packages, or empty if there are no more packages to return.',
      }),
    ),
    packages: Type.Optional(Type.Array(PackageSchema, { description: 'The packages returned.' })),
  },
  { ref: 'ListPackagesResponse', description: 'The response from listing packages.' },
)

export type ListPackagesResponse = Static<typeof ListPackagesResponseSchema>

export const MavenRepositoryConfigSchema = Type.Object(
  {
    allowSnapshotOverwrites: Type.Optional(
      Type.Boolean({
        description:
          'The repository with this flag will allow publishing the same snapshot versions.',
      }),
    ),
    versionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSION_POLICY_UNSPECIFIED'),
          Type.Literal('RELEASE'),
          Type.Literal('SNAPSHOT'),
        ],
        { description: 'Version policy defines the versions that the registry will accept.' },
      ),
    ),
  },
  {
    ref: 'MavenRepositoryConfig',
    description:
      'MavenRepositoryConfig is maven related repository details. Provides additional configuration details for repositories of the maven format type.',
  },
)

export type MavenRepositoryConfig = Static<typeof MavenRepositoryConfigSchema>

export const RepositorySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the repository was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The user-provided description of the repository.' }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMAT_UNSPECIFIED'),
          Type.Literal('DOCKER'),
          Type.Literal('MAVEN'),
          Type.Literal('NPM'),
          Type.Literal('APT'),
          Type.Literal('YUM'),
          Type.Literal('PYTHON'),
        ],
        { description: 'The format of packages that are stored in the repository.' },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          "The Cloud KMS resource name of the customer managed encryption key that's used to encrypt the contents of the Repository. Has the form: `projects/my-project/locations/my-region/keyRings/my-kr/cryptoKeys/my-key`. This value may not be changed after the Repository has been created.",
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels with user-defined metadata. This field may contain up to 64 entries. Label keys and values may be no longer than 63 characters. Label keys must begin with a lowercase letter and may only contain lowercase letters, numeric characters, underscores, and dashes.',
      }),
    ),
    mavenConfig: Type.Optional(MavenRepositoryConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the repository, for example: "projects/p1/locations/us-central1/repositories/repo1".',
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({
        description: 'Output only. If set, the repository satisfies physical zone separation.',
        readOnly: true,
      }),
    ),
    sizeBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The size, in bytes, of all artifact storage in this repository. Repositories that are generally available or in public preview use this to calculate storage costs.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the repository was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Repository', description: 'A Repository for storing artifacts with a specific format.' },
)

export type Repository = Static<typeof RepositorySchema>

export const ListRepositoriesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to retrieve the next page of repositories, or empty if there are no more repositories to return.',
      }),
    ),
    repositories: Type.Optional(
      Type.Array(RepositorySchema, { description: 'The repositories returned.' }),
    ),
  },
  { ref: 'ListRepositoriesResponse', description: 'The response from listing repositories.' },
)

export type ListRepositoriesResponse = Static<typeof ListRepositoriesResponseSchema>

export const TagSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the tag, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/tags/tag1". If the package part contains slashes, the slashes are escaped. The tag part can only have characters in [a-zA-Z0-9\\-._~:@], anything else must be URL encoded.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The name of the version the tag refers to, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/sha256:5243811" If the package or version ID parts contain slashes, the slashes are escaped.',
      }),
    ),
  },
  {
    ref: 'Tag',
    description:
      'Tags point to a version and represent an alternative name that can be used to access the version.',
  },
)

export type Tag = Static<typeof TagSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to retrieve the next page of tags, or empty if there are no more tags to return.',
      }),
    ),
    tags: Type.Optional(Type.Array(TagSchema, { description: 'The tags returned.' })),
  },
  { ref: 'ListTagsResponse', description: 'The response from listing tags.' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const VersionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the version was created.' }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Optional. Description of the version, as specified in its metadata.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Output only. Repository-specific Metadata stored against this version. The fields returned are defined by the underlying repository-specific resource. Currently, the resources could be: DockerImage MavenArtifact',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the version, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/art1". If the package or version ID parts contain slashes, the slashes are escaped.',
      }),
    ),
    relatedTags: Type.Optional(
      Type.Array(TagSchema, {
        description:
          'Output only. A list of related tags. Will contain up to 100 tags that reference this version.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The time when the version was last updated.' }),
    ),
  },
  {
    ref: 'Version',
    description:
      'The body of a version resource. A version resource represents a collection of components, such as files and other data. This may correspond to a version in many package management schemes.',
  },
)

export type Version = Static<typeof VersionSchema>

export const ListVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to retrieve the next page of versions, or empty if there are no more versions to return.',
      }),
    ),
    versions: Type.Optional(Type.Array(VersionSchema, { description: 'The versions returned.' })),
  },
  { ref: 'ListVersionsResponse', description: 'The response from listing versions.' },
)

export type ListVersionsResponse = Static<typeof ListVersionsResponseSchema>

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

export const OperationMetadataSchema = Type.Object(
  {},
  {
    ref: 'OperationMetadata',
    description: 'Metadata type for longrunning-operations, currently empty.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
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

export const ProjectSettingsSchema = Type.Object(
  {
    legacyRedirectionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('REDIRECTION_STATE_UNSPECIFIED'),
          Type.Literal('REDIRECTION_FROM_GCR_IO_DISABLED'),
          Type.Literal('REDIRECTION_FROM_GCR_IO_ENABLED'),
          Type.Literal('REDIRECTION_FROM_GCR_IO_FINALIZED'),
        ],
        { description: 'The redirection state of the legacy repositories in this project.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the project's settings. Always of the form: projects/{project-id}/projectSettings In update request: never set In response: always set",
      }),
    ),
  },
  {
    ref: 'ProjectSettings',
    description: 'The Artifact Registry settings that apply to a Project.',
  },
)

export type ProjectSettings = Static<typeof ProjectSettingsSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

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

export const UploadAptArtifactMediaResponseSchema = Type.Object(
  { operation: Type.Optional(OperationSchema) },
  { ref: 'UploadAptArtifactMediaResponse', description: 'The response to upload an artifact.' },
)

export type UploadAptArtifactMediaResponse = Static<typeof UploadAptArtifactMediaResponseSchema>

export const UploadAptArtifactMetadataSchema = Type.Object(
  {},
  {
    ref: 'UploadAptArtifactMetadata',
    description: 'The operation metadata for uploading artifacts.',
  },
)

export type UploadAptArtifactMetadata = Static<typeof UploadAptArtifactMetadataSchema>

export const UploadAptArtifactRequestSchema = Type.Object(
  {},
  { ref: 'UploadAptArtifactRequest', description: 'The request to upload an artifact.' },
)

export type UploadAptArtifactRequest = Static<typeof UploadAptArtifactRequestSchema>

export const UploadAptArtifactResponseSchema = Type.Object(
  {
    aptArtifacts: Type.Optional(
      Type.Array(AptArtifactSchema, { description: 'The Apt artifacts updated.' }),
    ),
  },
  {
    ref: 'UploadAptArtifactResponse',
    description:
      'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  },
)

export type UploadAptArtifactResponse = Static<typeof UploadAptArtifactResponseSchema>

export const UploadYumArtifactMediaResponseSchema = Type.Object(
  { operation: Type.Optional(OperationSchema) },
  { ref: 'UploadYumArtifactMediaResponse', description: 'The response to upload an artifact.' },
)

export type UploadYumArtifactMediaResponse = Static<typeof UploadYumArtifactMediaResponseSchema>

export const UploadYumArtifactMetadataSchema = Type.Object(
  {},
  {
    ref: 'UploadYumArtifactMetadata',
    description: 'The operation metadata for uploading artifacts.',
  },
)

export type UploadYumArtifactMetadata = Static<typeof UploadYumArtifactMetadataSchema>

export const UploadYumArtifactRequestSchema = Type.Object(
  {},
  { ref: 'UploadYumArtifactRequest', description: 'The request to upload an artifact.' },
)

export type UploadYumArtifactRequest = Static<typeof UploadYumArtifactRequestSchema>

export const UploadYumArtifactResponseSchema = Type.Object(
  {
    yumArtifacts: Type.Optional(
      Type.Array(YumArtifactSchema, { description: 'The Apt artifacts updated.' }),
    ),
  },
  {
    ref: 'UploadYumArtifactResponse',
    description:
      'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  },
)

export type UploadYumArtifactResponse = Static<typeof UploadYumArtifactResponseSchema>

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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
