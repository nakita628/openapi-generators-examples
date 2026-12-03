import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RepositoryNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
  v.minCodePoints(2),
  v.maxCodePoints(100),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const DomainNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
  v.minCodePoints(2),
  v.maxCodePoints(50),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const DescriptionSchema = v.pipe(v.string(), v.regex(/\P{C}*/u), v.maxCodePoints(1000))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const UpstreamRepositoryInfoSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description(' The name of an upstream repository. ')),
      ]),
    }),
  ),
  v.description(' Information about an upstream repository. '),
)

export type UpstreamRepositoryInfo = v.InferOutput<typeof UpstreamRepositoryInfoSchema>

export const UpstreamRepositoryInfoListSchema = v.array(UpstreamRepositoryInfoSchema)

export type UpstreamRepositoryInfoList = v.InferOutput<typeof UpstreamRepositoryInfoListSchema>

export const ExternalConnectionNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/),
  v.minCodePoints(2),
  v.maxCodePoints(100),
)

export type ExternalConnectionName = v.InferOutput<typeof ExternalConnectionNameSchema>

export const PackageFormatSchema = v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic'])

export type PackageFormat = v.InferOutput<typeof PackageFormatSchema>

export const ExternalConnectionStatusSchema = v.literal('Available')

export type ExternalConnectionStatus = v.InferOutput<typeof ExternalConnectionStatusSchema>

export const RepositoryExternalConnectionInfoSchema = v.pipe(
  v.partial(
    v.object({
      externalConnectionName: v.intersect([
        ExternalConnectionNameSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the external connection associated with a repository. '),
        ),
      ]),
      packageFormat: v.intersect([
        PackageFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> The package format associated with a repository's external connection. The valid package formats are: </p> <ul> <li> <p> <code>npm</code>: A Node Package Manager (npm) package. </p> </li> <li> <p> <code>pypi</code>: A Python Package Index (PyPI) package. </p> </li> <li> <p> <code>maven</code>: A Maven package that contains compiled code in a distributable format, such as a JAR file. </p> </li> <li> <p> <code>nuget</code>: A NuGet package. </p> </li> </ul>",
          ),
        ),
      ]),
      status: v.intersect([
        ExternalConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The status of the external connection of a repository. There is one valid value, <code>Available</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Contains information about the external connection of a repository. '),
)

export type RepositoryExternalConnectionInfo = v.InferOutput<
  typeof RepositoryExternalConnectionInfoSchema
>

export const RepositoryExternalConnectionInfoListSchema = v.array(
  RepositoryExternalConnectionInfoSchema,
)

export type RepositoryExternalConnectionInfoList = v.InferOutput<
  typeof RepositoryExternalConnectionInfoListSchema
>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const RepositoryDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description(' The name of the repository. ')),
      ]),
      administratorAccount: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 12-digit account number of the Amazon Web Services account that manages the repository. ',
          ),
        ),
      ]),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' The name of the domain that contains the repository. ')),
      ]),
      domainOwner: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 12-digit account number of the Amazon Web Services account that owns the domain that contains the repository. It does not include dashes or spaces. ',
          ),
        ),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the repository. ')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description(' A text description of the repository. ')),
      ]),
      upstreams: v.intersect([
        UpstreamRepositoryInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          ),
        ),
      ]),
      externalConnections: v.intersect([
        RepositoryExternalConnectionInfoListSchema,
        v.pipe(
          v.any(),
          v.description(' An array of external connections associated with the repository. '),
        ),
      ]),
      createdTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp that represents the date and time the repository was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The details of a repository stored in CodeArtifact. A CodeArtifact repository contains a set of package versions, each of which maps to a set of assets. Repositories are polyglot—a single repository can contain packages of any supported type. Each repository exposes endpoints for fetching and publishing packages using tools like the <code>npm</code> CLI, the Maven CLI (<code>mvn</code>), and <code>pip</code>. You can create up to 100 repositories per Amazon Web Services account. ',
  ),
)

export type RepositoryDescription = v.InferOutput<typeof RepositoryDescriptionSchema>

export const AssociateExternalConnectionResultSchema = v.partial(
  v.object({
    repository: v.intersect([
      RepositoryDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(' Information about the connected repository after processing the request. '),
      ),
    ]),
  }),
)

export type AssociateExternalConnectionResult = v.InferOutput<
  typeof AssociateExternalConnectionResultSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const PackageVersionStatusSchema = v.picklist([
  'Published',
  'Unfinished',
  'Unlisted',
  'Archived',
  'Disposed',
  'Deleted',
])

export type PackageVersionStatus = v.InferOutput<typeof PackageVersionStatusSchema>

export const SuccessfulPackageVersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      revision: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The revision of a package version. ')),
      ]),
      status: v.intersect([
        PackageVersionStatusSchema,
        v.pipe(v.any(), v.description(' The status of a package version. ')),
      ]),
    }),
  ),
  v.description(' Contains the revision and status of a package version. '),
)

export type SuccessfulPackageVersionInfo = v.InferOutput<typeof SuccessfulPackageVersionInfoSchema>

export const SuccessfulPackageVersionInfoMapSchema = v.record(
  v.string(),
  SuccessfulPackageVersionInfoSchema,
)

export type SuccessfulPackageVersionInfoMap = v.InferOutput<
  typeof SuccessfulPackageVersionInfoMapSchema
>

export const PackageVersionErrorCodeSchema = v.picklist([
  'ALREADY_EXISTS',
  'MISMATCHED_REVISION',
  'MISMATCHED_STATUS',
  'NOT_ALLOWED',
  'NOT_FOUND',
  'SKIPPED',
])

export type PackageVersionErrorCode = v.InferOutput<typeof PackageVersionErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const PackageVersionErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.intersect([
        PackageVersionErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The error code associated with the error. Valid error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description(' The error message associated with the error. ')),
      ]),
    }),
  ),
  v.description('l An error associated with package. '),
)

export type PackageVersionError = v.InferOutput<typeof PackageVersionErrorSchema>

export const PackageVersionErrorMapSchema = v.record(v.string(), PackageVersionErrorSchema)

export type PackageVersionErrorMap = v.InferOutput<typeof PackageVersionErrorMapSchema>

export const CopyPackageVersionsResultSchema = v.partial(
  v.object({
    successfulVersions: v.intersect([
      SuccessfulPackageVersionInfoMapSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of the package versions that were successfully copied to your repository. ',
        ),
      ),
    ]),
    failedVersions: v.intersect([
      PackageVersionErrorMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A map of package versions that failed to copy and their error codes. The possible error codes are in the <code>PackageVersionError</code> data type. They are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type CopyPackageVersionsResult = v.InferOutput<typeof CopyPackageVersionsResultSchema>

export const PackageVersionSchema = v.pipe(
  v.string(),
  v.regex(/[^#\/\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type PackageVersion = v.InferOutput<typeof PackageVersionSchema>

export const PackageVersionRevisionSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type PackageVersionRevision = v.InferOutput<typeof PackageVersionRevisionSchema>

export const DomainStatusSchema = v.picklist(['Active', 'Deleted'])

export type DomainStatus = v.InferOutput<typeof DomainStatusSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DomainDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' The name of the domain. ')),
      ]),
      owner: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Web Services account ID that owns the domain. '),
        ),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the domain. ')),
      ]),
      status: v.intersect([
        DomainStatusSchema,
        v.pipe(v.any(), v.description(' The current status of a domain. ')),
      ]),
      createdTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(' A timestamp that represents the date and time the domain was created. '),
        ),
      ]),
      encryptionKey: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of an Key Management Service (KMS) key associated with a domain. ',
          ),
        ),
      ]),
      repositoryCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description(' The number of repositories in the domain. ')),
      ]),
      assetSizeBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description(' The total size of all assets in the domain. ')),
      ]),
      s3BucketArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket that is used to store package assets in the domain.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Information about a domain. A domain is a container for repositories. When you create a domain, it is empty until you add one or more repositories. ',
  ),
)

export type DomainDescription = v.InferOutput<typeof DomainDescriptionSchema>

export const CreateDomainResultSchema = v.partial(
  v.object({
    domain: v.intersect([
      DomainDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Contains information about the created domain after processing the request. ',
        ),
      ),
    ]),
  }),
)

export type CreateDomainResult = v.InferOutput<typeof CreateDomainResultSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/\P{C}+/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/\P{C}*/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
    value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
  }),
  v.description(
    'A tag is a key-value pair that can be used to manage, search for, or filter resources in CodeArtifact.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const CreateRepositoryResultSchema = v.partial(
  v.object({
    repository: v.intersect([
      RepositoryDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(' Information about the created repository after processing the request. '),
      ),
    ]),
  }),
)

export type CreateRepositoryResult = v.InferOutput<typeof CreateRepositoryResultSchema>

export const UpstreamRepositorySchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description(' The name of an upstream repository. ')),
    ]),
  }),
  v.description(
    ' Information about an upstream repository. A list of <code>UpstreamRepository</code> objects is an input parameter to <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_CreateRepository.html">CreateRepository</a> and <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdateRepository.html">UpdateRepository</a>. ',
  ),
)

export type UpstreamRepository = v.InferOutput<typeof UpstreamRepositorySchema>

export const DeleteDomainResultSchema = v.partial(
  v.object({
    domain: v.intersect([
      DomainDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Contains information about the deleted domain after processing the request. ',
        ),
      ),
    ]),
  }),
)

export type DeleteDomainResult = v.InferOutput<typeof DeleteDomainResultSchema>

export const PolicyRevisionSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type PolicyRevision = v.InferOutput<typeof PolicyRevisionSchema>

export const PolicyDocumentSchema = v.pipe(
  v.string(),
  v.regex(/[\P{C}\s]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(7168),
)

export type PolicyDocument = v.InferOutput<typeof PolicyDocumentSchema>

export const ResourcePolicySchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(' The ARN of the resource associated with the resource policy '),
        ),
      ]),
      revision: v.intersect([
        PolicyRevisionSchema,
        v.pipe(v.any(), v.description(' The current revision of the resource policy. ')),
      ]),
      document: v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description(' The resource policy formatted in JSON. ')),
      ]),
    }),
  ),
  v.description(
    ' An CodeArtifact resource policy that contains a resource ARN, document details, and a revision. ',
  ),
)

export type ResourcePolicy = v.InferOutput<typeof ResourcePolicySchema>

export const DeleteDomainPermissionsPolicyResultSchema = v.partial(
  v.object({
    policy: v.intersect([
      ResourcePolicySchema,
      v.pipe(
        v.any(),
        v.description(
          ' Information about the deleted resource policy after processing the request. ',
        ),
      ),
    ]),
  }),
)

export type DeleteDomainPermissionsPolicyResult = v.InferOutput<
  typeof DeleteDomainPermissionsPolicyResultSchema
>

export const PackageNamespaceSchema = v.pipe(
  v.string(),
  v.regex(/[^#\/\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type PackageNamespace = v.InferOutput<typeof PackageNamespaceSchema>

export const PackageNameSchema = v.pipe(
  v.string(),
  v.regex(/[^#\/\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type PackageName = v.InferOutput<typeof PackageNameSchema>

export const AllowPublishSchema = v.picklist(['ALLOW', 'BLOCK'])

export type AllowPublish = v.InferOutput<typeof AllowPublishSchema>

export const AllowUpstreamSchema = v.picklist(['ALLOW', 'BLOCK'])

export type AllowUpstream = v.InferOutput<typeof AllowUpstreamSchema>

export const PackageOriginRestrictionsSchema = v.pipe(
  v.object({
    publish: v.intersect([
      AllowPublishSchema,
      v.pipe(
        v.any(),
        v.description(
          'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
        ),
      ),
    ]),
    upstream: v.intersect([
      AllowUpstreamSchema,
      v.pipe(
        v.any(),
        v.description(
          'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
        ),
      ),
    ]),
  }),
  v.description(
    'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
  ),
)

export type PackageOriginRestrictions = v.InferOutput<typeof PackageOriginRestrictionsSchema>

export const PackageOriginConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      restrictions: v.intersect([
        PackageOriginRestrictionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>PackageOriginRestrictions</code> object that contains information about the upstream and publish package origin configuration for the package.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details about the package origin configuration of a package.'),
)

export type PackageOriginConfiguration = v.InferOutput<typeof PackageOriginConfigurationSchema>

export const PackageSummarySchema = v.pipe(
  v.partial(
    v.object({
      format: v.intersect([
        PackageFormatSchema,
        v.pipe(v.any(), v.description(' The format of the package. ')),
      ]),
      namespace: v.intersect([
        PackageNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          ),
        ),
      ]),
      package: v.intersect([
        PackageNameSchema,
        v.pipe(v.any(), v.description(' The name of the package. ')),
      ]),
      originConfiguration: v.intersect([
        PackageOriginConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the upstream and publish package origin restrictions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Details about a package, including its format, namespace, and name. '),
)

export type PackageSummary = v.InferOutput<typeof PackageSummarySchema>

export const DeletePackageResultSchema = v.partial(
  v.object({ deletedPackage: PackageSummarySchema }),
)

export type DeletePackageResult = v.InferOutput<typeof DeletePackageResultSchema>

export const DeletePackageVersionsResultSchema = v.partial(
  v.object({
    successfulVersions: v.intersect([
      SuccessfulPackageVersionInfoMapSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of the package versions that were successfully deleted. The status of every successful version will be <code>Deleted</code>. ',
        ),
      ),
    ]),
    failedVersions: v.intersect([
      PackageVersionErrorMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the deleted package that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DeletePackageVersionsResult = v.InferOutput<typeof DeletePackageVersionsResultSchema>

export const DeleteRepositoryResultSchema = v.partial(
  v.object({
    repository: v.intersect([
      RepositoryDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(' Information about the deleted repository after processing the request. '),
      ),
    ]),
  }),
)

export type DeleteRepositoryResult = v.InferOutput<typeof DeleteRepositoryResultSchema>

export const DeleteRepositoryPermissionsPolicyResultSchema = v.partial(
  v.object({
    policy: v.intersect([
      ResourcePolicySchema,
      v.pipe(
        v.any(),
        v.description(' Information about the deleted policy after processing the request. '),
      ),
    ]),
  }),
)

export type DeleteRepositoryPermissionsPolicyResult = v.InferOutput<
  typeof DeleteRepositoryPermissionsPolicyResultSchema
>

export const DescribeDomainResultSchema = v.partial(v.object({ domain: DomainDescriptionSchema }))

export type DescribeDomainResult = v.InferOutput<typeof DescribeDomainResultSchema>

export const PackageDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      format: v.intersect([
        PackageFormatSchema,
        v.pipe(v.any(), v.description('A format that specifies the type of the package.')),
      ]),
      namespace: v.intersect([
        PackageNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          ),
        ),
      ]),
      name: v.intersect([
        PackageNameSchema,
        v.pipe(v.any(), v.description('The name of the package.')),
      ]),
      originConfiguration: v.intersect([
        PackageOriginConfigurationSchema,
        v.pipe(v.any(), v.description('The package origin configuration for the package.')),
      ]),
    }),
  ),
  v.description('Details about a package.'),
)

export type PackageDescription = v.InferOutput<typeof PackageDescriptionSchema>

export const DescribePackageResultSchema = v.object({
  package: v.intersect([
    PackageDescriptionSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDescription.html">PackageDescription</a> object that contains information about the requested package.',
      ),
    ),
  ]),
})

export type DescribePackageResult = v.InferOutput<typeof DescribePackageResultSchema>

export const String255Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type String255 = v.InferOutput<typeof String255Schema>

export const LicenseInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description(' Name of the license. '))]),
      url: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The URL for license data. ')),
      ]),
    }),
  ),
  v.description(' Details of the license data. '),
)

export type LicenseInfo = v.InferOutput<typeof LicenseInfoSchema>

export const LicenseInfoListSchema = v.array(LicenseInfoSchema)

export type LicenseInfoList = v.InferOutput<typeof LicenseInfoListSchema>

export const DomainEntryPointSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository that a package was originally published to.'),
        ),
      ]),
      externalConnectionName: v.intersect([
        ExternalConnectionNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the external connection that a package was ingested from.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about how a package originally entered the CodeArtifact domain. For packages published directly to CodeArtifact, the entry point is the repository it was published to. For packages ingested from an external repository, the entry point is the external connection that it was ingested from. An external connection is a CodeArtifact repository that is connected to an external repository such as the npm registry or NuGet gallery.',
  ),
)

export type DomainEntryPoint = v.InferOutput<typeof DomainEntryPointSchema>

export const PackageVersionOriginTypeSchema = v.picklist(['INTERNAL', 'EXTERNAL', 'UNKNOWN'])

export type PackageVersionOriginType = v.InferOutput<typeof PackageVersionOriginTypeSchema>

export const PackageVersionOriginSchema = v.pipe(
  v.partial(
    v.object({
      domainEntryPoint: v.intersect([
        DomainEntryPointSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainEntryPoint.html">DomainEntryPoint</a> object that contains information about from which repository or external connection the package version was added to the domain.',
          ),
        ),
      ]),
      originType: v.intersect([
        PackageVersionOriginTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes how the package version was originally added to the domain. An <code>INTERNAL</code> origin type means the package version was published directly to a repository in the domain. An <code>EXTERNAL</code> origin type means the package version was ingested from an external connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about how a package version was added to a repository.'),
)

export type PackageVersionOrigin = v.InferOutput<typeof PackageVersionOriginSchema>

export const PackageVersionDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      format: v.intersect([
        PackageFormatSchema,
        v.pipe(v.any(), v.description(' The format of the package version. ')),
      ]),
      namespace: v.intersect([
        PackageNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace of the package version. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          ),
        ),
      ]),
      packageName: v.intersect([
        PackageNameSchema,
        v.pipe(v.any(), v.description(' The name of the requested package. ')),
      ]),
      displayName: v.intersect([
        String255Schema,
        v.pipe(
          v.any(),
          v.description(
            " The name of the package that is displayed. The <code>displayName</code> varies depending on the package version's format. For example, if an npm package is named <code>ui</code>, is in the namespace <code>vue</code>, and has the format <code>npm</code>, then the <code>displayName</code> is <code>@vue/ui</code>. ",
          ),
        ),
      ]),
      version: v.intersect([
        PackageVersionSchema,
        v.pipe(v.any(), v.description(' The version of the package. ')),
      ]),
      summary: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " A summary of the package version. The summary is extracted from the package. The information in and detail level of the summary depends on the package version's format. ",
          ),
        ),
      ]),
      homePage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The homepage associated with the package. ')),
      ]),
      sourceCodeRepository: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The repository for the source code in the package version, or the source code used to build it. ',
          ),
        ),
      ]),
      publishedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A timestamp that contains the date and time the package version was published. ',
          ),
        ),
      ]),
      licenses: v.intersect([
        LicenseInfoListSchema,
        v.pipe(
          v.any(),
          v.description(' Information about licenses associated with the package version. '),
        ),
      ]),
      revision: v.intersect([
        PackageVersionRevisionSchema,
        v.pipe(v.any(), v.description(' The revision of the package version. ')),
      ]),
      status: v.intersect([
        PackageVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description(' A string that contains the status of the package version. '),
        ),
      ]),
      origin: v.intersect([
        PackageVersionOriginSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Details about a package version. '),
)

export type PackageVersionDescription = v.InferOutput<typeof PackageVersionDescriptionSchema>

export const DescribePackageVersionResultSchema = v.object({
  packageVersion: v.intersect([
    PackageVersionDescriptionSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionDescription.html">PackageVersionDescription</a> object that contains information about the requested package version. ',
      ),
    ),
  ]),
})

export type DescribePackageVersionResult = v.InferOutput<typeof DescribePackageVersionResultSchema>

export const DescribeRepositoryResultSchema = v.partial(
  v.object({
    repository: v.intersect([
      RepositoryDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A <code>RepositoryDescription</code> object that contains the requested repository information. ',
        ),
      ),
    ]),
  }),
)

export type DescribeRepositoryResult = v.InferOutput<typeof DescribeRepositoryResultSchema>

export const DisassociateExternalConnectionResultSchema = v.partial(
  v.object({
    repository: v.intersect([
      RepositoryDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(' The repository associated with the removed external connection. '),
      ),
    ]),
  }),
)

export type DisassociateExternalConnectionResult = v.InferOutput<
  typeof DisassociateExternalConnectionResultSchema
>

export const DisposePackageVersionsResultSchema = v.partial(
  v.object({
    successfulVersions: v.intersect([
      SuccessfulPackageVersionInfoMapSchema,
      v.pipe(
        v.any(),
        v.description(' A list of the package versions that were successfully disposed. '),
      ),
    ]),
    failedVersions: v.intersect([
      PackageVersionErrorMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the disposed package versions that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DisposePackageVersionsResult = v.InferOutput<typeof DisposePackageVersionsResultSchema>

export const GetAuthorizationTokenResultSchema = v.partial(
  v.object({
    authorizationToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' The returned authentication token. ')),
    ]),
    expiration: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A timestamp that specifies the date and time the authorization token expires. ',
        ),
      ),
    ]),
  }),
)

export type GetAuthorizationTokenResult = v.InferOutput<typeof GetAuthorizationTokenResultSchema>

export const GetDomainPermissionsPolicyResultSchema = v.partial(
  v.object({
    policy: v.intersect([
      ResourcePolicySchema,
      v.pipe(v.any(), v.description(' The returned resource policy. ')),
    ]),
  }),
)

export type GetDomainPermissionsPolicyResult = v.InferOutput<
  typeof GetDomainPermissionsPolicyResultSchema
>

export const AssetSchema = v.string()

export type Asset = v.InferOutput<typeof AssetSchema>

export const GetPackageVersionAssetResultSchema = v.partial(
  v.object({
    asset: v.intersect([
      AssetSchema,
      v.pipe(v.any(), v.description(' The binary file, or asset, that is downloaded.')),
    ]),
  }),
)

export type GetPackageVersionAssetResult = v.InferOutput<typeof GetPackageVersionAssetResultSchema>

export const GetPackageVersionReadmeResultSchema = v.partial(
  v.object({
    format: v.intersect([
      PackageFormatSchema,
      v.pipe(v.any(), v.description(' The format of the package with the requested readme file. ')),
    ]),
    namespace: v.intersect([
      PackageNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace of the package version with the requested readme file. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        ),
      ),
    ]),
    package: v.intersect([
      PackageNameSchema,
      v.pipe(
        v.any(),
        v.description(' The name of the package that contains the returned readme file. '),
      ),
    ]),
    version: v.intersect([
      PackageVersionSchema,
      v.pipe(
        v.any(),
        v.description(' The version of the package with the requested readme file. '),
      ),
    ]),
    versionRevision: v.intersect([
      PackageVersionRevisionSchema,
      v.pipe(v.any(), v.description(' The current revision associated with the package version. ')),
    ]),
    readme: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' The text of the returned readme file. ')),
    ]),
  }),
)

export type GetPackageVersionReadmeResult = v.InferOutput<
  typeof GetPackageVersionReadmeResultSchema
>

export const GetRepositoryEndpointResultSchema = v.partial(
  v.object({
    repositoryEndpoint: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' A string that specifies the URL of the returned endpoint. ')),
    ]),
  }),
)

export type GetRepositoryEndpointResult = v.InferOutput<typeof GetRepositoryEndpointResultSchema>

export const GetRepositoryPermissionsPolicyResultSchema = v.partial(
  v.object({
    policy: v.intersect([
      ResourcePolicySchema,
      v.pipe(v.any(), v.description(' The returned resource policy. ')),
    ]),
  }),
)

export type GetRepositoryPermissionsPolicyResult = v.InferOutput<
  typeof GetRepositoryPermissionsPolicyResultSchema
>

export const DomainSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' The name of the domain. ')),
      ]),
      owner: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          ),
        ),
      ]),
      arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description(' The ARN of the domain. '))]),
      status: v.intersect([
        DomainStatusSchema,
        v.pipe(v.any(), v.description(' A string that contains the status of the domain. ')),
      ]),
      createdTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(' A timestamp that contains the date and time the domain was created. '),
        ),
      ]),
      encryptionKey: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description(' The key used to encrypt the domain. ')),
      ]),
    }),
  ),
  v.description(
    ' Information about a domain, including its name, Amazon Resource Name (ARN), and status. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListDomains.html">ListDomains</a> operation returns a list of <code>DomainSummary</code> objects. ',
  ),
)

export type DomainSummary = v.InferOutput<typeof DomainSummarySchema>

export const DomainSummaryListSchema = v.array(DomainSummarySchema)

export type DomainSummaryList = v.InferOutput<typeof DomainSummaryListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(2000),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListDomainsResultSchema = v.partial(
  v.object({
    domains: v.intersect([
      DomainSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainSummary.html">DomainSummary</a> objects. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        ),
      ),
    ]),
  }),
)

export type ListDomainsResult = v.InferOutput<typeof ListDomainsResultSchema>

export const AssetNameSchema = v.pipe(
  v.string(),
  v.regex(/\P{C}+/u),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AssetName = v.InferOutput<typeof AssetNameSchema>

export const LongOptionalSchema = v.pipe(v.number(), v.integer())

export type LongOptional = v.InferOutput<typeof LongOptionalSchema>

export const HashValueSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-f]+/),
  v.minCodePoints(32),
  v.maxCodePoints(512),
)

export type HashValue = v.InferOutput<typeof HashValueSchema>

export const AssetHashesSchema = v.record(v.string(), HashValueSchema)

export type AssetHashes = v.InferOutput<typeof AssetHashesSchema>

export const AssetSummarySchema = v.pipe(
  v.object({
    name: v.intersect([
      AssetNameSchema,
      v.pipe(v.any(), v.description(' The name of the asset. ')),
    ]),
    size: v.optional(
      v.intersect([LongOptionalSchema, v.pipe(v.any(), v.description(' The size of the asset. '))]),
    ),
    hashes: v.optional(
      v.intersect([
        AssetHashesSchema,
        v.pipe(v.any(), v.description(' The hashes of the asset. ')),
      ]),
    ),
  }),
  v.description(' Contains details about a package version asset. '),
)

export type AssetSummary = v.InferOutput<typeof AssetSummarySchema>

export const AssetSummaryListSchema = v.array(AssetSummarySchema)

export type AssetSummaryList = v.InferOutput<typeof AssetSummaryListSchema>

export const ListPackageVersionAssetsResultSchema = v.partial(
  v.object({
    format: v.intersect([
      PackageFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The format of the package that contains the requested package version assets. ',
        ),
      ),
    ]),
    namespace: v.intersect([
      PackageNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace of the package version that contains the requested package version assets. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        ),
      ),
    ]),
    package: v.intersect([
      PackageNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the package that contains the requested package version assets. ',
        ),
      ),
    ]),
    version: v.intersect([
      PackageVersionSchema,
      v.pipe(
        v.any(),
        v.description(' The version of the package associated with the requested assets. '),
      ),
    ]),
    versionRevision: v.intersect([
      PackageVersionRevisionSchema,
      v.pipe(v.any(), v.description(' The current revision associated with the package version. ')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If there are additional results, this is the token for the next set of results. ',
        ),
      ),
    ]),
    assets: v.intersect([
      AssetSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> objects. ',
        ),
      ),
    ]),
  }),
)

export type ListPackageVersionAssetsResult = v.InferOutput<
  typeof ListPackageVersionAssetsResultSchema
>

export const PackageDependencySchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.intersect([
        PackageNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace of the package that this package depends on. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
          ),
        ),
      ]),
      package: v.intersect([
        PackageNameSchema,
        v.pipe(v.any(), v.description(' The name of the package that this package depends on. ')),
      ]),
      dependencyType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> The type of a package dependency. The possible values depend on the package type.</p> <ul> <li> <p>npm: <code>regular</code>, <code>dev</code>, <code>peer</code>, <code>optional</code> </p> </li> <li> <p>maven: <code>optional</code>, <code>parent</code>, <code>compile</code>, <code>runtime</code>, <code>test</code>, <code>system</code>, <code>provided</code>.</p> <note> <p>Note that <code>parent</code> is not a regular Maven dependency type; instead this is extracted from the <code>&lt;parent&gt;</code> element if one is defined in the package version's POM file.</p> </note> </li> <li> <p>nuget: The <code>dependencyType</code> field is never set for NuGet packages.</p> </li> <li> <p>pypi: <code>Requires-Dist</code> </p> </li> </ul>",
          ),
        ),
      ]),
      versionRequirement: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The required version, or version range, of the package that this package depends on. The version format is specific to the package type. For example, the following are possible valid required versions: <code>1.2.3</code>, <code>^2.3.4</code>, or <code>4.x</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Details about a package dependency. '),
)

export type PackageDependency = v.InferOutput<typeof PackageDependencySchema>

export const PackageDependencyListSchema = v.array(PackageDependencySchema)

export type PackageDependencyList = v.InferOutput<typeof PackageDependencyListSchema>

export const ListPackageVersionDependenciesResultSchema = v.partial(
  v.object({
    format: v.intersect([
      PackageFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A format that specifies the type of the package that contains the returned dependencies. ',
        ),
      ),
    ]),
    namespace: v.intersect([
      PackageNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace of the package version that contains the returned dependencies. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        ),
      ),
    ]),
    package: v.intersect([
      PackageNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the package that contains the returned package versions dependencies. ',
        ),
      ),
    ]),
    version: v.intersect([
      PackageVersionSchema,
      v.pipe(
        v.any(),
        v.description(' The version of the package that is specified in the request. '),
      ),
    ]),
    versionRevision: v.intersect([
      PackageVersionRevisionSchema,
      v.pipe(v.any(), v.description(' The current revision associated with the package version. ')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        ),
      ),
    ]),
    dependencies: v.intersect([
      PackageDependencyListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDependency.html">PackageDependency</a> objects. ',
        ),
      ),
    ]),
  }),
)

export type ListPackageVersionDependenciesResult = v.InferOutput<
  typeof ListPackageVersionDependenciesResultSchema
>

export const PackageVersionSummarySchema = v.pipe(
  v.object({
    version: v.intersect([
      PackageVersionSchema,
      v.pipe(v.any(), v.description(' Information about a package version. ')),
    ]),
    revision: v.optional(
      v.intersect([
        PackageVersionRevisionSchema,
        v.pipe(v.any(), v.description(' The revision associated with a package version. ')),
      ]),
    ),
    status: v.intersect([
      PackageVersionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A string that contains the status of the package version. It can be one of the following: ',
        ),
      ),
    ]),
    origin: v.optional(
      v.intersect([
        PackageVersionOriginSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Details about a package version, including its status, version, and revision. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a> operation returns a list of <code>PackageVersionSummary</code> objects. ',
  ),
)

export type PackageVersionSummary = v.InferOutput<typeof PackageVersionSummarySchema>

export const PackageVersionSummaryListSchema = v.array(PackageVersionSummarySchema)

export type PackageVersionSummaryList = v.InferOutput<typeof PackageVersionSummaryListSchema>

export const ListPackageVersionsResultSchema = v.partial(
  v.object({
    defaultDisplayVersion: v.intersect([
      PackageVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> The default package version to display. This depends on the package format: </p> <ul> <li> <p> For Maven and PyPI packages, it's the most recently published package version. </p> </li> <li> <p> For npm packages, it's the version referenced by the <code>latest</code> tag. If the <code>latest</code> tag is not set, it's the most recently published package version. </p> </li> </ul>",
        ),
      ),
    ]),
    format: v.intersect([
      PackageFormatSchema,
      v.pipe(v.any(), v.description(' A format of the package. ')),
    ]),
    namespace: v.intersect([
      PackageNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace of the package that contains the requested package versions. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
        ),
      ),
    ]),
    package: v.intersect([
      PackageNameSchema,
      v.pipe(v.any(), v.description(' The name of the package. ')),
    ]),
    versions: v.intersect([
      PackageVersionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionSummary.html">PackageVersionSummary</a> objects. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If there are additional results, this is the token for the next set of results. ',
        ),
      ),
    ]),
  }),
)

export type ListPackageVersionsResult = v.InferOutput<typeof ListPackageVersionsResultSchema>

export const PackageSummaryListSchema = v.array(PackageSummarySchema)

export type PackageSummaryList = v.InferOutput<typeof PackageSummaryListSchema>

export const ListPackagesResultSchema = v.partial(
  v.object({
    packages: v.intersect([
      PackageSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of returned <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageSummary.html">PackageSummary</a> objects. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If there are additional results, this is the token for the next set of results. ',
        ),
      ),
    ]),
  }),
)

export type ListPackagesResult = v.InferOutput<typeof ListPackagesResultSchema>

export const RepositorySummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description(' The name of the repository. ')),
      ]),
      administratorAccount: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Web Services account ID that manages the repository. '),
        ),
      ]),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' The name of the domain that contains the repository. ')),
      ]),
      domainOwner: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          ),
        ),
      ]),
      arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description(' The ARN of the repository. '))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description(' The description of the repository. ')),
      ]),
      createdTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp that represents the date and time the repository was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Details about a repository, including its Amazon Resource Name (ARN), description, and domain information. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListRepositories.html">ListRepositories</a> operation returns a list of <code>RepositorySummary</code> objects. ',
  ),
)

export type RepositorySummary = v.InferOutput<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = v.array(RepositorySummarySchema)

export type RepositorySummaryList = v.InferOutput<typeof RepositorySummaryListSchema>

export const ListRepositoriesResultSchema = v.partial(
  v.object({
    repositories: v.intersect([
      RepositorySummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_RepositorySummary.html">RepositorySummary</a> objects. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If there are additional results, this is the token for the next set of results. ',
        ),
      ),
    ]),
  }),
)

export type ListRepositoriesResult = v.InferOutput<typeof ListRepositoriesResultSchema>

export const ListRepositoriesInDomainResultSchema = v.partial(
  v.object({
    repositories: v.intersect([
      RepositorySummaryListSchema,
      v.pipe(v.any(), v.description(' The returned list of repositories. ')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If there are additional results, this is the token for the next set of results. ',
        ),
      ),
    ]),
  }),
)

export type ListRepositoriesInDomainResult = v.InferOutput<
  typeof ListRepositoriesInDomainResultSchema
>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResultSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of tag key and value pairs associated with the specified resource.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const PublishPackageVersionResultSchema = v.partial(
  v.object({
    format: v.intersect([
      PackageFormatSchema,
      v.pipe(v.any(), v.description('The format of the package version.')),
    ]),
    namespace: v.intersect([
      PackageNamespaceSchema,
      v.pipe(v.any(), v.description('The namespace of the package version.')),
    ]),
    package: v.intersect([
      PackageNameSchema,
      v.pipe(v.any(), v.description('The name of the package.')),
    ]),
    version: v.intersect([
      PackageVersionSchema,
      v.pipe(v.any(), v.description('The version of the package.')),
    ]),
    versionRevision: v.intersect([
      PackageVersionRevisionSchema,
      v.pipe(v.any(), v.description('The revision of the package version.')),
    ]),
    status: v.intersect([
      PackageVersionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that contains the status of the package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/packages-overview.html#package-version-status.html#package-version-status">Package version status</a> in the <i>CodeArtifact User Guide</i>.',
        ),
      ),
    ]),
    asset: v.intersect([
      AssetSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'An <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> for the published asset.',
        ),
      ),
    ]),
  }),
)

export type PublishPackageVersionResult = v.InferOutput<typeof PublishPackageVersionResultSchema>

export const PutDomainPermissionsPolicyResultSchema = v.partial(
  v.object({
    policy: v.intersect([
      ResourcePolicySchema,
      v.pipe(
        v.any(),
        v.description(' The resource policy that was set after processing the request. '),
      ),
    ]),
  }),
)

export type PutDomainPermissionsPolicyResult = v.InferOutput<
  typeof PutDomainPermissionsPolicyResultSchema
>

export const PutPackageOriginConfigurationResultSchema = v.partial(
  v.object({
    originConfiguration: v.intersect([
      PackageOriginConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that describes the origin configuration set for the package. It contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that describes how new versions of the package can be introduced to the repository.',
        ),
      ),
    ]),
  }),
)

export type PutPackageOriginConfigurationResult = v.InferOutput<
  typeof PutPackageOriginConfigurationResultSchema
>

export const PutRepositoryPermissionsPolicyResultSchema = v.partial(
  v.object({
    policy: v.intersect([
      ResourcePolicySchema,
      v.pipe(
        v.any(),
        v.description(' The resource policy that was set after processing the request. '),
      ),
    ]),
  }),
)

export type PutRepositoryPermissionsPolicyResult = v.InferOutput<
  typeof PutRepositoryPermissionsPolicyResultSchema
>

export const TagResourceResultSchema = v.partial(v.object({}))

export type TagResourceResult = v.InferOutput<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = v.partial(v.object({}))

export type UntagResourceResult = v.InferOutput<typeof UntagResourceResultSchema>

export const UpdatePackageVersionsStatusResultSchema = v.partial(
  v.object({
    successfulVersions: v.intersect([
      SuccessfulPackageVersionInfoMapSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of <code>PackageVersionError</code> objects, one for each package version with a status that failed to update. ',
        ),
      ),
    ]),
    failedVersions: v.intersect([
      PackageVersionErrorMapSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of <code>SuccessfulPackageVersionInfo</code> objects, one for each package version with a status that successfully updated. ',
        ),
      ),
    ]),
  }),
)

export type UpdatePackageVersionsStatusResult = v.InferOutput<
  typeof UpdatePackageVersionsStatusResultSchema
>

export const UpdateRepositoryResultSchema = v.partial(
  v.object({
    repository: v.intersect([
      RepositoryDescriptionSchema,
      v.pipe(v.any(), v.description(' The updated repository. ')),
    ]),
  }),
)

export type UpdateRepositoryResult = v.InferOutput<typeof UpdateRepositoryResultSchema>

export const AssociateExternalConnectionRequestSchema = v.partial(v.object({}))

export type AssociateExternalConnectionRequest = v.InferOutput<
  typeof AssociateExternalConnectionRequestSchema
>

export const AuthorizationTokenDurationSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(43200),
)

export type AuthorizationTokenDurationSeconds = v.InferOutput<
  typeof AuthorizationTokenDurationSecondsSchema
>

export const BooleanOptionalSchema = v.boolean()

export type BooleanOptional = v.InferOutput<typeof BooleanOptionalSchema>

export const PackageVersionListSchema = v.pipe(v.array(PackageVersionSchema), v.maxLength(100))

export type PackageVersionList = v.InferOutput<typeof PackageVersionListSchema>

export const PackageVersionRevisionMapSchema = v.record(v.string(), PackageVersionRevisionSchema)

export type PackageVersionRevisionMap = v.InferOutput<typeof PackageVersionRevisionMapSchema>

export const CopyPackageVersionsRequestSchema = v.partial(
  v.object({
    versions: v.intersect([
      PackageVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        ),
      ),
    ]),
    versionRevisions: v.intersect([
      PackageVersionRevisionMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        ),
      ),
    ]),
    allowOverwrite: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
        ),
      ),
    ]),
    includeFromUpstream: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
      ),
    ]),
  }),
)

export type CopyPackageVersionsRequest = v.InferOutput<typeof CopyPackageVersionsRequestSchema>

export const CreateDomainRequestSchema = v.partial(
  v.object({
    encryptionKey: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('One or more tag key-value pairs for the domain.')),
    ]),
  }),
)

export type CreateDomainRequest = v.InferOutput<typeof CreateDomainRequestSchema>

export const UpstreamRepositoryListSchema = v.array(UpstreamRepositorySchema)

export type UpstreamRepositoryList = v.InferOutput<typeof UpstreamRepositoryListSchema>

export const CreateRepositoryRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description(' A description of the created repository. ')),
    ]),
    upstreams: v.intersect([
      UpstreamRepositoryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('One or more tag key-value pairs for the repository.')),
    ]),
  }),
)

export type CreateRepositoryRequest = v.InferOutput<typeof CreateRepositoryRequestSchema>

export const DeleteDomainPermissionsPolicyRequestSchema = v.partial(v.object({}))

export type DeleteDomainPermissionsPolicyRequest = v.InferOutput<
  typeof DeleteDomainPermissionsPolicyRequestSchema
>

export const DeleteDomainRequestSchema = v.partial(v.object({}))

export type DeleteDomainRequest = v.InferOutput<typeof DeleteDomainRequestSchema>

export const DeletePackageRequestSchema = v.partial(v.object({}))

export type DeletePackageRequest = v.InferOutput<typeof DeletePackageRequestSchema>

export const DeletePackageVersionsRequestSchema = v.object({
  versions: v.intersect([
    PackageVersionListSchema,
    v.pipe(
      v.any(),
      v.description(' An array of strings that specify the versions of the package to delete. '),
    ),
  ]),
  expectedStatus: v.optional(
    v.intersect([
      PackageVersionStatusSchema,
      v.pipe(v.any(), v.description(' The expected status of the package version to delete. ')),
    ]),
  ),
})

export type DeletePackageVersionsRequest = v.InferOutput<typeof DeletePackageVersionsRequestSchema>

export const DeleteRepositoryPermissionsPolicyRequestSchema = v.partial(v.object({}))

export type DeleteRepositoryPermissionsPolicyRequest = v.InferOutput<
  typeof DeleteRepositoryPermissionsPolicyRequestSchema
>

export const DeleteRepositoryRequestSchema = v.partial(v.object({}))

export type DeleteRepositoryRequest = v.InferOutput<typeof DeleteRepositoryRequestSchema>

export const DescribeDomainRequestSchema = v.partial(v.object({}))

export type DescribeDomainRequest = v.InferOutput<typeof DescribeDomainRequestSchema>

export const DescribePackageRequestSchema = v.partial(v.object({}))

export type DescribePackageRequest = v.InferOutput<typeof DescribePackageRequestSchema>

export const DescribePackageVersionRequestSchema = v.partial(v.object({}))

export type DescribePackageVersionRequest = v.InferOutput<
  typeof DescribePackageVersionRequestSchema
>

export const DescribeRepositoryRequestSchema = v.partial(v.object({}))

export type DescribeRepositoryRequest = v.InferOutput<typeof DescribeRepositoryRequestSchema>

export const DisassociateExternalConnectionRequestSchema = v.partial(v.object({}))

export type DisassociateExternalConnectionRequest = v.InferOutput<
  typeof DisassociateExternalConnectionRequestSchema
>

export const DisposePackageVersionsRequestSchema = v.object({
  versions: v.intersect([
    PackageVersionListSchema,
    v.pipe(v.any(), v.description(' The versions of the package you want to dispose. ')),
  ]),
  versionRevisions: v.optional(
    v.intersect([
      PackageVersionRevisionMapSchema,
      v.pipe(
        v.any(),
        v.description(' The revisions of the package versions you want to dispose. '),
      ),
    ]),
  ),
  expectedStatus: v.optional(
    v.intersect([
      PackageVersionStatusSchema,
      v.pipe(v.any(), v.description(' The expected status of the package version to dispose. ')),
    ]),
  ),
})

export type DisposePackageVersionsRequest = v.InferOutput<
  typeof DisposePackageVersionsRequestSchema
>

export const GetAuthorizationTokenRequestSchema = v.partial(v.object({}))

export type GetAuthorizationTokenRequest = v.InferOutput<typeof GetAuthorizationTokenRequestSchema>

export const GetDomainPermissionsPolicyRequestSchema = v.partial(v.object({}))

export type GetDomainPermissionsPolicyRequest = v.InferOutput<
  typeof GetDomainPermissionsPolicyRequestSchema
>

export const GetPackageVersionAssetRequestSchema = v.partial(v.object({}))

export type GetPackageVersionAssetRequest = v.InferOutput<
  typeof GetPackageVersionAssetRequestSchema
>

export const GetPackageVersionReadmeRequestSchema = v.partial(v.object({}))

export type GetPackageVersionReadmeRequest = v.InferOutput<
  typeof GetPackageVersionReadmeRequestSchema
>

export const GetRepositoryEndpointRequestSchema = v.partial(v.object({}))

export type GetRepositoryEndpointRequest = v.InferOutput<typeof GetRepositoryEndpointRequestSchema>

export const GetRepositoryPermissionsPolicyRequestSchema = v.partial(v.object({}))

export type GetRepositoryPermissionsPolicyRequest = v.InferOutput<
  typeof GetRepositoryPermissionsPolicyRequestSchema
>

export const HashAlgorithmSchema = v.picklist(['MD5', 'SHA-1', 'SHA-256', 'SHA-512'])

export type HashAlgorithm = v.InferOutput<typeof HashAlgorithmSchema>

export const ListDomainsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListDomainsMaxResults = v.InferOutput<typeof ListDomainsMaxResultsSchema>

export const ListDomainsRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      ListDomainsMaxResultsSchema,
      v.pipe(v.any(), v.description(' The maximum number of results to return per page. ')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        ),
      ),
    ]),
  }),
)

export type ListDomainsRequest = v.InferOutput<typeof ListDomainsRequestSchema>

export const ListPackageVersionAssetsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListPackageVersionAssetsMaxResults = v.InferOutput<
  typeof ListPackageVersionAssetsMaxResultsSchema
>

export const ListPackageVersionAssetsRequestSchema = v.partial(v.object({}))

export type ListPackageVersionAssetsRequest = v.InferOutput<
  typeof ListPackageVersionAssetsRequestSchema
>

export const ListPackageVersionDependenciesRequestSchema = v.partial(v.object({}))

export type ListPackageVersionDependenciesRequest = v.InferOutput<
  typeof ListPackageVersionDependenciesRequestSchema
>

export const ListPackageVersionsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListPackageVersionsMaxResults = v.InferOutput<
  typeof ListPackageVersionsMaxResultsSchema
>

export const PackageVersionSortTypeSchema = v.literal('PUBLISHED_TIME')

export type PackageVersionSortType = v.InferOutput<typeof PackageVersionSortTypeSchema>

export const ListPackageVersionsRequestSchema = v.partial(v.object({}))

export type ListPackageVersionsRequest = v.InferOutput<typeof ListPackageVersionsRequestSchema>

export const ListPackagesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListPackagesMaxResults = v.InferOutput<typeof ListPackagesMaxResultsSchema>

export const ListPackagesRequestSchema = v.partial(v.object({}))

export type ListPackagesRequest = v.InferOutput<typeof ListPackagesRequestSchema>

export const ListRepositoriesInDomainMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListRepositoriesInDomainMaxResults = v.InferOutput<
  typeof ListRepositoriesInDomainMaxResultsSchema
>

export const ListRepositoriesInDomainRequestSchema = v.partial(v.object({}))

export type ListRepositoriesInDomainRequest = v.InferOutput<
  typeof ListRepositoriesInDomainRequestSchema
>

export const ListRepositoriesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListRepositoriesMaxResults = v.InferOutput<typeof ListRepositoriesMaxResultsSchema>

export const ListRepositoriesRequestSchema = v.partial(v.object({}))

export type ListRepositoriesRequest = v.InferOutput<typeof ListRepositoriesRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const SHA256Schema = v.pipe(v.string(), v.regex(/[0-9a-f]+/), v.codePoints(64))

export type SHA256 = v.InferOutput<typeof SHA256Schema>

export const PublishPackageVersionRequestSchema = v.object({
  assetContent: v.intersect([
    AssetSchema,
    v.pipe(v.any(), v.description('The content of the asset to publish.')),
  ]),
})

export type PublishPackageVersionRequest = v.InferOutput<typeof PublishPackageVersionRequestSchema>

export const PutDomainPermissionsPolicyRequestSchema = v.object({
  domain: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description(' The name of the domain on which to set the resource policy. ')),
  ]),
  domainOwner: v.optional(
    v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
        ),
      ),
    ]),
  ),
  policyRevision: v.optional(
    v.intersect([
      PolicyRevisionSchema,
      v.pipe(
        v.any(),
        v.description(
          " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
        ),
      ),
    ]),
  ),
  policyDocument: v.intersect([
    PolicyDocumentSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
      ),
    ),
  ]),
})

export type PutDomainPermissionsPolicyRequest = v.InferOutput<
  typeof PutDomainPermissionsPolicyRequestSchema
>

export const PutPackageOriginConfigurationRequestSchema = v.object({
  restrictions: v.intersect([
    PackageOriginRestrictionsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the <code>upstream</code> and <code>publish</code> package origin restrictions. The <code>upstream</code> restriction determines if new package versions can be ingested or retained from external connections or upstream repositories. The <code>publish</code> restriction determines if new package versions can be published directly to the repository.</p> <p>You must include both the desired <code>upstream</code> and <code>publish</code> restrictions.</p>',
      ),
    ),
  ]),
})

export type PutPackageOriginConfigurationRequest = v.InferOutput<
  typeof PutPackageOriginConfigurationRequestSchema
>

export const PutRepositoryPermissionsPolicyRequestSchema = v.object({
  policyRevision: v.optional(
    v.intersect([
      PolicyRevisionSchema,
      v.pipe(
        v.any(),
        v.description(
          " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
        ),
      ),
    ]),
  ),
  policyDocument: v.intersect([
    PolicyDocumentSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
      ),
    ),
  ]),
})

export type PutRepositoryPermissionsPolicyRequest = v.InferOutput<
  typeof PutRepositoryPermissionsPolicyRequestSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags you want to modify or add to the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.object({
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description('The tag key for each tag that you want to remove from the resource.'),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdatePackageVersionsStatusRequestSchema = v.object({
  versions: v.intersect([
    PackageVersionListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' An array of strings that specify the versions of the package with the statuses to update. ',
      ),
    ),
  ]),
  versionRevisions: v.optional(
    v.intersect([
      PackageVersionRevisionMapSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
        ),
      ),
    ]),
  ),
  expectedStatus: v.optional(
    v.intersect([
      PackageVersionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
        ),
      ),
    ]),
  ),
  targetStatus: v.intersect([
    PackageVersionStatusSchema,
    v.pipe(
      v.any(),
      v.description(' The status you want to change the package version status to. '),
    ),
  ]),
})

export type UpdatePackageVersionsStatusRequest = v.InferOutput<
  typeof UpdatePackageVersionsStatusRequestSchema
>

export const UpdateRepositoryRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description(' An updated repository description. ')),
    ]),
    upstreams: v.intersect([
      UpstreamRepositoryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
      ),
    ]),
  }),
)

export type UpdateRepositoryRequest = v.InferOutput<typeof UpdateRepositoryRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler =
  defineHandler({
    query: v.object({
      domain: v.pipe(
        v.string(),
        v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      repository: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      'external-connection': v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: AssociateExternalConnectionResultSchema,
  })

export const deleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler =
  defineHandler({
    query: v.object({
      domain: v.pipe(
        v.string(),
        v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      repository: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      'external-connection': v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DisassociateExternalConnectionResultSchema,
  })

export const postV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageHandler =
  defineHandler({
    query: v.object({
      domain: v.pipe(
        v.string(),
        v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      'source-repository': v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      'destination-repository': v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
      namespace: v.optional(
        v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.partial(
      v.object({
        versions: v.pipe(
          v.pipe(v.array(PackageVersionSchema), v.maxLength(100)),
          v.description(
            '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          ),
        ),
        versionRevisions: v.pipe(
          v.record(v.string(), PackageVersionRevisionSchema),
          v.description(
            '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          ),
        ),
        allowOverwrite: v.pipe(
          v.boolean(),
          v.description(
            ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
          ),
        ),
        includeFromUpstream: v.pipe(
          v.boolean(),
          v.description(
            ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          ),
        ),
      }),
    ),
    response: CopyPackageVersionsResultSchema,
  })

export const getV1DomainDomainHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeDomainResultSchema,
})

export const postV1DomainDomainHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      encryptionKey: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(1011)),
        v.description(
          '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
        ),
      ),
      tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description('One or more tag key-value pairs for the domain.'),
      ),
    }),
  ),
  response: CreateDomainResultSchema,
})

export const deleteV1DomainDomainHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteDomainResultSchema,
})

export const getV1RepositoryDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeRepositoryResultSchema,
})

export const putV1RepositoryDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.regex(/\P{C}*/u), v.maxCodePoints(1000)),
        v.description(' An updated repository description. '),
      ),
      upstreams: v.pipe(
        v.array(UpstreamRepositorySchema),
        v.description(
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
      ),
    }),
  ),
  response: UpdateRepositoryResultSchema,
})

export const postV1RepositoryDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.regex(/\P{C}*/u), v.maxCodePoints(1000)),
        v.description(' A description of the created repository. '),
      ),
      upstreams: v.pipe(
        v.array(UpstreamRepositorySchema),
        v.description(
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
      ),
      tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description('One or more tag key-value pairs for the repository.'),
      ),
    }),
  ),
  response: CreateRepositoryResultSchema,
})

export const deleteV1RepositoryDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteRepositoryResultSchema,
})

export const getV1DomainPermissionsPolicyDomainHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetDomainPermissionsPolicyResultSchema,
})

export const deleteV1DomainPermissionsPolicyDomainHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    'policy-revision': v.optional(
      v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(100)),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteDomainPermissionsPolicyResultSchema,
})

export const getV1PackageDomainRepositoryFormatPackageHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribePackageResultSchema,
})

export const postV1PackageDomainRepositoryFormatPackageHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    restrictions: v.pipe(
      v.partial(
        v.object({
          publish: v.intersect([
            AllowPublishSchema,
            v.pipe(
              v.any(),
              v.description(
                'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
              ),
            ),
          ]),
          upstream: v.intersect([
            AllowUpstreamSchema,
            v.pipe(
              v.any(),
              v.description(
                'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
      ),
    ),
  }),
  response: PutPackageOriginConfigurationResultSchema,
})

export const deleteV1PackageDomainRepositoryFormatPackageHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeletePackageResultSchema,
})

export const postV1PackageVersionsDeleteDomainRepositoryFormatPackageHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    versions: v.pipe(
      v.pipe(v.array(PackageVersionSchema), v.maxLength(100)),
      v.description(' An array of strings that specify the versions of the package to delete. '),
    ),
    expectedStatus: v.optional(
      v.pipe(
        v.picklist(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted']),
        v.description(' The expected status of the package version to delete. '),
      ),
    ),
  }),
  response: DeletePackageVersionsResultSchema,
})

export const deleteV1RepositoryPermissionsPoliciesDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    'policy-revision': v.optional(
      v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(100)),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteRepositoryPermissionsPolicyResultSchema,
})

export const getV1PackageVersionDomainRepositoryFormatPackageVersionHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    version: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribePackageVersionResultSchema,
})

export const postV1PackageVersionsDisposeDomainRepositoryFormatPackageHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    versions: v.pipe(
      v.pipe(v.array(PackageVersionSchema), v.maxLength(100)),
      v.description(' The versions of the package you want to dispose. '),
    ),
    versionRevisions: v.optional(
      v.pipe(
        v.record(v.string(), PackageVersionRevisionSchema),
        v.description(' The revisions of the package versions you want to dispose. '),
      ),
    ),
    expectedStatus: v.optional(
      v.pipe(
        v.picklist(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted']),
        v.description(' The expected status of the package version to dispose. '),
      ),
    ),
  }),
  response: DisposePackageVersionsResultSchema,
})

export const postV1AuthorizationTokenDomainHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 43200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(43200),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetAuthorizationTokenResultSchema,
})

export const getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetHandler =
  defineHandler({
    query: v.object({
      domain: v.pipe(
        v.string(),
        v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      repository: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
      namespace: v.optional(
        v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      version: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      asset: v.pipe(v.string(), v.regex(/\P{C}+/u), v.minCodePoints(1), v.maxCodePoints(255)),
      revision: v.optional(
        v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(50)),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetPackageVersionAssetResultSchema,
  })

export const getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    version: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetPackageVersionReadmeResultSchema,
})

export const getV1RepositoryEndpointDomainRepositoryFormatHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetRepositoryEndpointResultSchema,
})

export const getV1RepositoryPermissionsPolicyDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetRepositoryPermissionsPolicyResultSchema,
})

export const putV1RepositoryPermissionsPolicyDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    policyRevision: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
        ),
      ),
    ),
    policyDocument: v.pipe(
      v.pipe(v.string(), v.regex(/[\P{C}\s]+/u), v.minCodePoints(1), v.maxCodePoints(7168)),
      v.description(
        ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
      ),
    ),
  }),
  response: PutRepositoryPermissionsPolicyResultSchema,
})

export const postV1DomainsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description(' The maximum number of results to return per page. '),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        ),
      ),
    }),
  ),
  response: ListDomainsResultSchema,
})

export const postV1PackageVersionAssetsDomainRepositoryFormatPackageVersionHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    version: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    'max-results': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    'next-token': v.optional(
      v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(2000)),
    ),
    maxResults: v.optional(v.string()),
    nextToken: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListPackageVersionAssetsResultSchema,
})

export const postV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionHandler =
  defineHandler({
    query: v.object({
      domain: v.pipe(
        v.string(),
        v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      repository: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
      namespace: v.optional(
        v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      version: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      'next-token': v.optional(
        v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(2000)),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ListPackageVersionDependenciesResultSchema,
  })

export const postV1PackageVersionsDomainRepositoryFormatPackageHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    status: v.optional(
      v.picklist(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted']),
    ),
    sortBy: v.optional(v.literal('PUBLISHED_TIME')),
    'max-results': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    'next-token': v.optional(
      v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(2000)),
    ),
    originType: v.optional(v.picklist(['INTERNAL', 'EXTERNAL', 'UNKNOWN'])),
    maxResults: v.optional(v.string()),
    nextToken: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListPackageVersionsResultSchema,
})

export const postV1PackagesDomainRepositoryHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.optional(v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic'])),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    'package-prefix': v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    'max-results': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    'next-token': v.optional(
      v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(2000)),
    ),
    publish: v.optional(v.picklist(['ALLOW', 'BLOCK'])),
    upstream: v.optional(v.picklist(['ALLOW', 'BLOCK'])),
    maxResults: v.optional(v.string()),
    nextToken: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListPackagesResultSchema,
})

export const postV1RepositoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      'repository-prefix': v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'next-token': v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(2000)),
      maxResults: v.string(),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRepositoriesResultSchema,
})

export const postV1DomainRepositoriesDomainHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    'administrator-account': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    'repository-prefix': v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
    ),
    'max-results': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    'next-token': v.optional(
      v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(2000)),
    ),
    maxResults: v.optional(v.string()),
    nextToken: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRepositoriesInDomainResultSchema,
})

export const postV1TagsResourceArnHandler = defineHandler({
  query: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(1011)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResultSchema,
})

export const postV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256Handler =
  defineHandler({
    query: v.object({
      domain: v.pipe(
        v.string(),
        v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      repository: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
      namespace: v.optional(
        v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      version: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      asset: v.pipe(v.string(), v.regex(/\P{C}+/u), v.minCodePoints(1), v.maxCodePoints(255)),
      unfinished: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
    header: v.object({
      'x-amz-content-sha256': v.pipe(v.string(), v.regex(/[0-9a-f]+/), v.codePoints(64)),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
    }),
    json: v.object({
      assetContent: v.pipe(v.string(), v.description('The content of the asset to publish.')),
    }),
    response: PublishPackageVersionResultSchema,
  })

export const putV1DomainPermissionsPolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    domain: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      v.description(' The name of the domain on which to set the resource policy. '),
    ),
    domainOwner: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12)),
        v.description(
          ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
        ),
      ),
    ),
    policyRevision: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
        ),
      ),
    ),
    policyDocument: v.pipe(
      v.pipe(v.string(), v.regex(/[\P{C}\s]+/u), v.minCodePoints(1), v.maxCodePoints(7168)),
      v.description(
        ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
      ),
    ),
  }),
  response: PutDomainPermissionsPolicyResultSchema,
})

export const postV1TagResourceArnHandler = defineHandler({
  query: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(1011)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
      v.description('The tags you want to modify or add to the resource.'),
    ),
  }),
  response: TagResourceResultSchema,
})

export const postV1UntagResourceArnHandler = defineHandler({
  query: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(1011)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tagKeys: v.pipe(
      v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
      v.description('The tag key for each tag that you want to remove from the resource.'),
    ),
  }),
  response: UntagResourceResultSchema,
})

export const postV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageHandler = defineHandler({
  query: v.object({
    domain: v.pipe(
      v.string(),
      v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
    repository: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
    format: v.picklist(['npm', 'pypi', 'maven', 'nuget', 'generic']),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    package: v.pipe(v.string(), v.regex(/[^#\/\s]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    versions: v.pipe(
      v.pipe(v.array(PackageVersionSchema), v.maxLength(100)),
      v.description(
        ' An array of strings that specify the versions of the package with the statuses to update. ',
      ),
    ),
    versionRevisions: v.optional(
      v.pipe(
        v.record(v.string(), PackageVersionRevisionSchema),
        v.description(
          ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
        ),
      ),
    ),
    expectedStatus: v.optional(
      v.pipe(
        v.picklist(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted']),
        v.description(
          " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
        ),
      ),
    ),
    targetStatus: v.pipe(
      v.picklist(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted']),
      v.description(' The status you want to change the package version status to. '),
    ),
  }),
  response: UpdatePackageVersionsStatusResultSchema,
})
