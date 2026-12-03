import { t } from 'elysia'

export const RepositoryNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
  minLength: 2,
  maxLength: 100,
})

export const AccountIdSchema = t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })

export const DomainNameSchema = t.String({
  pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
  minLength: 2,
  maxLength: 50,
})

export const ArnSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 1011 })

export const DescriptionSchema = t.String({ pattern: '\\P{C}*', maxLength: 1000 })

export const UpstreamRepositoryInfoSchema = t.Object(
  { repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])) },
  { description: ' Information about an upstream repository. ' },
)

export const UpstreamRepositoryInfoListSchema = t.Array(UpstreamRepositoryInfoSchema)

export const ExternalConnectionNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9._\\-:]{1,99}',
  minLength: 2,
  maxLength: 100,
})

export const PackageFormatSchema = t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], {
  default: undefined,
})

export const ExternalConnectionStatusSchema = t.Literal('Available')

export const RepositoryExternalConnectionInfoSchema = t.Object(
  {
    externalConnectionName: t.Optional(t.Intersect([ExternalConnectionNameSchema, t.Unknown()])),
    packageFormat: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExternalConnectionStatusSchema, t.Unknown()])),
  },
  { description: ' Contains information about the external connection of a repository. ' },
)

export const RepositoryExternalConnectionInfoListSchema = t.Array(
  RepositoryExternalConnectionInfoSchema,
)

export const TimestampSchema = t.Date()

export const RepositoryDescriptionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    administratorAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    domainOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    upstreams: t.Optional(t.Intersect([UpstreamRepositoryInfoListSchema, t.Unknown()])),
    externalConnections: t.Optional(
      t.Intersect([RepositoryExternalConnectionInfoListSchema, t.Unknown()]),
    ),
    createdTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' The details of a repository stored in CodeArtifact. A CodeArtifact repository contains a set of package versions, each of which maps to a set of assets. Repositories are polyglot—a single repository can contain packages of any supported type. Each repository exposes endpoints for fetching and publishing packages using tools like the <code>npm</code> CLI, the Maven CLI (<code>mvn</code>), and <code>pip</code>. You can create up to 100 repositories per Amazon Web Services account. ',
  },
)

export const AssociateExternalConnectionResultSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const PackageVersionStatusSchema = t.UnionEnum(
  ['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'],
  { default: undefined },
)

export const SuccessfulPackageVersionInfoSchema = t.Object(
  {
    revision: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PackageVersionStatusSchema, t.Unknown()])),
  },
  { description: ' Contains the revision and status of a package version. ' },
)

export const SuccessfulPackageVersionInfoMapSchema = t.Record(
  t.String(),
  SuccessfulPackageVersionInfoSchema,
)

export const PackageVersionErrorCodeSchema = t.UnionEnum(
  [
    'ALREADY_EXISTS',
    'MISMATCHED_REVISION',
    'MISMATCHED_STATUS',
    'NOT_ALLOWED',
    'NOT_FOUND',
    'SKIPPED',
  ],
  { default: undefined },
)

export const ErrorMessageSchema = t.String()

export const PackageVersionErrorSchema = t.Object(
  {
    errorCode: t.Optional(t.Intersect([PackageVersionErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'l An error associated with package. ' },
)

export const PackageVersionErrorMapSchema = t.Record(t.String(), PackageVersionErrorSchema)

export const CopyPackageVersionsResultSchema = t.Object({
  successfulVersions: t.Optional(t.Intersect([SuccessfulPackageVersionInfoMapSchema, t.Unknown()])),
  failedVersions: t.Optional(t.Intersect([PackageVersionErrorMapSchema, t.Unknown()])),
})

export const PackageVersionSchema = t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })

export const PackageVersionRevisionSchema = t.String({
  pattern: '\\S+',
  minLength: 1,
  maxLength: 50,
})

export const DomainStatusSchema = t.UnionEnum(['Active', 'Deleted'], { default: undefined })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DomainDescriptionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DomainStatusSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    repositoryCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    assetSizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    s3BucketArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a domain. A domain is a container for repositories. When you create a domain, it is empty until you add one or more repositories. ',
  },
)

export const CreateDomainResultSchema = t.Object({
  domain: t.Optional(t.Intersect([DomainDescriptionSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ pattern: '\\P{C}+', minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ pattern: '\\P{C}*', minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A tag is a key-value pair that can be used to manage, search for, or filter resources in CodeArtifact.',
  },
)

export const CreateRepositoryResultSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
})

export const UpstreamRepositorySchema = t.Object(
  { repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]) },
  {
    description:
      ' Information about an upstream repository. A list of <code>UpstreamRepository</code> objects is an input parameter to <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_CreateRepository.html">CreateRepository</a> and <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdateRepository.html">UpdateRepository</a>. ',
  },
)

export const DeleteDomainResultSchema = t.Object({
  domain: t.Optional(t.Intersect([DomainDescriptionSchema, t.Unknown()])),
})

export const PolicyRevisionSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 100 })

export const PolicyDocumentSchema = t.String({
  pattern: '[\\P{C}\\s]+',
  minLength: 1,
  maxLength: 7168,
})

export const ResourcePolicySchema = t.Object(
  {
    resourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    revision: t.Optional(t.Intersect([PolicyRevisionSchema, t.Unknown()])),
    document: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
  },
  {
    description:
      ' An CodeArtifact resource policy that contains a resource ARN, document details, and a revision. ',
  },
)

export const DeleteDomainPermissionsPolicyResultSchema = t.Object({
  policy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const PackageNamespaceSchema = t.String({
  pattern: '[^#/\\s]+',
  minLength: 1,
  maxLength: 255,
})

export const PackageNameSchema = t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })

export const AllowPublishSchema = t.UnionEnum(['ALLOW', 'BLOCK'], { default: undefined })

export const AllowUpstreamSchema = t.UnionEnum(['ALLOW', 'BLOCK'], { default: undefined })

export const PackageOriginRestrictionsSchema = t.Object(
  {
    publish: t.Intersect([AllowPublishSchema, t.Unknown()]),
    upstream: t.Intersect([AllowUpstreamSchema, t.Unknown()]),
  },
  {
    description:
      'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
  },
)

export const PackageOriginConfigurationSchema = t.Object(
  { restrictions: t.Optional(t.Intersect([PackageOriginRestrictionsSchema, t.Unknown()])) },
  { description: 'Details about the package origin configuration of a package.' },
)

export const PackageSummarySchema = t.Object(
  {
    format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
    namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
    package: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
    originConfiguration: t.Optional(t.Intersect([PackageOriginConfigurationSchema, t.Unknown()])),
  },
  { description: ' Details about a package, including its format, namespace, and name. ' },
)

export const DeletePackageResultSchema = t.Object({
  deletedPackage: t.Optional(PackageSummarySchema),
})

export const DeletePackageVersionsResultSchema = t.Object({
  successfulVersions: t.Optional(t.Intersect([SuccessfulPackageVersionInfoMapSchema, t.Unknown()])),
  failedVersions: t.Optional(t.Intersect([PackageVersionErrorMapSchema, t.Unknown()])),
})

export const DeleteRepositoryResultSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
})

export const DeleteRepositoryPermissionsPolicyResultSchema = t.Object({
  policy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const DescribeDomainResultSchema = t.Object({ domain: t.Optional(DomainDescriptionSchema) })

export const PackageDescriptionSchema = t.Object(
  {
    format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
    namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
    originConfiguration: t.Optional(t.Intersect([PackageOriginConfigurationSchema, t.Unknown()])),
  },
  { description: 'Details about a package.' },
)

export const DescribePackageResultSchema = t.Object({
  package: t.Intersect([PackageDescriptionSchema, t.Unknown()]),
})

export const String255Schema = t.String({ minLength: 1, maxLength: 255 })

export const LicenseInfoSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' Details of the license data. ' },
)

export const LicenseInfoListSchema = t.Array(LicenseInfoSchema)

export const DomainEntryPointSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    externalConnectionName: t.Optional(t.Intersect([ExternalConnectionNameSchema, t.Unknown()])),
  },
  {
    description:
      'Information about how a package originally entered the CodeArtifact domain. For packages published directly to CodeArtifact, the entry point is the repository it was published to. For packages ingested from an external repository, the entry point is the external connection that it was ingested from. An external connection is a CodeArtifact repository that is connected to an external repository such as the npm registry or NuGet gallery.',
  },
)

export const PackageVersionOriginTypeSchema = t.UnionEnum(['INTERNAL', 'EXTERNAL', 'UNKNOWN'], {
  default: undefined,
})

export const PackageVersionOriginSchema = t.Object(
  {
    domainEntryPoint: t.Optional(t.Intersect([DomainEntryPointSchema, t.Unknown()])),
    originType: t.Optional(t.Intersect([PackageVersionOriginTypeSchema, t.Unknown()])),
  },
  { description: 'Information about how a package version was added to a repository.' },
)

export const PackageVersionDescriptionSchema = t.Object(
  {
    format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
    namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
    packageName: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([String255Schema, t.Unknown()])),
    version: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
    summary: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    homePage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceCodeRepository: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    publishedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    licenses: t.Optional(t.Intersect([LicenseInfoListSchema, t.Unknown()])),
    revision: t.Optional(t.Intersect([PackageVersionRevisionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PackageVersionStatusSchema, t.Unknown()])),
    origin: t.Optional(t.Intersect([PackageVersionOriginSchema, t.Unknown()])),
  },
  { description: ' Details about a package version. ' },
)

export const DescribePackageVersionResultSchema = t.Object({
  packageVersion: t.Intersect([PackageVersionDescriptionSchema, t.Unknown()]),
})

export const DescribeRepositoryResultSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
})

export const DisassociateExternalConnectionResultSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
})

export const DisposePackageVersionsResultSchema = t.Object({
  successfulVersions: t.Optional(t.Intersect([SuccessfulPackageVersionInfoMapSchema, t.Unknown()])),
  failedVersions: t.Optional(t.Intersect([PackageVersionErrorMapSchema, t.Unknown()])),
})

export const GetAuthorizationTokenResultSchema = t.Object({
  authorizationToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  expiration: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetDomainPermissionsPolicyResultSchema = t.Object({
  policy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const AssetSchema = t.String()

export const GetPackageVersionAssetResultSchema = t.Object({
  asset: t.Optional(t.Intersect([AssetSchema, t.Unknown()])),
})

export const GetPackageVersionReadmeResultSchema = t.Object({
  format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
  namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
  package: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
  versionRevision: t.Optional(t.Intersect([PackageVersionRevisionSchema, t.Unknown()])),
  readme: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRepositoryEndpointResultSchema = t.Object({
  repositoryEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRepositoryPermissionsPolicyResultSchema = t.Object({
  policy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const DomainSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DomainStatusSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a domain, including its name, Amazon Resource Name (ARN), and status. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListDomains.html">ListDomains</a> operation returns a list of <code>DomainSummary</code> objects. ',
  },
)

export const DomainSummaryListSchema = t.Array(DomainSummarySchema)

export const PaginationTokenSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 })

export const ListDomainsResultSchema = t.Object({
  domains: t.Optional(t.Intersect([DomainSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const AssetNameSchema = t.String({ pattern: '\\P{C}+', minLength: 1, maxLength: 255 })

export const LongOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const HashValueSchema = t.String({ pattern: '[0-9a-f]+', minLength: 32, maxLength: 512 })

export const AssetHashesSchema = t.Record(t.String(), HashValueSchema)

export const AssetSummarySchema = t.Object(
  {
    name: t.Intersect([AssetNameSchema, t.Unknown()]),
    size: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    hashes: t.Optional(t.Intersect([AssetHashesSchema, t.Unknown()])),
  },
  { description: ' Contains details about a package version asset. ' },
)

export const AssetSummaryListSchema = t.Array(AssetSummarySchema)

export const ListPackageVersionAssetsResultSchema = t.Object({
  format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
  namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
  package: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
  versionRevision: t.Optional(t.Intersect([PackageVersionRevisionSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  assets: t.Optional(t.Intersect([AssetSummaryListSchema, t.Unknown()])),
})

export const PackageDependencySchema = t.Object(
  {
    namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
    package: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
    dependencyType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    versionRequirement: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' Details about a package dependency. ' },
)

export const PackageDependencyListSchema = t.Array(PackageDependencySchema)

export const ListPackageVersionDependenciesResultSchema = t.Object({
  format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
  namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
  package: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
  versionRevision: t.Optional(t.Intersect([PackageVersionRevisionSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  dependencies: t.Optional(t.Intersect([PackageDependencyListSchema, t.Unknown()])),
})

export const PackageVersionSummarySchema = t.Object(
  {
    version: t.Intersect([PackageVersionSchema, t.Unknown()]),
    revision: t.Optional(t.Intersect([PackageVersionRevisionSchema, t.Unknown()])),
    status: t.Intersect([PackageVersionStatusSchema, t.Unknown()]),
    origin: t.Optional(t.Intersect([PackageVersionOriginSchema, t.Unknown()])),
  },
  {
    description:
      ' Details about a package version, including its status, version, and revision. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a> operation returns a list of <code>PackageVersionSummary</code> objects. ',
  },
)

export const PackageVersionSummaryListSchema = t.Array(PackageVersionSummarySchema)

export const ListPackageVersionsResultSchema = t.Object({
  defaultDisplayVersion: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
  format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
  namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
  package: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
  versions: t.Optional(t.Intersect([PackageVersionSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const PackageSummaryListSchema = t.Array(PackageSummarySchema)

export const ListPackagesResultSchema = t.Object({
  packages: t.Optional(t.Intersect([PackageSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const RepositorySummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    administratorAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    domainOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' Details about a repository, including its Amazon Resource Name (ARN), description, and domain information. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListRepositories.html">ListRepositories</a> operation returns a list of <code>RepositorySummary</code> objects. ',
  },
)

export const RepositorySummaryListSchema = t.Array(RepositorySummarySchema)

export const ListRepositoriesResultSchema = t.Object({
  repositories: t.Optional(t.Intersect([RepositorySummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListRepositoriesInDomainResultSchema = t.Object({
  repositories: t.Optional(t.Intersect([RepositorySummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const ListTagsForResourceResultSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const PublishPackageVersionResultSchema = t.Object({
  format: t.Optional(t.Intersect([PackageFormatSchema, t.Unknown()])),
  namespace: t.Optional(t.Intersect([PackageNamespaceSchema, t.Unknown()])),
  package: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
  versionRevision: t.Optional(t.Intersect([PackageVersionRevisionSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([PackageVersionStatusSchema, t.Unknown()])),
  asset: t.Optional(t.Intersect([AssetSummarySchema, t.Unknown()])),
})

export const PutDomainPermissionsPolicyResultSchema = t.Object({
  policy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const PutPackageOriginConfigurationResultSchema = t.Object({
  originConfiguration: t.Optional(t.Intersect([PackageOriginConfigurationSchema, t.Unknown()])),
})

export const PutRepositoryPermissionsPolicyResultSchema = t.Object({
  policy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const TagResourceResultSchema = t.Object({})

export const UntagResourceResultSchema = t.Object({})

export const UpdatePackageVersionsStatusResultSchema = t.Object({
  successfulVersions: t.Optional(t.Intersect([SuccessfulPackageVersionInfoMapSchema, t.Unknown()])),
  failedVersions: t.Optional(t.Intersect([PackageVersionErrorMapSchema, t.Unknown()])),
})

export const UpdateRepositoryResultSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
})

export const AssociateExternalConnectionRequestSchema = t.Object(
  {},
  { title: 'AssociateExternalConnectionRequest' },
)

export const AuthorizationTokenDurationSecondsSchema = t.Integer({ minimum: 0, maximum: 43200 })

export const BooleanOptionalSchema = t.Boolean()

export const PackageVersionListSchema = t.Array(PackageVersionSchema, { maxItems: 100 })

export const PackageVersionRevisionMapSchema = t.Record(t.String(), PackageVersionRevisionSchema)

export const CopyPackageVersionsRequestSchema = t.Object(
  {
    versions: t.Optional(t.Intersect([PackageVersionListSchema, t.Unknown()])),
    versionRevisions: t.Optional(t.Intersect([PackageVersionRevisionMapSchema, t.Unknown()])),
    allowOverwrite: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    includeFromUpstream: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'CopyPackageVersionsRequest' },
)

export const CreateDomainRequestSchema = t.Object(
  {
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDomainRequest' },
)

export const UpstreamRepositoryListSchema = t.Array(UpstreamRepositorySchema)

export const CreateRepositoryRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    upstreams: t.Optional(t.Intersect([UpstreamRepositoryListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRepositoryRequest' },
)

export const DeleteDomainPermissionsPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteDomainPermissionsPolicyRequest' },
)

export const DeleteDomainRequestSchema = t.Object({}, { title: 'DeleteDomainRequest' })

export const DeletePackageRequestSchema = t.Object({}, { title: 'DeletePackageRequest' })

export const DeletePackageVersionsRequestSchema = t.Object(
  {
    versions: t.Intersect([PackageVersionListSchema, t.Unknown()]),
    expectedStatus: t.Optional(t.Intersect([PackageVersionStatusSchema, t.Unknown()])),
  },
  { title: 'DeletePackageVersionsRequest' },
)

export const DeleteRepositoryPermissionsPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteRepositoryPermissionsPolicyRequest' },
)

export const DeleteRepositoryRequestSchema = t.Object({}, { title: 'DeleteRepositoryRequest' })

export const DescribeDomainRequestSchema = t.Object({}, { title: 'DescribeDomainRequest' })

export const DescribePackageRequestSchema = t.Object({}, { title: 'DescribePackageRequest' })

export const DescribePackageVersionRequestSchema = t.Object(
  {},
  { title: 'DescribePackageVersionRequest' },
)

export const DescribeRepositoryRequestSchema = t.Object({}, { title: 'DescribeRepositoryRequest' })

export const DisassociateExternalConnectionRequestSchema = t.Object(
  {},
  { title: 'DisassociateExternalConnectionRequest' },
)

export const DisposePackageVersionsRequestSchema = t.Object(
  {
    versions: t.Intersect([PackageVersionListSchema, t.Unknown()]),
    versionRevisions: t.Optional(t.Intersect([PackageVersionRevisionMapSchema, t.Unknown()])),
    expectedStatus: t.Optional(t.Intersect([PackageVersionStatusSchema, t.Unknown()])),
  },
  { title: 'DisposePackageVersionsRequest' },
)

export const GetAuthorizationTokenRequestSchema = t.Object(
  {},
  { title: 'GetAuthorizationTokenRequest' },
)

export const GetDomainPermissionsPolicyRequestSchema = t.Object(
  {},
  { title: 'GetDomainPermissionsPolicyRequest' },
)

export const GetPackageVersionAssetRequestSchema = t.Object(
  {},
  { title: 'GetPackageVersionAssetRequest' },
)

export const GetPackageVersionReadmeRequestSchema = t.Object(
  {},
  { title: 'GetPackageVersionReadmeRequest' },
)

export const GetRepositoryEndpointRequestSchema = t.Object(
  {},
  { title: 'GetRepositoryEndpointRequest' },
)

export const GetRepositoryPermissionsPolicyRequestSchema = t.Object(
  {},
  { title: 'GetRepositoryPermissionsPolicyRequest' },
)

export const HashAlgorithmSchema = t.UnionEnum(['MD5', 'SHA-1', 'SHA-256', 'SHA-512'], {
  default: undefined,
})

export const ListDomainsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListDomainsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([ListDomainsMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListDomainsRequest' },
)

export const ListPackageVersionAssetsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListPackageVersionAssetsRequestSchema = t.Object(
  {},
  { title: 'ListPackageVersionAssetsRequest' },
)

export const ListPackageVersionDependenciesRequestSchema = t.Object(
  {},
  { title: 'ListPackageVersionDependenciesRequest' },
)

export const ListPackageVersionsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const PackageVersionSortTypeSchema = t.Literal('PUBLISHED_TIME')

export const ListPackageVersionsRequestSchema = t.Object(
  {},
  { title: 'ListPackageVersionsRequest' },
)

export const ListPackagesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListPackagesRequestSchema = t.Object({}, { title: 'ListPackagesRequest' })

export const ListRepositoriesInDomainMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListRepositoriesInDomainRequestSchema = t.Object(
  {},
  { title: 'ListRepositoriesInDomainRequest' },
)

export const ListRepositoriesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListRepositoriesRequestSchema = t.Object({}, { title: 'ListRepositoriesRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const SHA256Schema = t.String({ pattern: '[0-9a-f]+', minLength: 64, maxLength: 64 })

export const PublishPackageVersionRequestSchema = t.Object(
  { assetContent: t.Intersect([AssetSchema, t.Unknown()]) },
  { title: 'PublishPackageVersionRequest' },
)

export const PutDomainPermissionsPolicyRequestSchema = t.Object(
  {
    domain: t.Intersect([DomainNameSchema, t.Unknown()]),
    domainOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    policyRevision: t.Optional(t.Intersect([PolicyRevisionSchema, t.Unknown()])),
    policyDocument: t.Intersect([PolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutDomainPermissionsPolicyRequest' },
)

export const PutPackageOriginConfigurationRequestSchema = t.Object(
  { restrictions: t.Intersect([PackageOriginRestrictionsSchema, t.Unknown()]) },
  { title: 'PutPackageOriginConfigurationRequest' },
)

export const PutRepositoryPermissionsPolicyRequestSchema = t.Object(
  {
    policyRevision: t.Optional(t.Intersect([PolicyRevisionSchema, t.Unknown()])),
    policyDocument: t.Intersect([PolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutRepositoryPermissionsPolicyRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  { tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]) },
  { title: 'UntagResourceRequest' },
)

export const UpdatePackageVersionsStatusRequestSchema = t.Object(
  {
    versions: t.Intersect([PackageVersionListSchema, t.Unknown()]),
    versionRevisions: t.Optional(t.Intersect([PackageVersionRevisionMapSchema, t.Unknown()])),
    expectedStatus: t.Optional(t.Intersect([PackageVersionStatusSchema, t.Unknown()])),
    targetStatus: t.Intersect([PackageVersionStatusSchema, t.Unknown()]),
  },
  { title: 'UpdatePackageVersionsStatusRequest' },
)

export const UpdateRepositoryRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    upstreams: t.Optional(t.Intersect([UpstreamRepositoryListSchema, t.Unknown()])),
  },
  { title: 'UpdateRepositoryRequest' },
)
