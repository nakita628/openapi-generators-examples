import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RepositoryNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RepositoryName = typeof RepositoryNameSchema.infer

export const AccountIdSchema = type('string')
  .and(/[0-9]{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const DomainNameSchema = type('string')
  .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const ArnSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type Arn = typeof ArnSchema.infer

export const DescriptionSchema = type('string')
  .and(/\P{C}*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Description = typeof DescriptionSchema.infer

export const UpstreamRepositoryInfoSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(' The name of an upstream repository. '),
  ),
}).describe(' Information about an upstream repository. ')

export type UpstreamRepositoryInfo = typeof UpstreamRepositoryInfoSchema.infer

export const UpstreamRepositoryInfoListSchema = type(UpstreamRepositoryInfoSchema).array()

export type UpstreamRepositoryInfoList = typeof UpstreamRepositoryInfoListSchema.infer

export const ExternalConnectionNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ExternalConnectionName = typeof ExternalConnectionNameSchema.infer

export const PackageFormatSchema = type("'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'")

export type PackageFormat = typeof PackageFormatSchema.infer

export const ExternalConnectionStatusSchema = type("'Available'")

export type ExternalConnectionStatus = typeof ExternalConnectionStatusSchema.infer

export const RepositoryExternalConnectionInfoSchema = type({
  'externalConnectionName?': type(ExternalConnectionNameSchema).and(
    type('unknown').describe(' The name of the external connection associated with a repository. '),
  ),
  'packageFormat?': type(PackageFormatSchema).and(
    type('unknown').describe(
      "<p> The package format associated with a repository's external connection. The valid package formats are: </p> <ul> <li> <p> <code>npm</code>: A Node Package Manager (npm) package. </p> </li> <li> <p> <code>pypi</code>: A Python Package Index (PyPI) package. </p> </li> <li> <p> <code>maven</code>: A Maven package that contains compiled code in a distributable format, such as a JAR file. </p> </li> <li> <p> <code>nuget</code>: A NuGet package. </p> </li> </ul>",
    ),
  ),
  'status?': type(ExternalConnectionStatusSchema).and(
    type('unknown').describe(
      ' The status of the external connection of a repository. There is one valid value, <code>Available</code>. ',
    ),
  ),
}).describe(' Contains information about the external connection of a repository. ')

export type RepositoryExternalConnectionInfo = typeof RepositoryExternalConnectionInfoSchema.infer

export const RepositoryExternalConnectionInfoListSchema = type(
  RepositoryExternalConnectionInfoSchema,
).array()

export type RepositoryExternalConnectionInfoList =
  typeof RepositoryExternalConnectionInfoListSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const RepositoryDescriptionSchema = type({
  'name?': type(RepositoryNameSchema).and(
    type('unknown').describe(' The name of the repository. '),
  ),
  'administratorAccount?': type(AccountIdSchema).and(
    type('unknown').describe(
      ' The 12-digit account number of the Amazon Web Services account that manages the repository. ',
    ),
  ),
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe(' The name of the domain that contains the repository. '),
  ),
  'domainOwner?': type(AccountIdSchema).and(
    type('unknown').describe(
      ' The 12-digit account number of the Amazon Web Services account that owns the domain that contains the repository. It does not include dashes or spaces. ',
    ),
  ),
  'arn?': type(ArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the repository. '),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' A text description of the repository. '),
  ),
  'upstreams?': type(UpstreamRepositoryInfoListSchema).and(
    type('unknown').describe(
      ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
    ),
  ),
  'externalConnections?': type(RepositoryExternalConnectionInfoListSchema).and(
    type('unknown').describe(' An array of external connections associated with the repository. '),
  ),
  'createdTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that represents the date and time the repository was created.',
    ),
  ),
}).describe(
  ' The details of a repository stored in CodeArtifact. A CodeArtifact repository contains a set of package versions, each of which maps to a set of assets. Repositories are polyglot—a single repository can contain packages of any supported type. Each repository exposes endpoints for fetching and publishing packages using tools like the <code>npm</code> CLI, the Maven CLI (<code>mvn</code>), and <code>pip</code>. You can create up to 100 repositories per Amazon Web Services account. ',
)

export type RepositoryDescription = typeof RepositoryDescriptionSchema.infer

export const AssociateExternalConnectionResultSchema = type({
  'repository?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      ' Information about the connected repository after processing the request. ',
    ),
  ),
})

export type AssociateExternalConnectionResult = typeof AssociateExternalConnectionResultSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const PackageVersionStatusSchema = type(
  "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
)

export type PackageVersionStatus = typeof PackageVersionStatusSchema.infer

export const SuccessfulPackageVersionInfoSchema = type({
  'revision?': type(StringSchema).and(
    type('unknown').describe(' The revision of a package version. '),
  ),
  'status?': type(PackageVersionStatusSchema).and(
    type('unknown').describe(' The status of a package version. '),
  ),
}).describe(' Contains the revision and status of a package version. ')

export type SuccessfulPackageVersionInfo = typeof SuccessfulPackageVersionInfoSchema.infer

export const SuccessfulPackageVersionInfoMapSchema = type({
  '[string]': SuccessfulPackageVersionInfoSchema,
})

export type SuccessfulPackageVersionInfoMap = typeof SuccessfulPackageVersionInfoMapSchema.infer

export const PackageVersionErrorCodeSchema = type(
  "'ALREADY_EXISTS' | 'MISMATCHED_REVISION' | 'MISMATCHED_STATUS' | 'NOT_ALLOWED' | 'NOT_FOUND' | 'SKIPPED'",
)

export type PackageVersionErrorCode = typeof PackageVersionErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const PackageVersionErrorSchema = type({
  'errorCode?': type(PackageVersionErrorCodeSchema).and(
    type('unknown').describe(
      '<p> The error code associated with the error. Valid error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(' The error message associated with the error. '),
  ),
}).describe('l An error associated with package. ')

export type PackageVersionError = typeof PackageVersionErrorSchema.infer

export const PackageVersionErrorMapSchema = type({ '[string]': PackageVersionErrorSchema })

export type PackageVersionErrorMap = typeof PackageVersionErrorMapSchema.infer

export const CopyPackageVersionsResultSchema = type({
  'successfulVersions?': type(SuccessfulPackageVersionInfoMapSchema).and(
    type('unknown').describe(
      ' A list of the package versions that were successfully copied to your repository. ',
    ),
  ),
  'failedVersions?': type(PackageVersionErrorMapSchema).and(
    type('unknown').describe(
      '<p> A map of package versions that failed to copy and their error codes. The possible error codes are in the <code>PackageVersionError</code> data type. They are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
    ),
  ),
})

export type CopyPackageVersionsResult = typeof CopyPackageVersionsResultSchema.infer

export const PackageVersionSchema = type('string')
  .and(/[^#\/\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PackageVersion = typeof PackageVersionSchema.infer

export const PackageVersionRevisionSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type PackageVersionRevision = typeof PackageVersionRevisionSchema.infer

export const DomainStatusSchema = type("'Active' | 'Deleted'")

export type DomainStatus = typeof DomainStatusSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const DomainDescriptionSchema = type({
  'name?': type(DomainNameSchema).and(type('unknown').describe(' The name of the domain. ')),
  'owner?': type(AccountIdSchema).and(
    type('unknown').describe(' The Amazon Web Services account ID that owns the domain. '),
  ),
  'arn?': type(ArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the domain. '),
  ),
  'status?': type(DomainStatusSchema).and(
    type('unknown').describe(' The current status of a domain. '),
  ),
  'createdTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' A timestamp that represents the date and time the domain was created. ',
    ),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe(
      ' The ARN of an Key Management Service (KMS) key associated with a domain. ',
    ),
  ),
  'repositoryCount?': type(IntegerSchema).and(
    type('unknown').describe(' The number of repositories in the domain. '),
  ),
  'assetSizeBytes?': type(LongSchema).and(
    type('unknown').describe(' The total size of all assets in the domain. '),
  ),
  's3BucketArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon S3 bucket that is used to store package assets in the domain.',
    ),
  ),
}).describe(
  ' Information about a domain. A domain is a container for repositories. When you create a domain, it is empty until you add one or more repositories. ',
)

export type DomainDescription = typeof DomainDescriptionSchema.infer

export const CreateDomainResultSchema = type({
  'domain?': type(DomainDescriptionSchema).and(
    type('unknown').describe(
      ' Contains information about the created domain after processing the request. ',
    ),
  ),
})

export type CreateDomainResult = typeof CreateDomainResultSchema.infer

export const TagKeySchema = type('string')
  .and(/\P{C}+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/\P{C}*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
  value: type(TagValueSchema).and(type('unknown').describe('The tag value.')),
}).describe(
  'A tag is a key-value pair that can be used to manage, search for, or filter resources in CodeArtifact.',
)

export type Tag = typeof TagSchema.infer

export const CreateRepositoryResultSchema = type({
  'repository?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      ' Information about the created repository after processing the request. ',
    ),
  ),
})

export type CreateRepositoryResult = typeof CreateRepositoryResultSchema.infer

export const UpstreamRepositorySchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(' The name of an upstream repository. '),
  ),
}).describe(
  ' Information about an upstream repository. A list of <code>UpstreamRepository</code> objects is an input parameter to <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_CreateRepository.html">CreateRepository</a> and <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdateRepository.html">UpdateRepository</a>. ',
)

export type UpstreamRepository = typeof UpstreamRepositorySchema.infer

export const DeleteDomainResultSchema = type({
  'domain?': type(DomainDescriptionSchema).and(
    type('unknown').describe(
      ' Contains information about the deleted domain after processing the request. ',
    ),
  ),
})

export type DeleteDomainResult = typeof DeleteDomainResultSchema.infer

export const PolicyRevisionSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PolicyRevision = typeof PolicyRevisionSchema.infer

export const PolicyDocumentSchema = type('string')
  .and(/[\P{C}\s]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 7168 || ctx.mustBe('at most 7168 characters'))

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const ResourcePolicySchema = type({
  'resourceArn?': type(ArnSchema).and(
    type('unknown').describe(' The ARN of the resource associated with the resource policy '),
  ),
  'revision?': type(PolicyRevisionSchema).and(
    type('unknown').describe(' The current revision of the resource policy. '),
  ),
  'document?': type(PolicyDocumentSchema).and(
    type('unknown').describe(' The resource policy formatted in JSON. '),
  ),
}).describe(
  ' An CodeArtifact resource policy that contains a resource ARN, document details, and a revision. ',
)

export type ResourcePolicy = typeof ResourcePolicySchema.infer

export const DeleteDomainPermissionsPolicyResultSchema = type({
  'policy?': type(ResourcePolicySchema).and(
    type('unknown').describe(
      ' Information about the deleted resource policy after processing the request. ',
    ),
  ),
})

export type DeleteDomainPermissionsPolicyResult =
  typeof DeleteDomainPermissionsPolicyResultSchema.infer

export const PackageNamespaceSchema = type('string')
  .and(/[^#\/\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PackageNamespace = typeof PackageNamespaceSchema.infer

export const PackageNameSchema = type('string')
  .and(/[^#\/\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PackageName = typeof PackageNameSchema.infer

export const AllowPublishSchema = type("'ALLOW' | 'BLOCK'")

export type AllowPublish = typeof AllowPublishSchema.infer

export const AllowUpstreamSchema = type("'ALLOW' | 'BLOCK'")

export type AllowUpstream = typeof AllowUpstreamSchema.infer

export const PackageOriginRestrictionsSchema = type({
  publish: type(AllowPublishSchema).and(
    type('unknown').describe(
      'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
    ),
  ),
  upstream: type(AllowUpstreamSchema).and(
    type('unknown').describe(
      'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
    ),
  ),
}).describe(
  'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
)

export type PackageOriginRestrictions = typeof PackageOriginRestrictionsSchema.infer

export const PackageOriginConfigurationSchema = type({
  'restrictions?': type(PackageOriginRestrictionsSchema).and(
    type('unknown').describe(
      'A <code>PackageOriginRestrictions</code> object that contains information about the upstream and publish package origin configuration for the package.',
    ),
  ),
}).describe('Details about the package origin configuration of a package.')

export type PackageOriginConfiguration = typeof PackageOriginConfigurationSchema.infer

export const PackageSummarySchema = type({
  'format?': type(PackageFormatSchema).and(
    type('unknown').describe(' The format of the package. '),
  ),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
    ),
  ),
  'package?': type(PackageNameSchema).and(type('unknown').describe(' The name of the package. ')),
  'originConfiguration?': type(PackageOriginConfigurationSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the upstream and publish package origin restrictions.',
    ),
  ),
}).describe(' Details about a package, including its format, namespace, and name. ')

export type PackageSummary = typeof PackageSummarySchema.infer

export const DeletePackageResultSchema = type({ 'deletedPackage?': PackageSummarySchema })

export type DeletePackageResult = typeof DeletePackageResultSchema.infer

export const DeletePackageVersionsResultSchema = type({
  'successfulVersions?': type(SuccessfulPackageVersionInfoMapSchema).and(
    type('unknown').describe(
      ' A list of the package versions that were successfully deleted. The status of every successful version will be <code>Deleted</code>. ',
    ),
  ),
  'failedVersions?': type(PackageVersionErrorMapSchema).and(
    type('unknown').describe(
      '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the deleted package that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
    ),
  ),
})

export type DeletePackageVersionsResult = typeof DeletePackageVersionsResultSchema.infer

export const DeleteRepositoryResultSchema = type({
  'repository?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      ' Information about the deleted repository after processing the request. ',
    ),
  ),
})

export type DeleteRepositoryResult = typeof DeleteRepositoryResultSchema.infer

export const DeleteRepositoryPermissionsPolicyResultSchema = type({
  'policy?': type(ResourcePolicySchema).and(
    type('unknown').describe(
      ' Information about the deleted policy after processing the request. ',
    ),
  ),
})

export type DeleteRepositoryPermissionsPolicyResult =
  typeof DeleteRepositoryPermissionsPolicyResultSchema.infer

export const DescribeDomainResultSchema = type({ 'domain?': DomainDescriptionSchema })

export type DescribeDomainResult = typeof DescribeDomainResultSchema.infer

export const PackageDescriptionSchema = type({
  'format?': type(PackageFormatSchema).and(
    type('unknown').describe('A format that specifies the type of the package.'),
  ),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
    ),
  ),
  'name?': type(PackageNameSchema).and(type('unknown').describe('The name of the package.')),
  'originConfiguration?': type(PackageOriginConfigurationSchema).and(
    type('unknown').describe('The package origin configuration for the package.'),
  ),
}).describe('Details about a package.')

export type PackageDescription = typeof PackageDescriptionSchema.infer

export const DescribePackageResultSchema = type({
  package: type(PackageDescriptionSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDescription.html">PackageDescription</a> object that contains information about the requested package.',
    ),
  ),
})

export type DescribePackageResult = typeof DescribePackageResultSchema.infer

export const String255Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type String255 = typeof String255Schema.infer

export const LicenseInfoSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe(' Name of the license. ')),
  'url?': type(StringSchema).and(type('unknown').describe(' The URL for license data. ')),
}).describe(' Details of the license data. ')

export type LicenseInfo = typeof LicenseInfoSchema.infer

export const LicenseInfoListSchema = type(LicenseInfoSchema).array()

export type LicenseInfoList = typeof LicenseInfoListSchema.infer

export const DomainEntryPointSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that a package was originally published to.',
    ),
  ),
  'externalConnectionName?': type(ExternalConnectionNameSchema).and(
    type('unknown').describe(
      'The name of the external connection that a package was ingested from.',
    ),
  ),
}).describe(
  'Information about how a package originally entered the CodeArtifact domain. For packages published directly to CodeArtifact, the entry point is the repository it was published to. For packages ingested from an external repository, the entry point is the external connection that it was ingested from. An external connection is a CodeArtifact repository that is connected to an external repository such as the npm registry or NuGet gallery.',
)

export type DomainEntryPoint = typeof DomainEntryPointSchema.infer

export const PackageVersionOriginTypeSchema = type("'INTERNAL' | 'EXTERNAL' | 'UNKNOWN'")

export type PackageVersionOriginType = typeof PackageVersionOriginTypeSchema.infer

export const PackageVersionOriginSchema = type({
  'domainEntryPoint?': type(DomainEntryPointSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainEntryPoint.html">DomainEntryPoint</a> object that contains information about from which repository or external connection the package version was added to the domain.',
    ),
  ),
  'originType?': type(PackageVersionOriginTypeSchema).and(
    type('unknown').describe(
      'Describes how the package version was originally added to the domain. An <code>INTERNAL</code> origin type means the package version was published directly to a repository in the domain. An <code>EXTERNAL</code> origin type means the package version was ingested from an external connection.',
    ),
  ),
}).describe('Information about how a package version was added to a repository.')

export type PackageVersionOrigin = typeof PackageVersionOriginSchema.infer

export const PackageVersionDescriptionSchema = type({
  'format?': type(PackageFormatSchema).and(
    type('unknown').describe(' The format of the package version. '),
  ),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package version. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
    ),
  ),
  'packageName?': type(PackageNameSchema).and(
    type('unknown').describe(' The name of the requested package. '),
  ),
  'displayName?': type(String255Schema).and(
    type('unknown').describe(
      " The name of the package that is displayed. The <code>displayName</code> varies depending on the package version's format. For example, if an npm package is named <code>ui</code>, is in the namespace <code>vue</code>, and has the format <code>npm</code>, then the <code>displayName</code> is <code>@vue/ui</code>. ",
    ),
  ),
  'version?': type(PackageVersionSchema).and(
    type('unknown').describe(' The version of the package. '),
  ),
  'summary?': type(StringSchema).and(
    type('unknown').describe(
      " A summary of the package version. The summary is extracted from the package. The information in and detail level of the summary depends on the package version's format. ",
    ),
  ),
  'homePage?': type(StringSchema).and(
    type('unknown').describe(' The homepage associated with the package. '),
  ),
  'sourceCodeRepository?': type(StringSchema).and(
    type('unknown').describe(
      ' The repository for the source code in the package version, or the source code used to build it. ',
    ),
  ),
  'publishedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' A timestamp that contains the date and time the package version was published. ',
    ),
  ),
  'licenses?': type(LicenseInfoListSchema).and(
    type('unknown').describe(' Information about licenses associated with the package version. '),
  ),
  'revision?': type(PackageVersionRevisionSchema).and(
    type('unknown').describe(' The revision of the package version. '),
  ),
  'status?': type(PackageVersionStatusSchema).and(
    type('unknown').describe(' A string that contains the status of the package version. '),
  ),
  'origin?': type(PackageVersionOriginSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
    ),
  ),
}).describe(' Details about a package version. ')

export type PackageVersionDescription = typeof PackageVersionDescriptionSchema.infer

export const DescribePackageVersionResultSchema = type({
  packageVersion: type(PackageVersionDescriptionSchema).and(
    type('unknown').describe(
      ' A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionDescription.html">PackageVersionDescription</a> object that contains information about the requested package version. ',
    ),
  ),
})

export type DescribePackageVersionResult = typeof DescribePackageVersionResultSchema.infer

export const DescribeRepositoryResultSchema = type({
  'repository?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      ' A <code>RepositoryDescription</code> object that contains the requested repository information. ',
    ),
  ),
})

export type DescribeRepositoryResult = typeof DescribeRepositoryResultSchema.infer

export const DisassociateExternalConnectionResultSchema = type({
  'repository?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(' The repository associated with the removed external connection. '),
  ),
})

export type DisassociateExternalConnectionResult =
  typeof DisassociateExternalConnectionResultSchema.infer

export const DisposePackageVersionsResultSchema = type({
  'successfulVersions?': type(SuccessfulPackageVersionInfoMapSchema).and(
    type('unknown').describe(' A list of the package versions that were successfully disposed. '),
  ),
  'failedVersions?': type(PackageVersionErrorMapSchema).and(
    type('unknown').describe(
      '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the disposed package versions that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
    ),
  ),
})

export type DisposePackageVersionsResult = typeof DisposePackageVersionsResultSchema.infer

export const GetAuthorizationTokenResultSchema = type({
  'authorizationToken?': type(StringSchema).and(
    type('unknown').describe(' The returned authentication token. '),
  ),
  'expiration?': type(TimestampSchema).and(
    type('unknown').describe(
      ' A timestamp that specifies the date and time the authorization token expires. ',
    ),
  ),
})

export type GetAuthorizationTokenResult = typeof GetAuthorizationTokenResultSchema.infer

export const GetDomainPermissionsPolicyResultSchema = type({
  'policy?': type(ResourcePolicySchema).and(
    type('unknown').describe(' The returned resource policy. '),
  ),
})

export type GetDomainPermissionsPolicyResult = typeof GetDomainPermissionsPolicyResultSchema.infer

export const AssetSchema = type('string')

export type Asset = typeof AssetSchema.infer

export const GetPackageVersionAssetResultSchema = type({
  'asset?': type(AssetSchema).and(
    type('unknown').describe(' The binary file, or asset, that is downloaded.'),
  ),
})

export type GetPackageVersionAssetResult = typeof GetPackageVersionAssetResultSchema.infer

export const GetPackageVersionReadmeResultSchema = type({
  'format?': type(PackageFormatSchema).and(
    type('unknown').describe(' The format of the package with the requested readme file. '),
  ),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package version with the requested readme file. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
    ),
  ),
  'package?': type(PackageNameSchema).and(
    type('unknown').describe(' The name of the package that contains the returned readme file. '),
  ),
  'version?': type(PackageVersionSchema).and(
    type('unknown').describe(' The version of the package with the requested readme file. '),
  ),
  'versionRevision?': type(PackageVersionRevisionSchema).and(
    type('unknown').describe(' The current revision associated with the package version. '),
  ),
  'readme?': type(StringSchema).and(
    type('unknown').describe(' The text of the returned readme file. '),
  ),
})

export type GetPackageVersionReadmeResult = typeof GetPackageVersionReadmeResultSchema.infer

export const GetRepositoryEndpointResultSchema = type({
  'repositoryEndpoint?': type(StringSchema).and(
    type('unknown').describe(' A string that specifies the URL of the returned endpoint. '),
  ),
})

export type GetRepositoryEndpointResult = typeof GetRepositoryEndpointResultSchema.infer

export const GetRepositoryPermissionsPolicyResultSchema = type({
  'policy?': type(ResourcePolicySchema).and(
    type('unknown').describe(' The returned resource policy. '),
  ),
})

export type GetRepositoryPermissionsPolicyResult =
  typeof GetRepositoryPermissionsPolicyResultSchema.infer

export const DomainSummarySchema = type({
  'name?': type(DomainNameSchema).and(type('unknown').describe(' The name of the domain. ')),
  'owner?': type(AccountIdSchema).and(
    type('unknown').describe(
      ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
    ),
  ),
  'arn?': type(ArnSchema).and(type('unknown').describe(' The ARN of the domain. ')),
  'status?': type(DomainStatusSchema).and(
    type('unknown').describe(' A string that contains the status of the domain. '),
  ),
  'createdTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' A timestamp that contains the date and time the domain was created. ',
    ),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe(' The key used to encrypt the domain. '),
  ),
}).describe(
  ' Information about a domain, including its name, Amazon Resource Name (ARN), and status. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListDomains.html">ListDomains</a> operation returns a list of <code>DomainSummary</code> objects. ',
)

export type DomainSummary = typeof DomainSummarySchema.infer

export const DomainSummaryListSchema = type(DomainSummarySchema).array()

export type DomainSummaryList = typeof DomainSummaryListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListDomainsResultSchema = type({
  'domains?': type(DomainSummaryListSchema).and(
    type('unknown').describe(
      ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainSummary.html">DomainSummary</a> objects. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
    ),
  ),
})

export type ListDomainsResult = typeof ListDomainsResultSchema.infer

export const AssetNameSchema = type('string')
  .and(/\P{C}+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AssetName = typeof AssetNameSchema.infer

export const LongOptionalSchema = type('number.integer')

export type LongOptional = typeof LongOptionalSchema.infer

export const HashValueSchema = type('string')
  .and(/[0-9a-f]+/)
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type HashValue = typeof HashValueSchema.infer

export const AssetHashesSchema = type({ '[string]': HashValueSchema })

export type AssetHashes = typeof AssetHashesSchema.infer

export const AssetSummarySchema = type({
  name: type(AssetNameSchema).and(type('unknown').describe(' The name of the asset. ')),
  'size?': type(LongOptionalSchema).and(type('unknown').describe(' The size of the asset. ')),
  'hashes?': type(AssetHashesSchema).and(type('unknown').describe(' The hashes of the asset. ')),
}).describe(' Contains details about a package version asset. ')

export type AssetSummary = typeof AssetSummarySchema.infer

export const AssetSummaryListSchema = type(AssetSummarySchema).array()

export type AssetSummaryList = typeof AssetSummaryListSchema.infer

export const ListPackageVersionAssetsResultSchema = type({
  'format?': type(PackageFormatSchema).and(
    type('unknown').describe(
      ' The format of the package that contains the requested package version assets. ',
    ),
  ),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package version that contains the requested package version assets. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
    ),
  ),
  'package?': type(PackageNameSchema).and(
    type('unknown').describe(
      ' The name of the package that contains the requested package version assets. ',
    ),
  ),
  'version?': type(PackageVersionSchema).and(
    type('unknown').describe(' The version of the package associated with the requested assets. '),
  ),
  'versionRevision?': type(PackageVersionRevisionSchema).and(
    type('unknown').describe(' The current revision associated with the package version. '),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' If there are additional results, this is the token for the next set of results. ',
    ),
  ),
  'assets?': type(AssetSummaryListSchema).and(
    type('unknown').describe(
      ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> objects. ',
    ),
  ),
})

export type ListPackageVersionAssetsResult = typeof ListPackageVersionAssetsResultSchema.infer

export const PackageDependencySchema = type({
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package that this package depends on. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
    ),
  ),
  'package?': type(PackageNameSchema).and(
    type('unknown').describe(' The name of the package that this package depends on. '),
  ),
  'dependencyType?': type(StringSchema).and(
    type('unknown').describe(
      "<p> The type of a package dependency. The possible values depend on the package type.</p> <ul> <li> <p>npm: <code>regular</code>, <code>dev</code>, <code>peer</code>, <code>optional</code> </p> </li> <li> <p>maven: <code>optional</code>, <code>parent</code>, <code>compile</code>, <code>runtime</code>, <code>test</code>, <code>system</code>, <code>provided</code>.</p> <note> <p>Note that <code>parent</code> is not a regular Maven dependency type; instead this is extracted from the <code>&lt;parent&gt;</code> element if one is defined in the package version's POM file.</p> </note> </li> <li> <p>nuget: The <code>dependencyType</code> field is never set for NuGet packages.</p> </li> <li> <p>pypi: <code>Requires-Dist</code> </p> </li> </ul>",
    ),
  ),
  'versionRequirement?': type(StringSchema).and(
    type('unknown').describe(
      ' The required version, or version range, of the package that this package depends on. The version format is specific to the package type. For example, the following are possible valid required versions: <code>1.2.3</code>, <code>^2.3.4</code>, or <code>4.x</code>. ',
    ),
  ),
}).describe(' Details about a package dependency. ')

export type PackageDependency = typeof PackageDependencySchema.infer

export const PackageDependencyListSchema = type(PackageDependencySchema).array()

export type PackageDependencyList = typeof PackageDependencyListSchema.infer

export const ListPackageVersionDependenciesResultSchema = type({
  'format?': type(PackageFormatSchema).and(
    type('unknown').describe(
      ' A format that specifies the type of the package that contains the returned dependencies. ',
    ),
  ),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package version that contains the returned dependencies. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
    ),
  ),
  'package?': type(PackageNameSchema).and(
    type('unknown').describe(
      ' The name of the package that contains the returned package versions dependencies. ',
    ),
  ),
  'version?': type(PackageVersionSchema).and(
    type('unknown').describe(' The version of the package that is specified in the request. '),
  ),
  'versionRevision?': type(PackageVersionRevisionSchema).and(
    type('unknown').describe(' The current revision associated with the package version. '),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
    ),
  ),
  'dependencies?': type(PackageDependencyListSchema).and(
    type('unknown').describe(
      ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDependency.html">PackageDependency</a> objects. ',
    ),
  ),
})

export type ListPackageVersionDependenciesResult =
  typeof ListPackageVersionDependenciesResultSchema.infer

export const PackageVersionSummarySchema = type({
  version: type(PackageVersionSchema).and(
    type('unknown').describe(' Information about a package version. '),
  ),
  'revision?': type(PackageVersionRevisionSchema).and(
    type('unknown').describe(' The revision associated with a package version. '),
  ),
  status: type(PackageVersionStatusSchema).and(
    type('unknown').describe(
      ' A string that contains the status of the package version. It can be one of the following: ',
    ),
  ),
  'origin?': type(PackageVersionOriginSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
    ),
  ),
}).describe(
  ' Details about a package version, including its status, version, and revision. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a> operation returns a list of <code>PackageVersionSummary</code> objects. ',
)

export type PackageVersionSummary = typeof PackageVersionSummarySchema.infer

export const PackageVersionSummaryListSchema = type(PackageVersionSummarySchema).array()

export type PackageVersionSummaryList = typeof PackageVersionSummaryListSchema.infer

export const ListPackageVersionsResultSchema = type({
  'defaultDisplayVersion?': type(PackageVersionSchema).and(
    type('unknown').describe(
      "<p> The default package version to display. This depends on the package format: </p> <ul> <li> <p> For Maven and PyPI packages, it's the most recently published package version. </p> </li> <li> <p> For npm packages, it's the version referenced by the <code>latest</code> tag. If the <code>latest</code> tag is not set, it's the most recently published package version. </p> </li> </ul>",
    ),
  ),
  'format?': type(PackageFormatSchema).and(type('unknown').describe(' A format of the package. ')),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe(
      '<p>The namespace of the package that contains the requested package versions. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
    ),
  ),
  'package?': type(PackageNameSchema).and(type('unknown').describe(' The name of the package. ')),
  'versions?': type(PackageVersionSummaryListSchema).and(
    type('unknown').describe(
      ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionSummary.html">PackageVersionSummary</a> objects. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' If there are additional results, this is the token for the next set of results. ',
    ),
  ),
})

export type ListPackageVersionsResult = typeof ListPackageVersionsResultSchema.infer

export const PackageSummaryListSchema = type(PackageSummarySchema).array()

export type PackageSummaryList = typeof PackageSummaryListSchema.infer

export const ListPackagesResultSchema = type({
  'packages?': type(PackageSummaryListSchema).and(
    type('unknown').describe(
      ' The list of returned <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageSummary.html">PackageSummary</a> objects. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' If there are additional results, this is the token for the next set of results. ',
    ),
  ),
})

export type ListPackagesResult = typeof ListPackagesResultSchema.infer

export const RepositorySummarySchema = type({
  'name?': type(RepositoryNameSchema).and(
    type('unknown').describe(' The name of the repository. '),
  ),
  'administratorAccount?': type(AccountIdSchema).and(
    type('unknown').describe(' The Amazon Web Services account ID that manages the repository. '),
  ),
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe(' The name of the domain that contains the repository. '),
  ),
  'domainOwner?': type(AccountIdSchema).and(
    type('unknown').describe(
      ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
    ),
  ),
  'arn?': type(ArnSchema).and(type('unknown').describe(' The ARN of the repository. ')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description of the repository. '),
  ),
  'createdTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that represents the date and time the repository was created.',
    ),
  ),
}).describe(
  ' Details about a repository, including its Amazon Resource Name (ARN), description, and domain information. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListRepositories.html">ListRepositories</a> operation returns a list of <code>RepositorySummary</code> objects. ',
)

export type RepositorySummary = typeof RepositorySummarySchema.infer

export const RepositorySummaryListSchema = type(RepositorySummarySchema).array()

export type RepositorySummaryList = typeof RepositorySummaryListSchema.infer

export const ListRepositoriesResultSchema = type({
  'repositories?': type(RepositorySummaryListSchema).and(
    type('unknown').describe(
      ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_RepositorySummary.html">RepositorySummary</a> objects. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' If there are additional results, this is the token for the next set of results. ',
    ),
  ),
})

export type ListRepositoriesResult = typeof ListRepositoriesResultSchema.infer

export const ListRepositoriesInDomainResultSchema = type({
  'repositories?': type(RepositorySummaryListSchema).and(
    type('unknown').describe(' The returned list of repositories. '),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' If there are additional results, this is the token for the next set of results. ',
    ),
  ),
})

export type ListRepositoriesInDomainResult = typeof ListRepositoriesInDomainResultSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResultSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag key and value pairs associated with the specified resource.',
    ),
  ),
})

export type ListTagsForResourceResult = typeof ListTagsForResourceResultSchema.infer

export const PublishPackageVersionResultSchema = type({
  'format?': type(PackageFormatSchema).and(
    type('unknown').describe('The format of the package version.'),
  ),
  'namespace?': type(PackageNamespaceSchema).and(
    type('unknown').describe('The namespace of the package version.'),
  ),
  'package?': type(PackageNameSchema).and(type('unknown').describe('The name of the package.')),
  'version?': type(PackageVersionSchema).and(
    type('unknown').describe('The version of the package.'),
  ),
  'versionRevision?': type(PackageVersionRevisionSchema).and(
    type('unknown').describe('The revision of the package version.'),
  ),
  'status?': type(PackageVersionStatusSchema).and(
    type('unknown').describe(
      'A string that contains the status of the package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/packages-overview.html#package-version-status.html#package-version-status">Package version status</a> in the <i>CodeArtifact User Guide</i>.',
    ),
  ),
  'asset?': type(AssetSummarySchema).and(
    type('unknown').describe(
      'An <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> for the published asset.',
    ),
  ),
})

export type PublishPackageVersionResult = typeof PublishPackageVersionResultSchema.infer

export const PutDomainPermissionsPolicyResultSchema = type({
  'policy?': type(ResourcePolicySchema).and(
    type('unknown').describe(' The resource policy that was set after processing the request. '),
  ),
})

export type PutDomainPermissionsPolicyResult = typeof PutDomainPermissionsPolicyResultSchema.infer

export const PutPackageOriginConfigurationResultSchema = type({
  'originConfiguration?': type(PackageOriginConfigurationSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that describes the origin configuration set for the package. It contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that describes how new versions of the package can be introduced to the repository.',
    ),
  ),
})

export type PutPackageOriginConfigurationResult =
  typeof PutPackageOriginConfigurationResultSchema.infer

export const PutRepositoryPermissionsPolicyResultSchema = type({
  'policy?': type(ResourcePolicySchema).and(
    type('unknown').describe(' The resource policy that was set after processing the request. '),
  ),
})

export type PutRepositoryPermissionsPolicyResult =
  typeof PutRepositoryPermissionsPolicyResultSchema.infer

export const TagResourceResultSchema = type({})

export type TagResourceResult = typeof TagResourceResultSchema.infer

export const UntagResourceResultSchema = type({})

export type UntagResourceResult = typeof UntagResourceResultSchema.infer

export const UpdatePackageVersionsStatusResultSchema = type({
  'successfulVersions?': type(SuccessfulPackageVersionInfoMapSchema).and(
    type('unknown').describe(
      ' A list of <code>PackageVersionError</code> objects, one for each package version with a status that failed to update. ',
    ),
  ),
  'failedVersions?': type(PackageVersionErrorMapSchema).and(
    type('unknown').describe(
      ' A list of <code>SuccessfulPackageVersionInfo</code> objects, one for each package version with a status that successfully updated. ',
    ),
  ),
})

export type UpdatePackageVersionsStatusResult = typeof UpdatePackageVersionsStatusResultSchema.infer

export const UpdateRepositoryResultSchema = type({
  'repository?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(' The updated repository. '),
  ),
})

export type UpdateRepositoryResult = typeof UpdateRepositoryResultSchema.infer

export const AssociateExternalConnectionRequestSchema = type({})

export type AssociateExternalConnectionRequest =
  typeof AssociateExternalConnectionRequestSchema.infer

export const AuthorizationTokenDurationSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 43200',
)

export type AuthorizationTokenDurationSeconds = typeof AuthorizationTokenDurationSecondsSchema.infer

export const BooleanOptionalSchema = type('boolean')

export type BooleanOptional = typeof BooleanOptionalSchema.infer

export const PackageVersionListSchema = type(type(PackageVersionSchema).array()).and(
  type('unknown[] <= 100'),
)

export type PackageVersionList = typeof PackageVersionListSchema.infer

export const PackageVersionRevisionMapSchema = type({ '[string]': PackageVersionRevisionSchema })

export type PackageVersionRevisionMap = typeof PackageVersionRevisionMapSchema.infer

export const CopyPackageVersionsRequestSchema = type({
  'versions?': type(PackageVersionListSchema).and(
    type('unknown').describe(
      '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
    ),
  ),
  'versionRevisions?': type(PackageVersionRevisionMapSchema).and(
    type('unknown').describe(
      '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
    ),
  ),
  'allowOverwrite?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
    ),
  ),
  'includeFromUpstream?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
    ),
  ),
})

export type CopyPackageVersionsRequest = typeof CopyPackageVersionsRequestSchema.infer

export const CreateDomainRequestSchema = type({
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe(
      '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tag key-value pairs for the domain.'),
  ),
})

export type CreateDomainRequest = typeof CreateDomainRequestSchema.infer

export const UpstreamRepositoryListSchema = type(UpstreamRepositorySchema).array()

export type UpstreamRepositoryList = typeof UpstreamRepositoryListSchema.infer

export const CreateRepositoryRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' A description of the created repository. '),
  ),
  'upstreams?': type(UpstreamRepositoryListSchema).and(
    type('unknown').describe(
      ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tag key-value pairs for the repository.'),
  ),
})

export type CreateRepositoryRequest = typeof CreateRepositoryRequestSchema.infer

export const DeleteDomainPermissionsPolicyRequestSchema = type({})

export type DeleteDomainPermissionsPolicyRequest =
  typeof DeleteDomainPermissionsPolicyRequestSchema.infer

export const DeleteDomainRequestSchema = type({})

export type DeleteDomainRequest = typeof DeleteDomainRequestSchema.infer

export const DeletePackageRequestSchema = type({})

export type DeletePackageRequest = typeof DeletePackageRequestSchema.infer

export const DeletePackageVersionsRequestSchema = type({
  versions: type(PackageVersionListSchema).and(
    type('unknown').describe(
      ' An array of strings that specify the versions of the package to delete. ',
    ),
  ),
  'expectedStatus?': type(PackageVersionStatusSchema).and(
    type('unknown').describe(' The expected status of the package version to delete. '),
  ),
})

export type DeletePackageVersionsRequest = typeof DeletePackageVersionsRequestSchema.infer

export const DeleteRepositoryPermissionsPolicyRequestSchema = type({})

export type DeleteRepositoryPermissionsPolicyRequest =
  typeof DeleteRepositoryPermissionsPolicyRequestSchema.infer

export const DeleteRepositoryRequestSchema = type({})

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequestSchema.infer

export const DescribeDomainRequestSchema = type({})

export type DescribeDomainRequest = typeof DescribeDomainRequestSchema.infer

export const DescribePackageRequestSchema = type({})

export type DescribePackageRequest = typeof DescribePackageRequestSchema.infer

export const DescribePackageVersionRequestSchema = type({})

export type DescribePackageVersionRequest = typeof DescribePackageVersionRequestSchema.infer

export const DescribeRepositoryRequestSchema = type({})

export type DescribeRepositoryRequest = typeof DescribeRepositoryRequestSchema.infer

export const DisassociateExternalConnectionRequestSchema = type({})

export type DisassociateExternalConnectionRequest =
  typeof DisassociateExternalConnectionRequestSchema.infer

export const DisposePackageVersionsRequestSchema = type({
  versions: type(PackageVersionListSchema).and(
    type('unknown').describe(' The versions of the package you want to dispose. '),
  ),
  'versionRevisions?': type(PackageVersionRevisionMapSchema).and(
    type('unknown').describe(' The revisions of the package versions you want to dispose. '),
  ),
  'expectedStatus?': type(PackageVersionStatusSchema).and(
    type('unknown').describe(' The expected status of the package version to dispose. '),
  ),
})

export type DisposePackageVersionsRequest = typeof DisposePackageVersionsRequestSchema.infer

export const GetAuthorizationTokenRequestSchema = type({})

export type GetAuthorizationTokenRequest = typeof GetAuthorizationTokenRequestSchema.infer

export const GetDomainPermissionsPolicyRequestSchema = type({})

export type GetDomainPermissionsPolicyRequest = typeof GetDomainPermissionsPolicyRequestSchema.infer

export const GetPackageVersionAssetRequestSchema = type({})

export type GetPackageVersionAssetRequest = typeof GetPackageVersionAssetRequestSchema.infer

export const GetPackageVersionReadmeRequestSchema = type({})

export type GetPackageVersionReadmeRequest = typeof GetPackageVersionReadmeRequestSchema.infer

export const GetRepositoryEndpointRequestSchema = type({})

export type GetRepositoryEndpointRequest = typeof GetRepositoryEndpointRequestSchema.infer

export const GetRepositoryPermissionsPolicyRequestSchema = type({})

export type GetRepositoryPermissionsPolicyRequest =
  typeof GetRepositoryPermissionsPolicyRequestSchema.infer

export const HashAlgorithmSchema = type("'MD5' | 'SHA-1' | 'SHA-256' | 'SHA-512'")

export type HashAlgorithm = typeof HashAlgorithmSchema.infer

export const ListDomainsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type ListDomainsMaxResults = typeof ListDomainsMaxResultsSchema.infer

export const ListDomainsRequestSchema = type({
  'maxResults?': type(ListDomainsMaxResultsSchema).and(
    type('unknown').describe(' The maximum number of results to return per page. '),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
    ),
  ),
})

export type ListDomainsRequest = typeof ListDomainsRequestSchema.infer

export const ListPackageVersionAssetsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type ListPackageVersionAssetsMaxResults =
  typeof ListPackageVersionAssetsMaxResultsSchema.infer

export const ListPackageVersionAssetsRequestSchema = type({})

export type ListPackageVersionAssetsRequest = typeof ListPackageVersionAssetsRequestSchema.infer

export const ListPackageVersionDependenciesRequestSchema = type({})

export type ListPackageVersionDependenciesRequest =
  typeof ListPackageVersionDependenciesRequestSchema.infer

export const ListPackageVersionsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type ListPackageVersionsMaxResults = typeof ListPackageVersionsMaxResultsSchema.infer

export const PackageVersionSortTypeSchema = type("'PUBLISHED_TIME'")

export type PackageVersionSortType = typeof PackageVersionSortTypeSchema.infer

export const ListPackageVersionsRequestSchema = type({})

export type ListPackageVersionsRequest = typeof ListPackageVersionsRequestSchema.infer

export const ListPackagesMaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type ListPackagesMaxResults = typeof ListPackagesMaxResultsSchema.infer

export const ListPackagesRequestSchema = type({})

export type ListPackagesRequest = typeof ListPackagesRequestSchema.infer

export const ListRepositoriesInDomainMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type ListRepositoriesInDomainMaxResults =
  typeof ListRepositoriesInDomainMaxResultsSchema.infer

export const ListRepositoriesInDomainRequestSchema = type({})

export type ListRepositoriesInDomainRequest = typeof ListRepositoriesInDomainRequestSchema.infer

export const ListRepositoriesMaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type ListRepositoriesMaxResults = typeof ListRepositoriesMaxResultsSchema.infer

export const ListRepositoriesRequestSchema = type({})

export type ListRepositoriesRequest = typeof ListRepositoriesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const SHA256Schema = type('string')
  .and(/[0-9a-f]+/)
  .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))

export type SHA256 = typeof SHA256Schema.infer

export const PublishPackageVersionRequestSchema = type({
  assetContent: type(AssetSchema).and(
    type('unknown').describe('The content of the asset to publish.'),
  ),
})

export type PublishPackageVersionRequest = typeof PublishPackageVersionRequestSchema.infer

export const PutDomainPermissionsPolicyRequestSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe(' The name of the domain on which to set the resource policy. '),
  ),
  'domainOwner?': type(AccountIdSchema).and(
    type('unknown').describe(
      ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
    ),
  ),
  'policyRevision?': type(PolicyRevisionSchema).and(
    type('unknown').describe(
      " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
    ),
  ),
  policyDocument: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
    ),
  ),
})

export type PutDomainPermissionsPolicyRequest = typeof PutDomainPermissionsPolicyRequestSchema.infer

export const PutPackageOriginConfigurationRequestSchema = type({
  restrictions: type(PackageOriginRestrictionsSchema).and(
    type('unknown').describe(
      '<p>A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the <code>upstream</code> and <code>publish</code> package origin restrictions. The <code>upstream</code> restriction determines if new package versions can be ingested or retained from external connections or upstream repositories. The <code>publish</code> restriction determines if new package versions can be published directly to the repository.</p> <p>You must include both the desired <code>upstream</code> and <code>publish</code> restrictions.</p>',
    ),
  ),
})

export type PutPackageOriginConfigurationRequest =
  typeof PutPackageOriginConfigurationRequestSchema.infer

export const PutRepositoryPermissionsPolicyRequestSchema = type({
  'policyRevision?': type(PolicyRevisionSchema).and(
    type('unknown').describe(
      " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
    ),
  ),
  policyDocument: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
    ),
  ),
})

export type PutRepositoryPermissionsPolicyRequest =
  typeof PutRepositoryPermissionsPolicyRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagListSchema).and(
    type('unknown').describe('The tags you want to modify or add to the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag key for each tag that you want to remove from the resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdatePackageVersionsStatusRequestSchema = type({
  versions: type(PackageVersionListSchema).and(
    type('unknown').describe(
      ' An array of strings that specify the versions of the package with the statuses to update. ',
    ),
  ),
  'versionRevisions?': type(PackageVersionRevisionMapSchema).and(
    type('unknown').describe(
      ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
    ),
  ),
  'expectedStatus?': type(PackageVersionStatusSchema).and(
    type('unknown').describe(
      " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
    ),
  ),
  targetStatus: type(PackageVersionStatusSchema).and(
    type('unknown').describe(' The status you want to change the package version status to. '),
  ),
})

export type UpdatePackageVersionsStatusRequest =
  typeof UpdatePackageVersionsStatusRequestSchema.infer

export const UpdateRepositoryRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' An updated repository description. '),
  ),
  'upstreams?': type(UpstreamRepositoryListSchema).and(
    type('unknown').describe(
      ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
    ),
  ),
})

export type UpdateRepositoryRequest = typeof UpdateRepositoryRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler =
  defineHandler({
    query: {
      '~standard': type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        repository: type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'external-connection': type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': AssociateExternalConnectionResultSchema['~standard'] },
  })

export const deleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionHandler =
  defineHandler({
    query: {
      '~standard': type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        repository: type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'external-connection': type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DisassociateExternalConnectionResultSchema['~standard'] },
  })

export const postV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageHandler =
  defineHandler({
    query: {
      '~standard': type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'source-repository': type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'destination-repository': type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
        'namespace?': type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        package: type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'versions?': type(type(PackageVersionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          ),
        'versionRevisions?': type({ '[string]': PackageVersionRevisionSchema }).describe(
          '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        ),
        'allowOverwrite?': type('boolean').describe(
          ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
        ),
        'includeFromUpstream?': type('boolean').describe(
          ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
      })['~standard'],
    },
    response: { '~standard': CopyPackageVersionsResultSchema['~standard'] },
  })

export const getV1DomainDomainHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDomainResultSchema['~standard'] },
})

export const postV1DomainDomainHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'encryptionKey?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
        .describe(
          '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
        ),
      'tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe('One or more tag key-value pairs for the domain.'),
    })['~standard'],
  },
  response: { '~standard': CreateDomainResultSchema['~standard'] },
})

export const deleteV1DomainDomainHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDomainResultSchema['~standard'] },
})

export const getV1RepositoryDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeRepositoryResultSchema['~standard'] },
})

export const putV1RepositoryDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/\P{C}*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' An updated repository description. '),
      'upstreams?': type(UpstreamRepositorySchema)
        .array()
        .describe(
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateRepositoryResultSchema['~standard'] },
})

export const postV1RepositoryDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/\P{C}*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' A description of the created repository. '),
      'upstreams?': type(UpstreamRepositorySchema)
        .array()
        .describe(
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        ),
      'tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe('One or more tag key-value pairs for the repository.'),
    })['~standard'],
  },
  response: { '~standard': CreateRepositoryResultSchema['~standard'] },
})

export const deleteV1RepositoryDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteRepositoryResultSchema['~standard'] },
})

export const getV1DomainPermissionsPolicyDomainHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDomainPermissionsPolicyResultSchema['~standard'] },
})

export const deleteV1DomainPermissionsPolicyDomainHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      'policy-revision?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDomainPermissionsPolicyResultSchema['~standard'] },
})

export const getV1PackageDomainRepositoryFormatPackageHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribePackageResultSchema['~standard'] },
})

export const postV1PackageDomainRepositoryFormatPackageHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      restrictions: type({
        'publish?': type(AllowPublishSchema).and(
          type('unknown').describe(
            'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
          ),
        ),
        'upstream?': type(AllowUpstreamSchema).and(
          type('unknown').describe(
            'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
          ),
        ),
      }).describe(
        'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutPackageOriginConfigurationResultSchema['~standard'] },
})

export const deleteV1PackageDomainRepositoryFormatPackageHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePackageResultSchema['~standard'] },
})

export const postV1PackageVersionsDeleteDomainRepositoryFormatPackageHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      versions: type(type(PackageVersionSchema).array())
        .and(type('unknown[] <= 100'))
        .describe(' An array of strings that specify the versions of the package to delete. '),
      'expectedStatus?': type(
        "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
      ).describe(' The expected status of the package version to delete. '),
    })['~standard'],
  },
  response: { '~standard': DeletePackageVersionsResultSchema['~standard'] },
})

export const deleteV1RepositoryPermissionsPoliciesDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'policy-revision?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteRepositoryPermissionsPolicyResultSchema['~standard'] },
})

export const getV1PackageVersionDomainRepositoryFormatPackageVersionHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      version: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribePackageVersionResultSchema['~standard'] },
})

export const postV1PackageVersionsDisposeDomainRepositoryFormatPackageHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      versions: type(type(PackageVersionSchema).array())
        .and(type('unknown[] <= 100'))
        .describe(' The versions of the package you want to dispose. '),
      'versionRevisions?': type({ '[string]': PackageVersionRevisionSchema }).describe(
        ' The revisions of the package versions you want to dispose. ',
      ),
      'expectedStatus?': type(
        "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
      ).describe(' The expected status of the package version to dispose. '),
    })['~standard'],
  },
  response: { '~standard': DisposePackageVersionsResultSchema['~standard'] },
})

export const postV1AuthorizationTokenDomainHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 43200'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAuthorizationTokenResultSchema['~standard'] },
})

export const getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetHandler =
  defineHandler({
    query: {
      '~standard': type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        repository: type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
        'namespace?': type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        package: type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        version: type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        asset: type('string')
          .and(/\P{C}+/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'revision?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetPackageVersionAssetResultSchema['~standard'] },
  })

export const getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      version: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPackageVersionReadmeResultSchema['~standard'] },
})

export const getV1RepositoryEndpointDomainRepositoryFormatHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRepositoryEndpointResultSchema['~standard'] },
})

export const getV1RepositoryPermissionsPolicyDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRepositoryPermissionsPolicyResultSchema['~standard'] },
})

export const putV1RepositoryPermissionsPolicyDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'policyRevision?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
        ),
      policyDocument: type('string')
        .and(/[\P{C}\s]+/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 7168 || ctx.mustBe('at most 7168 characters'))
        .describe(
          ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
        ),
    })['~standard'],
  },
  response: { '~standard': PutRepositoryPermissionsPolicyResultSchema['~standard'] },
})

export const postV1DomainsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        ' The maximum number of results to return per page. ',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        ),
    })['~standard'],
  },
  response: { '~standard': ListDomainsResultSchema['~standard'] },
})

export const postV1PackageVersionAssetsDomainRepositoryFormatPackageVersionHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      version: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'next-token?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPackageVersionAssetsResultSchema['~standard'] },
})

export const postV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionHandler =
  defineHandler({
    query: {
      '~standard': type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        repository: type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
        'namespace?': type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        package: type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        version: type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'next-token?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListPackageVersionDependenciesResultSchema['~standard'] },
  })

export const postV1PackageVersionsDomainRepositoryFormatPackageHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'status?': "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
      'sortBy?': "'PUBLISHED_TIME'",
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'next-token?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'originType?': "'INTERNAL' | 'EXTERNAL' | 'UNKNOWN'",
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPackageVersionsResultSchema['~standard'] },
})

export const postV1PackagesDomainRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'format?': "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'package-prefix?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'next-token?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'publish?': "'ALLOW' | 'BLOCK'",
      'upstream?': "'ALLOW' | 'BLOCK'",
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPackagesResultSchema['~standard'] },
})

export const postV1RepositoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'repository-prefix?': type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'next-token?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRepositoriesResultSchema['~standard'] },
})

export const postV1DomainRepositoriesDomainHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      'administrator-account?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      'repository-prefix?': type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'next-token?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRepositoriesInDomainResultSchema['~standard'] },
})

export const postV1TagsResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResultSchema['~standard'] },
})

export const postV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256Handler =
  defineHandler({
    query: {
      '~standard': type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        repository: type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
        'namespace?': type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        package: type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        version: type('string')
          .and(/[^#\/\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        asset: type('string')
          .and(/\P{C}+/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'unfinished?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256': type('string')
          .and(/[0-9a-f]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        assetContent: type('string').describe('The content of the asset to publish.'),
      })['~standard'],
    },
    response: { '~standard': PublishPackageVersionResultSchema['~standard'] },
  })

export const putV1DomainPermissionsPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(' The name of the domain on which to set the resource policy. '),
      'domainOwner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe(
          ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
        ),
      'policyRevision?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
        ),
      policyDocument: type('string')
        .and(/[\P{C}\s]+/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 7168 || ctx.mustBe('at most 7168 characters'))
        .describe(
          ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
        ),
    })['~standard'],
  },
  response: { '~standard': PutDomainPermissionsPolicyResultSchema['~standard'] },
})

export const postV1TagResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe('The tags you want to modify or add to the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResultSchema['~standard'] },
})

export const postV1UntagResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tagKeys: type(type(TagKeySchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe('The tag key for each tag that you want to remove from the resource.'),
    })['~standard'],
  },
  response: { '~standard': UntagResourceResultSchema['~standard'] },
})

export const postV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageHandler = defineHandler({
  query: {
    '~standard': type({
      domain: type('string')
        .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'domain-owner?': type('string')
        .and(/[0-9]{12}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      repository: type('string')
        .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      format: "'npm' | 'pypi' | 'maven' | 'nuget' | 'generic'",
      'namespace?': type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      package: type('string')
        .and(/[^#\/\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      versions: type(type(PackageVersionSchema).array())
        .and(type('unknown[] <= 100'))
        .describe(
          ' An array of strings that specify the versions of the package with the statuses to update. ',
        ),
      'versionRevisions?': type({ '[string]': PackageVersionRevisionSchema }).describe(
        ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
      ),
      'expectedStatus?': type(
        "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
      ).describe(
        " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
      ),
      targetStatus: type(
        "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
      ).describe(' The status you want to change the package version status to. '),
    })['~standard'],
  },
  response: { '~standard': UpdatePackageVersionsStatusResultSchema['~standard'] },
})
