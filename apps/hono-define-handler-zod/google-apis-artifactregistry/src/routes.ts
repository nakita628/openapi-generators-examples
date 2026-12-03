import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AptArtifactSchema = z
  .object({
    architecture: z
      .string()
      .meta({
        description: 'Output only. Operating system architecture of the artifact.',
        readOnly: true,
      })
      .exactOptional(),
    component: z
      .string()
      .meta({ description: 'Output only. Repository component of the artifact.', readOnly: true })
      .exactOptional(),
    controlFile: z
      .string()
      .meta({
        description: "Output only. Contents of the artifact's control metadata file.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The Artifact Registry resource name of the artifact.',
        readOnly: true,
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'Output only. The Apt package name of the artifact.', readOnly: true })
      .exactOptional(),
    packageType: z
      .enum(['PACKAGE_TYPE_UNSPECIFIED', 'BINARY', 'SOURCE'])
      .meta({
        description: 'Output only. An artifact is a binary or source package.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A detailed representation of an Apt artifact. Information in the record is derived from the archive's control file. See https://www.debian.org/doc/debian-policy/ch-controlfields.html",
  })

export type AptArtifact = z.infer<typeof AptArtifactSchema>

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

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const HashSchema = z
  .object({
    type: z
      .enum(['HASH_TYPE_UNSPECIFIED', 'SHA256', 'MD5'])
      .meta({ description: 'The algorithm used to compute the hash value.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The hash value.' }).exactOptional(),
  })
  .meta({ description: 'A hash of file content.' })

export type Hash = z.infer<typeof HashSchema>

export const GoogleDevtoolsArtifactregistryV1beta2FileSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the File was created.', readOnly: true })
      .exactOptional(),
    hashes: z
      .array(HashSchema)
      .meta({ description: 'The hashes of the file content.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the file, for example: "projects/p1/locations/us-central1/repositories/repo1/files/a%2Fb%2Fc.txt". If the file ID part contains slashes, they are escaped.',
      })
      .exactOptional(),
    owner: z
      .string()
      .meta({ description: 'The name of the Package or Version that owns this file, if any.' })
      .exactOptional(),
    sizeBytes: z.string().meta({ description: 'The size of the File in bytes.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the File was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Files store content that is potentially associated with Packages or Versions.',
  })

export type GoogleDevtoolsArtifactregistryV1beta2File = z.infer<
  typeof GoogleDevtoolsArtifactregistryV1beta2FileSchema
>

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

export const ImportAptArtifactsGcsSourceSchema = z
  .object({
    uris: z
      .array(z.string())
      .meta({ description: 'Cloud Storage paths URI (e.g., gs://my_bucket//my_object).' })
      .exactOptional(),
    useWildcards: z
      .boolean()
      .meta({
        description: 'Supports URI wildcards for matching multiple objects from a single URI.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage location where the artifacts currently reside.' })

export type ImportAptArtifactsGcsSource = z.infer<typeof ImportAptArtifactsGcsSourceSchema>

export const ImportAptArtifactsErrorInfoSchema = z
  .object({
    error: StatusSchema.meta({ description: 'The detailed error status.' }).exactOptional(),
    gcsSource: ImportAptArtifactsGcsSourceSchema.meta({
      description: 'Google Cloud Storage location requested.',
    }).exactOptional(),
  })
  .meta({ description: 'Error information explaining why a package was not imported.' })

export type ImportAptArtifactsErrorInfo = z.infer<typeof ImportAptArtifactsErrorInfoSchema>

export const ImportAptArtifactsMetadataSchema = z
  .object({})
  .meta({ description: 'The operation metadata for importing artifacts.' })

export type ImportAptArtifactsMetadata = z.infer<typeof ImportAptArtifactsMetadataSchema>

export const ImportAptArtifactsRequestSchema = z
  .object({
    gcsSource: ImportAptArtifactsGcsSourceSchema.meta({
      description: 'Google Cloud Storage location where input content is located.',
    }).exactOptional(),
  })
  .meta({ description: 'The request to import new apt artifacts.' })

export type ImportAptArtifactsRequest = z.infer<typeof ImportAptArtifactsRequestSchema>

export const ImportAptArtifactsResponseSchema = z
  .object({
    aptArtifacts: z
      .array(AptArtifactSchema)
      .meta({ description: 'The Apt artifacts imported.' })
      .exactOptional(),
    errors: z
      .array(ImportAptArtifactsErrorInfoSchema)
      .meta({ description: 'Detailed error info for packages that were not imported.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message from importing APT artifacts.' })

export type ImportAptArtifactsResponse = z.infer<typeof ImportAptArtifactsResponseSchema>

export const ImportYumArtifactsGcsSourceSchema = z
  .object({
    uris: z
      .array(z.string())
      .meta({ description: 'Cloud Storage paths URI (e.g., gs://my_bucket//my_object).' })
      .exactOptional(),
    useWildcards: z
      .boolean()
      .meta({
        description: 'Supports URI wildcards for matching multiple objects from a single URI.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage location where the artifacts currently reside.' })

export type ImportYumArtifactsGcsSource = z.infer<typeof ImportYumArtifactsGcsSourceSchema>

export const ImportYumArtifactsErrorInfoSchema = z
  .object({
    error: StatusSchema.meta({ description: 'The detailed error status.' }).exactOptional(),
    gcsSource: ImportYumArtifactsGcsSourceSchema.meta({
      description: 'Google Cloud Storage location requested.',
    }).exactOptional(),
  })
  .meta({ description: 'Error information explaining why a package was not imported.' })

export type ImportYumArtifactsErrorInfo = z.infer<typeof ImportYumArtifactsErrorInfoSchema>

export const ImportYumArtifactsMetadataSchema = z
  .object({})
  .meta({ description: 'The operation metadata for importing artifacts.' })

export type ImportYumArtifactsMetadata = z.infer<typeof ImportYumArtifactsMetadataSchema>

export const ImportYumArtifactsRequestSchema = z
  .object({
    gcsSource: ImportYumArtifactsGcsSourceSchema.meta({
      description: 'Google Cloud Storage location where input content is located.',
    }).exactOptional(),
  })
  .meta({ description: 'The request to import new yum artifacts.' })

export type ImportYumArtifactsRequest = z.infer<typeof ImportYumArtifactsRequestSchema>

export const YumArtifactSchema = z
  .object({
    architecture: z
      .string()
      .meta({
        description: 'Output only. Operating system architecture of the artifact.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The Artifact Registry resource name of the artifact.',
        readOnly: true,
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'Output only. The yum package name of the artifact.', readOnly: true })
      .exactOptional(),
    packageType: z
      .enum(['PACKAGE_TYPE_UNSPECIFIED', 'BINARY', 'SOURCE'])
      .meta({
        description: 'Output only. An artifact is a binary or source package.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A detailed representation of a Yum artifact.' })

export type YumArtifact = z.infer<typeof YumArtifactSchema>

export const ImportYumArtifactsResponseSchema = z
  .object({
    errors: z
      .array(ImportYumArtifactsErrorInfoSchema)
      .meta({ description: 'Detailed error info for packages that were not imported.' })
      .exactOptional(),
    yumArtifacts: z
      .array(YumArtifactSchema)
      .meta({ description: 'The yum artifacts imported.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message from importing YUM artifacts.' })

export type ImportYumArtifactsResponse = z.infer<typeof ImportYumArtifactsResponseSchema>

export const ListFilesResponseSchema = z
  .object({
    files: z
      .array(GoogleDevtoolsArtifactregistryV1beta2FileSchema)
      .meta({ description: 'The files returned.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to retrieve the next page of files, or empty if there are no more files to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response from listing files.' })

export type ListFilesResponse = z.infer<typeof ListFilesResponseSchema>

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

export const PackageSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the package was created.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the package.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the package, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1". If the package ID part contains slashes, the slashes are escaped.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'The time when the package was last updated. This includes publishing a new version of the package.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Packages are named collections of versions.' })

export type Package = z.infer<typeof PackageSchema>

export const ListPackagesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to retrieve the next page of packages, or empty if there are no more packages to return.',
      })
      .exactOptional(),
    packages: z
      .array(PackageSchema)
      .meta({ description: 'The packages returned.' })
      .exactOptional(),
  })
  .meta({ description: 'The response from listing packages.' })

export type ListPackagesResponse = z.infer<typeof ListPackagesResponseSchema>

export const MavenRepositoryConfigSchema = z
  .object({
    allowSnapshotOverwrites: z
      .boolean()
      .meta({
        description:
          'The repository with this flag will allow publishing the same snapshot versions.',
      })
      .exactOptional(),
    versionPolicy: z
      .enum(['VERSION_POLICY_UNSPECIFIED', 'RELEASE', 'SNAPSHOT'])
      .meta({ description: 'Version policy defines the versions that the registry will accept.' })
      .exactOptional(),
  })
  .meta({
    description:
      'MavenRepositoryConfig is maven related repository details. Provides additional configuration details for repositories of the maven format type.',
  })

export type MavenRepositoryConfig = z.infer<typeof MavenRepositoryConfigSchema>

export const RepositorySchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the repository was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The user-provided description of the repository.' })
      .exactOptional(),
    format: z
      .enum(['FORMAT_UNSPECIFIED', 'DOCKER', 'MAVEN', 'NPM', 'APT', 'YUM', 'PYTHON'])
      .meta({ description: 'The format of packages that are stored in the repository.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          "The Cloud KMS resource name of the customer managed encryption key that's used to encrypt the contents of the Repository. Has the form: `projects/my-project/locations/my-region/keyRings/my-kr/cryptoKeys/my-key`. This value may not be changed after the Repository has been created.",
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels with user-defined metadata. This field may contain up to 64 entries. Label keys and values may be no longer than 63 characters. Label keys must begin with a lowercase letter and may only contain lowercase letters, numeric characters, underscores, and dashes.',
      })
      .exactOptional(),
    mavenConfig: MavenRepositoryConfigSchema.meta({
      description:
        'Maven repository config contains repository level configuration for the repositories of maven type.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the repository, for example: "projects/p1/locations/us-central1/repositories/repo1".',
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({
        description: 'Output only. If set, the repository satisfies physical zone separation.',
        readOnly: true,
      })
      .exactOptional(),
    sizeBytes: z
      .string()
      .meta({
        description:
          'Output only. The size, in bytes, of all artifact storage in this repository. Repositories that are generally available or in public preview use this to calculate storage costs.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the repository was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Repository for storing artifacts with a specific format.' })

export type Repository = z.infer<typeof RepositorySchema>

export const ListRepositoriesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to retrieve the next page of repositories, or empty if there are no more repositories to return.',
      })
      .exactOptional(),
    repositories: z
      .array(RepositorySchema)
      .meta({ description: 'The repositories returned.' })
      .exactOptional(),
  })
  .meta({ description: 'The response from listing repositories.' })

export type ListRepositoriesResponse = z.infer<typeof ListRepositoriesResponseSchema>

export const TagSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the tag, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/tags/tag1". If the package part contains slashes, the slashes are escaped. The tag part can only have characters in [a-zA-Z0-9\\-._~:@], anything else must be URL encoded.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The name of the version the tag refers to, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/sha256:5243811" If the package or version ID parts contain slashes, the slashes are escaped.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Tags point to a version and represent an alternative name that can be used to access the version.',
  })

export type Tag = z.infer<typeof TagSchema>

export const ListTagsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to retrieve the next page of tags, or empty if there are no more tags to return.',
      })
      .exactOptional(),
    tags: z.array(TagSchema).meta({ description: 'The tags returned.' }).exactOptional(),
  })
  .meta({ description: 'The response from listing tags.' })

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const VersionSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the version was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the version, as specified in its metadata.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Output only. Repository-specific Metadata stored against this version. The fields returned are defined by the underlying repository-specific resource. Currently, the resources could be: DockerImage MavenArtifact',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the version, for example: "projects/p1/locations/us-central1/repositories/repo1/packages/pkg1/versions/art1". If the package or version ID parts contain slashes, the slashes are escaped.',
      })
      .exactOptional(),
    relatedTags: z
      .array(TagSchema)
      .meta({
        description:
          'Output only. A list of related tags. Will contain up to 100 tags that reference this version.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the version was last updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The body of a version resource. A version resource represents a collection of components, such as files and other data. This may correspond to a version in many package management schemes.',
  })

export type Version = z.infer<typeof VersionSchema>

export const ListVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to retrieve the next page of versions, or empty if there are no more versions to return.',
      })
      .exactOptional(),
    versions: z
      .array(VersionSchema)
      .meta({ description: 'The versions returned.' })
      .exactOptional(),
  })
  .meta({ description: 'The response from listing versions.' })

export type ListVersionsResponse = z.infer<typeof ListVersionsResponseSchema>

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

export const OperationMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata type for longrunning-operations, currently empty.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PolicySchema = z
  .object({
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

export const ProjectSettingsSchema = z
  .object({
    legacyRedirectionState: z
      .enum([
        'REDIRECTION_STATE_UNSPECIFIED',
        'REDIRECTION_FROM_GCR_IO_DISABLED',
        'REDIRECTION_FROM_GCR_IO_ENABLED',
        'REDIRECTION_FROM_GCR_IO_FINALIZED',
      ])
      .meta({ description: 'The redirection state of the legacy repositories in this project.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the project's settings. Always of the form: projects/{project-id}/projectSettings In update request: never set In response: always set",
      })
      .exactOptional(),
  })
  .meta({ description: 'The Artifact Registry settings that apply to a Project.' })

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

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

export const UploadAptArtifactMediaResponseSchema = z
  .object({
    operation: OperationSchema.meta({
      description: 'Operation to be returned to the user.',
    }).exactOptional(),
  })
  .meta({ description: 'The response to upload an artifact.' })

export type UploadAptArtifactMediaResponse = z.infer<typeof UploadAptArtifactMediaResponseSchema>

export const UploadAptArtifactMetadataSchema = z
  .object({})
  .meta({ description: 'The operation metadata for uploading artifacts.' })

export type UploadAptArtifactMetadata = z.infer<typeof UploadAptArtifactMetadataSchema>

export const UploadAptArtifactRequestSchema = z
  .object({})
  .meta({ description: 'The request to upload an artifact.' })

export type UploadAptArtifactRequest = z.infer<typeof UploadAptArtifactRequestSchema>

export const UploadAptArtifactResponseSchema = z
  .object({
    aptArtifacts: z
      .array(AptArtifactSchema)
      .meta({ description: 'The Apt artifacts updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  })

export type UploadAptArtifactResponse = z.infer<typeof UploadAptArtifactResponseSchema>

export const UploadYumArtifactMediaResponseSchema = z
  .object({
    operation: OperationSchema.meta({
      description: 'Operation to be returned to the user.',
    }).exactOptional(),
  })
  .meta({ description: 'The response to upload an artifact.' })

export type UploadYumArtifactMediaResponse = z.infer<typeof UploadYumArtifactMediaResponseSchema>

export const UploadYumArtifactMetadataSchema = z
  .object({})
  .meta({ description: 'The operation metadata for uploading artifacts.' })

export type UploadYumArtifactMetadata = z.infer<typeof UploadYumArtifactMetadataSchema>

export const UploadYumArtifactRequestSchema = z
  .object({})
  .meta({ description: 'The request to upload an artifact.' })

export type UploadYumArtifactRequest = z.infer<typeof UploadYumArtifactRequestSchema>

export const UploadYumArtifactResponseSchema = z
  .object({
    yumArtifacts: z
      .array(YumArtifactSchema)
      .meta({ description: 'The Apt artifacts updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The response of the completed artifact upload operation. This response is contained in the Operation and available to users.',
  })

export type UploadYumArtifactResponse = z.infer<typeof UploadYumArtifactResponseSchema>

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
    view: z.enum(['VERSION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: VersionSchema,
})

export const deleteV1beta2NameHandler = defineHandler({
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
    force: z.stringbool().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1beta2NameHandler = defineHandler({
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
  json: TagSchema,
  response: TagSchema,
})

export const getV1beta2NameLocationsHandler = defineHandler({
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

export const postV1beta2ParentAptArtifactsCreateHandler = defineHandler({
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
  response: UploadAptArtifactMediaResponseSchema,
})

export const postV1beta2ParentAptArtifactsImportHandler = defineHandler({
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
  json: ImportAptArtifactsRequestSchema,
  response: OperationSchema,
})

export const getV1beta2ParentFilesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListFilesResponseSchema,
})

export const getV1beta2ParentPackagesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPackagesResponseSchema,
})

export const getV1beta2ParentRepositoriesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRepositoriesResponseSchema,
})

export const postV1beta2ParentRepositoriesHandler = defineHandler({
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
    repositoryId: z.string().exactOptional(),
  }),
  json: RepositorySchema,
  response: OperationSchema,
})

export const getV1beta2ParentTagsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTagsResponseSchema,
})

export const postV1beta2ParentTagsHandler = defineHandler({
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
    tagId: z.string().exactOptional(),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const getV1beta2ParentVersionsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['VERSION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: ListVersionsResponseSchema,
})

export const postV1beta2ParentYumArtifactsCreateHandler = defineHandler({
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
  response: UploadYumArtifactMediaResponseSchema,
})

export const postV1beta2ParentYumArtifactsImportHandler = defineHandler({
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
  json: ImportYumArtifactsRequestSchema,
  response: OperationSchema,
})

export const getV1beta2ResourceGetIamPolicyHandler = defineHandler({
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

export const postV1beta2ResourceSetIamPolicyHandler = defineHandler({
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

export const postV1beta2ResourceTestIamPermissionsHandler = defineHandler({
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
