import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AptArtifactSchema = v.pipe(
  v.partial(
    v.object({
      architecture: v.pipe(
        v.string(),
        v.description('Output only. Operating system architecture of the artifact.'),
        v.metadata({ readOnly: true }),
      ),
      component: v.pipe(
        v.string(),
        v.description('Output only. Repository component of the artifact.'),
        v.metadata({ readOnly: true }),
      ),
      controlFile: v.pipe(
        v.string(),
        v.description("Output only. Contents of the artifact's control metadata file."),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The Artifact Registry resource name of the artifact.'),
        v.metadata({ readOnly: true }),
      ),
      packageName: v.pipe(
        v.string(),
        v.description('Output only. The Apt package name of the artifact.'),
        v.metadata({ readOnly: true }),
      ),
      packageType: v.pipe(
        v.picklist(['PACKAGE_TYPE_UNSPECIFIED', 'BINARY', 'SOURCE']),
        v.description('Output only. An artifact is a binary or source package.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "A detailed representation of an Apt artifact. Information in the record is derived from the archive's control file. See https://www.debian.org/doc/debian-policy/ch-controlfields.html",
  ),
)

export type AptArtifact = v.InferOutput<typeof AptArtifactSchema>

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

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const HashSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['HASH_TYPE_UNSPECIFIED', 'SHA256', 'MD5']),
        v.description('The algorithm used to compute the hash value.'),
      ),
      value: v.pipe(v.string(), v.description('The hash value.')),
    }),
  ),
  v.description('A hash of file content.'),
)

export type Hash = v.InferOutput<typeof HashSchema>

export const GoogleDevtoolsArtifactregistryV1beta2FileSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the File was created.'),
        v.metadata({ readOnly: true }),
      ),
      hashes: v.pipe(v.array(HashSchema), v.description('The hashes of the file content.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the file, for example: "projects/p1/locations/us-central1/repositories/repo1/files/a%2Fb%2Fc.txt". If the file ID part contains slashes, they are escaped.',
        ),
      ),
      owner: v.pipe(
        v.string(),
        v.description('The name of the Package or Version that owns this file, if any.'),
      ),
      sizeBytes: v.pipe(v.string(), v.description('The size of the File in bytes.')),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the File was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Files store content that is potentially associated with Packages or Versions.'),
)

export type GoogleDevtoolsArtifactregistryV1beta2File = v.InferOutput<
  typeof GoogleDevtoolsArtifactregistryV1beta2FileSchema
>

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

export const ImportAptArtifactsGcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      uris: v.pipe(
        v.array(v.string()),
        v.description('Cloud Storage paths URI (e.g., gs://my_bucket//my_object).'),
      ),
      useWildcards: v.pipe(
        v.boolean(),
        v.description('Supports URI wildcards for matching multiple objects from a single URI.'),
      ),
    }),
  ),
  v.description('Google Cloud Storage location where the artifacts currently reside.'),
)

export type ImportAptArtifactsGcsSource = v.InferOutput<typeof ImportAptArtifactsGcsSourceSchema>

export const ImportAptArtifactsErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(StatusSchema, v.description('The detailed error status.')),
      gcsSource: v.pipe(
        ImportAptArtifactsGcsSourceSchema,
        v.description('Google Cloud Storage location requested.'),
      ),
    }),
  ),
  v.description('Error information explaining why a package was not imported.'),
)

export type ImportAptArtifactsErrorInfo = v.InferOutput<typeof ImportAptArtifactsErrorInfoSchema>

export const ImportAptArtifactsMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The operation metadata for importing artifacts.'),
)

export type ImportAptArtifactsMetadata = v.InferOutput<typeof ImportAptArtifactsMetadataSchema>

export const ImportAptArtifactsRequestSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        ImportAptArtifactsGcsSourceSchema,
        v.description('Google Cloud Storage location where input content is located.'),
      ),
    }),
  ),
  v.description('The request to import new apt artifacts.'),
)

export type ImportAptArtifactsRequest = v.InferOutput<typeof ImportAptArtifactsRequestSchema>

export const ImportAptArtifactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      aptArtifacts: v.pipe(
        v.array(AptArtifactSchema),
        v.description('The Apt artifacts imported.'),
      ),
      errors: v.pipe(
        v.array(ImportAptArtifactsErrorInfoSchema),
        v.description('Detailed error info for packages that were not imported.'),
      ),
    }),
  ),
  v.description('The response message from importing APT artifacts.'),
)

export type ImportAptArtifactsResponse = v.InferOutput<typeof ImportAptArtifactsResponseSchema>

export const ImportYumArtifactsGcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      uris: v.pipe(
        v.array(v.string()),
        v.description('Cloud Storage paths URI (e.g., gs://my_bucket//my_object).'),
      ),
      useWildcards: v.pipe(
        v.boolean(),
        v.description('Supports URI wildcards for matching multiple objects from a single URI.'),
      ),
    }),
  ),
  v.description('Google Cloud Storage location where the artifacts currently reside.'),
)

export type ImportYumArtifactsGcsSource = v.InferOutput<typeof ImportYumArtifactsGcsSourceSchema>

export const ImportYumArtifactsErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(StatusSchema, v.description('The detailed error status.')),
      gcsSource: v.pipe(
        ImportYumArtifactsGcsSourceSchema,
        v.description('Google Cloud Storage location requested.'),
      ),
    }),
  ),
  v.description('Error information explaining why a package was not imported.'),
)

export type ImportYumArtifactsErrorInfo = v.InferOutput<typeof ImportYumArtifactsErrorInfoSchema>

export const ImportYumArtifactsMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The operation metadata for importing artifacts.'),
)

export type ImportYumArtifactsMetadata = v.InferOutput<typeof ImportYumArtifactsMetadataSchema>

export const ImportYumArtifactsRequestSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        ImportYumArtifactsGcsSourceSchema,
        v.description('Google Cloud Storage location where input content is located.'),
      ),
    }),
  ),
  v.description('The request to import new yum artifacts.'),
)

export type ImportYumArtifactsRequest = v.InferOutput<typeof ImportYumArtifactsRequestSchema>

export const YumArtifactSchema = v.pipe(
  v.partial(
    v.object({
      architecture: v.pipe(
        v.string(),
        v.description('Output only. Operating system architecture of the artifact.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The Artifact Registry resource name of the artifact.'),
        v.metadata({ readOnly: true }),
      ),
      packageName: v.pipe(
        v.string(),
        v.description('Output only. The yum package name of the artifact.'),
        v.metadata({ readOnly: true }),
      ),
      packageType: v.pipe(
        v.picklist(['PACKAGE_TYPE_UNSPECIFIED', 'BINARY', 'SOURCE']),
        v.description('Output only. An artifact is a binary or source package.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A detailed representation of a Yum artifact.'),
)

export type YumArtifact = v.InferOutput<typeof YumArtifactSchema>

export const ImportYumArtifactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(ImportYumArtifactsErrorInfoSchema),
        v.description('Detailed error info for packages that were not imported.'),
      ),
      yumArtifacts: v.pipe(
        v.array(YumArtifactSchema),
        v.description('The yum artifacts imported.'),
      ),
    }),
  ),
  v.description('The response message from importing YUM artifacts.'),
)

export type ImportYumArtifactsResponse = v.InferOutput<typeof ImportYumArtifactsResponseSchema>

export const ListFilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(
        v.array(GoogleDevtoolsArtifactregistryV1beta2FileSchema),
        v.description('The files returned.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to retrieve the next page of files, or empty if there are no more files to return.',
        ),
      ),
    }),
  ),
  v.description('The response from listing files.'),
)

export type ListFilesResponse = v.InferOutput<typeof ListFilesResponseSchema>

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

export const PackageSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('The time when the package was created.')),
      displayName: v.pipe(v.string(), v.description('The display name of the package.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the package, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1". If the package ID part contains slashes, the slashes are escaped.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'The time when the package was last updated. This includes publishing a new version of the package.',
        ),
      ),
    }),
  ),
  v.description('Packages are named collections of versions.'),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const ListPackagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to retrieve the next page of packages, or empty if there are no more packages to return.',
        ),
      ),
      packages: v.pipe(v.array(PackageSchema), v.description('The packages returned.')),
    }),
  ),
  v.description('The response from listing packages.'),
)

export type ListPackagesResponse = v.InferOutput<typeof ListPackagesResponseSchema>

export const MavenRepositoryConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowSnapshotOverwrites: v.pipe(
        v.boolean(),
        v.description(
          'The repository with this flag will allow publishing the same snapshot versions.',
        ),
      ),
      versionPolicy: v.pipe(
        v.picklist(['VERSION_POLICY_UNSPECIFIED', 'RELEASE', 'SNAPSHOT']),
        v.description('Version policy defines the versions that the registry will accept.'),
      ),
    }),
  ),
  v.description(
    'MavenRepositoryConfig is maven related repository details. Provides additional configuration details for repositories of the maven format type.',
  ),
)

export type MavenRepositoryConfig = v.InferOutput<typeof MavenRepositoryConfigSchema>

export const RepositorySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the repository was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The user-provided description of the repository.'),
      ),
      format: v.pipe(
        v.picklist(['FORMAT_UNSPECIFIED', 'DOCKER', 'MAVEN', 'NPM', 'APT', 'YUM', 'PYTHON']),
        v.description('The format of packages that are stored in the repository.'),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          "The Cloud KMS resource name of the customer managed encryption key that's used to encrypt the contents of the Repository. Has the form: `projects/my-project/locations/my-region/keyRings/my-kr/cryptoKeys/my-key`. This value may not be changed after the Repository has been created.",
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels with user-defined metadata. This field may contain up to 64 entries. Label keys and values may be no longer than 63 characters. Label keys must begin with a lowercase letter and may only contain lowercase letters, numeric characters, underscores, and dashes.',
        ),
      ),
      mavenConfig: v.pipe(
        MavenRepositoryConfigSchema,
        v.description(
          'Maven repository config contains repository level configuration for the repositories of maven type.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the repository, for example: "projects/p1/locations/us-central1/repositories/repo1".',
        ),
      ),
      satisfiesPzs: v.pipe(
        v.boolean(),
        v.description('Output only. If set, the repository satisfies physical zone separation.'),
        v.metadata({ readOnly: true }),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description(
          'Output only. The size, in bytes, of all artifact storage in this repository. Repositories that are generally available or in public preview use this to calculate storage costs.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the repository was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A Repository for storing artifacts with a specific format.'),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const ListRepositoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to retrieve the next page of repositories, or empty if there are no more repositories to return.',
        ),
      ),
      repositories: v.pipe(v.array(RepositorySchema), v.description('The repositories returned.')),
    }),
  ),
  v.description('The response from listing repositories.'),
)

export type ListRepositoriesResponse = v.InferOutput<typeof ListRepositoriesResponseSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the tag, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/tags/tag1". If the package part contains slashes, the slashes are escaped. The tag part can only have characters in [a-zA-Z0-9\\-._~:@], anything else must be URL encoded.',
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'The name of the version the tag refers to, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/sha256:5243811" If the package or version ID parts contain slashes, the slashes are escaped.',
        ),
      ),
    }),
  ),
  v.description(
    'Tags point to a version and represent an alternative name that can be used to access the version.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ListTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to retrieve the next page of tags, or empty if there are no more tags to return.',
        ),
      ),
      tags: v.pipe(v.array(TagSchema), v.description('The tags returned.')),
    }),
  ),
  v.description('The response from listing tags.'),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('The time when the version was created.')),
      description: v.pipe(
        v.string(),
        v.description('Optional. Description of the version, as specified in its metadata.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Output only. Repository-specific Metadata stored against this version. The fields returned are defined by the underlying repository-specific resource. Currently, the resources could be: DockerImage MavenArtifact',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the version, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/art1". If the package or version ID parts contain slashes, the slashes are escaped.',
        ),
      ),
      relatedTags: v.pipe(
        v.array(TagSchema),
        v.description(
          'Output only. A list of related tags. Will contain up to 100 tags that reference this version.',
        ),
      ),
      updateTime: v.pipe(v.string(), v.description('The time when the version was last updated.')),
    }),
  ),
  v.description(
    'The body of a version resource. A version resource represents a collection of components, such as files and other data. This may correspond to a version in many package management schemes.',
  ),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ListVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to retrieve the next page of versions, or empty if there are no more versions to return.',
        ),
      ),
      versions: v.pipe(v.array(VersionSchema), v.description('The versions returned.')),
    }),
  ),
  v.description('The response from listing versions.'),
)

export type ListVersionsResponse = v.InferOutput<typeof ListVersionsResponseSchema>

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

export const OperationMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata type for longrunning-operations, currently empty.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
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

export const ProjectSettingsSchema = v.pipe(
  v.partial(
    v.object({
      legacyRedirectionState: v.pipe(
        v.picklist([
          'REDIRECTION_STATE_UNSPECIFIED',
          'REDIRECTION_FROM_GCR_IO_DISABLED',
          'REDIRECTION_FROM_GCR_IO_ENABLED',
          'REDIRECTION_FROM_GCR_IO_FINALIZED',
        ]),
        v.description('The redirection state of the legacy repositories in this project.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the project's settings. Always of the form: projects/{project-id}/projectSettings In update request: never set In response: always set",
        ),
      ),
    }),
  ),
  v.description('The Artifact Registry settings that apply to a Project.'),
)

export type ProjectSettings = v.InferOutput<typeof ProjectSettingsSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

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

export const UploadAptArtifactMediaResponseSchema = v.pipe(
  v.partial(
    v.object({
      operation: v.pipe(OperationSchema, v.description('Operation to be returned to the user.')),
    }),
  ),
  v.description('The response to upload an artifact.'),
)

export type UploadAptArtifactMediaResponse = v.InferOutput<
  typeof UploadAptArtifactMediaResponseSchema
>

export const UploadAptArtifactMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The operation metadata for uploading artifacts.'),
)

export type UploadAptArtifactMetadata = v.InferOutput<typeof UploadAptArtifactMetadataSchema>

export const UploadAptArtifactRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request to upload an artifact.'),
)

export type UploadAptArtifactRequest = v.InferOutput<typeof UploadAptArtifactRequestSchema>

export const UploadAptArtifactResponseSchema = v.pipe(
  v.partial(
    v.object({
      aptArtifacts: v.pipe(v.array(AptArtifactSchema), v.description('The Apt artifacts updated.')),
    }),
  ),
  v.description(
    'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  ),
)

export type UploadAptArtifactResponse = v.InferOutput<typeof UploadAptArtifactResponseSchema>

export const UploadYumArtifactMediaResponseSchema = v.pipe(
  v.partial(
    v.object({
      operation: v.pipe(OperationSchema, v.description('Operation to be returned to the user.')),
    }),
  ),
  v.description('The response to upload an artifact.'),
)

export type UploadYumArtifactMediaResponse = v.InferOutput<
  typeof UploadYumArtifactMediaResponseSchema
>

export const UploadYumArtifactMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The operation metadata for uploading artifacts.'),
)

export type UploadYumArtifactMetadata = v.InferOutput<typeof UploadYumArtifactMetadataSchema>

export const UploadYumArtifactRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request to upload an artifact.'),
)

export type UploadYumArtifactRequest = v.InferOutput<typeof UploadYumArtifactRequestSchema>

export const UploadYumArtifactResponseSchema = v.pipe(
  v.partial(
    v.object({
      yumArtifacts: v.pipe(v.array(YumArtifactSchema), v.description('The Apt artifacts updated.')),
    }),
  ),
  v.description(
    'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  ),
)

export type UploadYumArtifactResponse = v.InferOutput<typeof UploadYumArtifactResponseSchema>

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

export const getV1beta2NameHandler = defineHandler({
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
      view: v.picklist(['VERSION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: VersionSchema,
})

export const deleteV1beta2NameHandler = defineHandler({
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
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OperationSchema,
})

export const patchV1beta2NameHandler = defineHandler({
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
  json: TagSchema,
  response: TagSchema,
})

export const getV1beta2NameLocationsHandler = defineHandler({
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

export const postV1beta2ParentAptArtifactsCreateHandler = defineHandler({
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
  response: UploadAptArtifactMediaResponseSchema,
})

export const postV1beta2ParentAptArtifactsImportHandler = defineHandler({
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
  json: ImportAptArtifactsRequestSchema,
  response: OperationSchema,
})

export const getV1beta2ParentFilesHandler = defineHandler({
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
  response: ListFilesResponseSchema,
})

export const getV1beta2ParentPackagesHandler = defineHandler({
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
  response: ListPackagesResponseSchema,
})

export const getV1beta2ParentRepositoriesHandler = defineHandler({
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
  response: ListRepositoriesResponseSchema,
})

export const postV1beta2ParentRepositoriesHandler = defineHandler({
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
      repositoryId: v.string(),
    }),
  ),
  json: RepositorySchema,
  response: OperationSchema,
})

export const getV1beta2ParentTagsHandler = defineHandler({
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
  response: ListTagsResponseSchema,
})

export const postV1beta2ParentTagsHandler = defineHandler({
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
      tagId: v.string(),
    }),
  ),
  json: TagSchema,
  response: TagSchema,
})

export const getV1beta2ParentVersionsHandler = defineHandler({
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
      view: v.picklist(['VERSION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ListVersionsResponseSchema,
})

export const postV1beta2ParentYumArtifactsCreateHandler = defineHandler({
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
  response: UploadYumArtifactMediaResponseSchema,
})

export const postV1beta2ParentYumArtifactsImportHandler = defineHandler({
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
  json: ImportYumArtifactsRequestSchema,
  response: OperationSchema,
})

export const getV1beta2ResourceGetIamPolicyHandler = defineHandler({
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

export const postV1beta2ResourceSetIamPolicyHandler = defineHandler({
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

export const postV1beta2ResourceTestIamPermissionsHandler = defineHandler({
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
