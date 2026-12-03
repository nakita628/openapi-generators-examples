import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const RepositoryNameSchema = Type.String({
  ref: 'RepositoryName',
  pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
  minLength: 2,
  maxLength: 100,
})

export type RepositoryName = Static<typeof RepositoryNameSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '[0-9]{12}',
  minLength: 12,
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
  minLength: 2,
  maxLength: 50,
})

export type DomainName = Static<typeof DomainNameSchema>

export const ArnSchema = Type.String({ ref: 'Arn', pattern: '\\S+', minLength: 1, maxLength: 1011 })

export type Arn = Static<typeof ArnSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '\\P{C}*',
  maxLength: 1000,
})

export type Description = Static<typeof DescriptionSchema>

export const UpstreamRepositoryInfoSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: ' The name of an upstream repository. ' }),
      ]),
    ),
  },
  { ref: 'UpstreamRepositoryInfo', description: ' Information about an upstream repository. ' },
)

export type UpstreamRepositoryInfo = Static<typeof UpstreamRepositoryInfoSchema>

export const UpstreamRepositoryInfoListSchema = Type.Array(UpstreamRepositoryInfoSchema, {
  ref: 'UpstreamRepositoryInfoList',
})

export type UpstreamRepositoryInfoList = Static<typeof UpstreamRepositoryInfoListSchema>

export const ExternalConnectionNameSchema = Type.String({
  ref: 'ExternalConnectionName',
  pattern: '[A-Za-z0-9][A-Za-z0-9._\\-:]{1,99}',
  minLength: 2,
  maxLength: 100,
})

export type ExternalConnectionName = Static<typeof ExternalConnectionNameSchema>

export const PackageFormatSchema = Type.Union(
  [
    Type.Literal('npm'),
    Type.Literal('pypi'),
    Type.Literal('maven'),
    Type.Literal('nuget'),
    Type.Literal('generic'),
  ],
  { ref: 'PackageFormat' },
)

export type PackageFormat = Static<typeof PackageFormatSchema>

export const ExternalConnectionStatusSchema = Type.Literal('Available', {
  ref: 'ExternalConnectionStatus',
})

export type ExternalConnectionStatus = Static<typeof ExternalConnectionStatusSchema>

export const RepositoryExternalConnectionInfoSchema = Type.Object(
  {
    externalConnectionName: Type.Optional(
      Type.Intersect([
        ExternalConnectionNameSchema,
        Type.Any({
          description: ' The name of the external connection associated with a repository. ',
        }),
      ]),
    ),
    packageFormat: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({
          description:
            "<p> The package format associated with a repository's external connection. The valid package formats are: </p> <ul> <li> <p> <code>npm</code>: A Node Package Manager (npm) package. </p> </li> <li> <p> <code>pypi</code>: A Python Package Index (PyPI) package. </p> </li> <li> <p> <code>maven</code>: A Maven package that contains compiled code in a distributable format, such as a JAR file. </p> </li> <li> <p> <code>nuget</code>: A NuGet package. </p> </li> </ul>",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExternalConnectionStatusSchema,
        Type.Any({
          description:
            ' The status of the external connection of a repository. There is one valid value, <code>Available</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RepositoryExternalConnectionInfo',
    description: ' Contains information about the external connection of a repository. ',
  },
)

export type RepositoryExternalConnectionInfo = Static<typeof RepositoryExternalConnectionInfoSchema>

export const RepositoryExternalConnectionInfoListSchema = Type.Array(
  RepositoryExternalConnectionInfoSchema,
  { ref: 'RepositoryExternalConnectionInfoList' },
)

export type RepositoryExternalConnectionInfoList = Static<
  typeof RepositoryExternalConnectionInfoListSchema
>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const RepositoryDescriptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: ' The name of the repository. ' }),
      ]),
    ),
    administratorAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            ' The 12-digit account number of the Amazon Web Services account that manages the repository. ',
        }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: ' The name of the domain that contains the repository. ' }),
      ]),
    ),
    domainOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            ' The 12-digit account number of the Amazon Web Services account that owns the domain that contains the repository. It does not include dashes or spaces. ',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the repository. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' A text description of the repository. ' }),
      ]),
    ),
    upstreams: Type.Optional(
      Type.Intersect([
        UpstreamRepositoryInfoListSchema,
        Type.Any({
          description:
            ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        }),
      ]),
    ),
    externalConnections: Type.Optional(
      Type.Intersect([
        RepositoryExternalConnectionInfoListSchema,
        Type.Any({
          description: ' An array of external connections associated with the repository. ',
        }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp that represents the date and time the repository was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'RepositoryDescription',
    description:
      ' The details of a repository stored in CodeArtifact. A CodeArtifact repository contains a set of package versions, each of which maps to a set of assets. Repositories are polyglot—a single repository can contain packages of any supported type. Each repository exposes endpoints for fetching and publishing packages using tools like the <code>npm</code> CLI, the Maven CLI (<code>mvn</code>), and <code>pip</code>. You can create up to 100 repositories per Amazon Web Services account. ',
  },
)

export type RepositoryDescription = Static<typeof RepositoryDescriptionSchema>

export const AssociateExternalConnectionResultSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description: ' Information about the connected repository after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'AssociateExternalConnectionResult' },
)

export type AssociateExternalConnectionResult = Static<
  typeof AssociateExternalConnectionResultSchema
>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const PackageVersionStatusSchema = Type.Union(
  [
    Type.Literal('Published'),
    Type.Literal('Unfinished'),
    Type.Literal('Unlisted'),
    Type.Literal('Archived'),
    Type.Literal('Disposed'),
    Type.Literal('Deleted'),
  ],
  { ref: 'PackageVersionStatus' },
)

export type PackageVersionStatus = Static<typeof PackageVersionStatusSchema>

export const SuccessfulPackageVersionInfoSchema = Type.Object(
  {
    revision: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The revision of a package version. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PackageVersionStatusSchema,
        Type.Any({ description: ' The status of a package version. ' }),
      ]),
    ),
  },
  {
    ref: 'SuccessfulPackageVersionInfo',
    description: ' Contains the revision and status of a package version. ',
  },
)

export type SuccessfulPackageVersionInfo = Static<typeof SuccessfulPackageVersionInfoSchema>

export const SuccessfulPackageVersionInfoMapSchema = Type.Record(
  Type.String(),
  SuccessfulPackageVersionInfoSchema,
  { ref: 'SuccessfulPackageVersionInfoMap' },
)

export type SuccessfulPackageVersionInfoMap = Static<typeof SuccessfulPackageVersionInfoMapSchema>

export const PackageVersionErrorCodeSchema = Type.Union(
  [
    Type.Literal('ALREADY_EXISTS'),
    Type.Literal('MISMATCHED_REVISION'),
    Type.Literal('MISMATCHED_STATUS'),
    Type.Literal('NOT_ALLOWED'),
    Type.Literal('NOT_FOUND'),
    Type.Literal('SKIPPED'),
  ],
  { ref: 'PackageVersionErrorCode' },
)

export type PackageVersionErrorCode = Static<typeof PackageVersionErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const PackageVersionErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Intersect([
        PackageVersionErrorCodeSchema,
        Type.Any({
          description:
            '<p> The error code associated with the error. Valid error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: ' The error message associated with the error. ' }),
      ]),
    ),
  },
  { ref: 'PackageVersionError', description: 'l An error associated with package. ' },
)

export type PackageVersionError = Static<typeof PackageVersionErrorSchema>

export const PackageVersionErrorMapSchema = Type.Record(Type.String(), PackageVersionErrorSchema, {
  ref: 'PackageVersionErrorMap',
})

export type PackageVersionErrorMap = Static<typeof PackageVersionErrorMapSchema>

export const CopyPackageVersionsResultSchema = Type.Object(
  {
    successfulVersions: Type.Optional(
      Type.Intersect([
        SuccessfulPackageVersionInfoMapSchema,
        Type.Any({
          description:
            ' A list of the package versions that were successfully copied to your repository. ',
        }),
      ]),
    ),
    failedVersions: Type.Optional(
      Type.Intersect([
        PackageVersionErrorMapSchema,
        Type.Any({
          description:
            '<p> A map of package versions that failed to copy and their error codes. The possible error codes are in the <code>PackageVersionError</code> data type. They are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CopyPackageVersionsResult' },
)

export type CopyPackageVersionsResult = Static<typeof CopyPackageVersionsResultSchema>

export const PackageVersionSchema = Type.String({
  ref: 'PackageVersion',
  pattern: '[^#/\\s]+',
  minLength: 1,
  maxLength: 255,
})

export type PackageVersion = Static<typeof PackageVersionSchema>

export const PackageVersionRevisionSchema = Type.String({
  ref: 'PackageVersionRevision',
  pattern: '\\S+',
  minLength: 1,
  maxLength: 50,
})

export type PackageVersionRevision = Static<typeof PackageVersionRevisionSchema>

export const DomainStatusSchema = Type.Union([Type.Literal('Active'), Type.Literal('Deleted')], {
  ref: 'DomainStatus',
})

export type DomainStatus = Static<typeof DomainStatusSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const DomainDescriptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: ' The name of the domain. ' })]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The Amazon Web Services account ID that owns the domain. ' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the domain. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DomainStatusSchema,
        Type.Any({ description: ' The current status of a domain. ' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' A timestamp that represents the date and time the domain was created. ',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: ' The ARN of an Key Management Service (KMS) key associated with a domain. ',
        }),
      ]),
    ),
    repositoryCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: ' The number of repositories in the domain. ' }),
      ]),
    ),
    assetSizeBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: ' The total size of all assets in the domain. ' }),
      ]),
    ),
    s3BucketArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket that is used to store package assets in the domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'DomainDescription',
    description:
      ' Information about a domain. A domain is a container for repositories. When you create a domain, it is empty until you add one or more repositories. ',
  },
)

export type DomainDescription = Static<typeof DomainDescriptionSchema>

export const CreateDomainResultSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.Intersect([
        DomainDescriptionSchema,
        Type.Any({
          description:
            ' Contains information about the created domain after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainResult' },
)

export type CreateDomainResult = Static<typeof CreateDomainResultSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '\\P{C}+',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '\\P{C}*',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })]),
    value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The tag value.' })]),
  },
  {
    ref: 'Tag',
    description:
      'A tag is a key-value pair that can be used to manage, search for, or filter resources in CodeArtifact.',
  },
)

export type Tag = Static<typeof TagSchema>

export const CreateRepositoryResultSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description: ' Information about the created repository after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateRepositoryResult' },
)

export type CreateRepositoryResult = Static<typeof CreateRepositoryResultSchema>

export const UpstreamRepositorySchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: ' The name of an upstream repository. ' }),
    ]),
  },
  {
    ref: 'UpstreamRepository',
    description:
      ' Information about an upstream repository. A list of <code>UpstreamRepository</code> objects is an input parameter to <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_CreateRepository.html">CreateRepository</a> and <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdateRepository.html">UpdateRepository</a>. ',
  },
)

export type UpstreamRepository = Static<typeof UpstreamRepositorySchema>

export const DeleteDomainResultSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.Intersect([
        DomainDescriptionSchema,
        Type.Any({
          description:
            ' Contains information about the deleted domain after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDomainResult' },
)

export type DeleteDomainResult = Static<typeof DeleteDomainResultSchema>

export const PolicyRevisionSchema = Type.String({
  ref: 'PolicyRevision',
  pattern: '\\S+',
  minLength: 1,
  maxLength: 100,
})

export type PolicyRevision = Static<typeof PolicyRevisionSchema>

export const PolicyDocumentSchema = Type.String({
  ref: 'PolicyDocument',
  pattern: '[\\P{C}\\s]+',
  minLength: 1,
  maxLength: 7168,
})

export type PolicyDocument = Static<typeof PolicyDocumentSchema>

export const ResourcePolicySchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: ' The ARN of the resource associated with the resource policy ' }),
      ]),
    ),
    revision: Type.Optional(
      Type.Intersect([
        PolicyRevisionSchema,
        Type.Any({ description: ' The current revision of the resource policy. ' }),
      ]),
    ),
    document: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: ' The resource policy formatted in JSON. ' }),
      ]),
    ),
  },
  {
    ref: 'ResourcePolicy',
    description:
      ' An CodeArtifact resource policy that contains a resource ARN, document details, and a revision. ',
  },
)

export type ResourcePolicy = Static<typeof ResourcePolicySchema>

export const DeleteDomainPermissionsPolicyResultSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({
          description:
            ' Information about the deleted resource policy after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDomainPermissionsPolicyResult' },
)

export type DeleteDomainPermissionsPolicyResult = Static<
  typeof DeleteDomainPermissionsPolicyResultSchema
>

export const PackageNamespaceSchema = Type.String({
  ref: 'PackageNamespace',
  pattern: '[^#/\\s]+',
  minLength: 1,
  maxLength: 255,
})

export type PackageNamespace = Static<typeof PackageNamespaceSchema>

export const PackageNameSchema = Type.String({
  ref: 'PackageName',
  pattern: '[^#/\\s]+',
  minLength: 1,
  maxLength: 255,
})

export type PackageName = Static<typeof PackageNameSchema>

export const AllowPublishSchema = Type.Union([Type.Literal('ALLOW'), Type.Literal('BLOCK')], {
  ref: 'AllowPublish',
})

export type AllowPublish = Static<typeof AllowPublishSchema>

export const AllowUpstreamSchema = Type.Union([Type.Literal('ALLOW'), Type.Literal('BLOCK')], {
  ref: 'AllowUpstream',
})

export type AllowUpstream = Static<typeof AllowUpstreamSchema>

export const PackageOriginRestrictionsSchema = Type.Object(
  {
    publish: Type.Intersect([
      AllowPublishSchema,
      Type.Any({
        description:
          'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
      }),
    ]),
    upstream: Type.Intersect([
      AllowUpstreamSchema,
      Type.Any({
        description:
          'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
      }),
    ]),
  },
  {
    ref: 'PackageOriginRestrictions',
    description:
      'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
  },
)

export type PackageOriginRestrictions = Static<typeof PackageOriginRestrictionsSchema>

export const PackageOriginConfigurationSchema = Type.Object(
  {
    restrictions: Type.Optional(
      Type.Intersect([
        PackageOriginRestrictionsSchema,
        Type.Any({
          description:
            'A <code>PackageOriginRestrictions</code> object that contains information about the upstream and publish package origin configuration for the package.',
        }),
      ]),
    ),
  },
  {
    ref: 'PackageOriginConfiguration',
    description: 'Details about the package origin configuration of a package.',
  },
)

export type PackageOriginConfiguration = Static<typeof PackageOriginConfigurationSchema>

export const PackageSummarySchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({ description: ' The format of the package. ' }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
        }),
      ]),
    ),
    package: Type.Optional(
      Type.Intersect([PackageNameSchema, Type.Any({ description: ' The name of the package. ' })]),
    ),
    originConfiguration: Type.Optional(
      Type.Intersect([
        PackageOriginConfigurationSchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the upstream and publish package origin restrictions.',
        }),
      ]),
    ),
  },
  {
    ref: 'PackageSummary',
    description: ' Details about a package, including its format, namespace, and name. ',
  },
)

export type PackageSummary = Static<typeof PackageSummarySchema>

export const DeletePackageResultSchema = Type.Object(
  { deletedPackage: Type.Optional(PackageSummarySchema) },
  { ref: 'DeletePackageResult' },
)

export type DeletePackageResult = Static<typeof DeletePackageResultSchema>

export const DeletePackageVersionsResultSchema = Type.Object(
  {
    successfulVersions: Type.Optional(
      Type.Intersect([
        SuccessfulPackageVersionInfoMapSchema,
        Type.Any({
          description:
            ' A list of the package versions that were successfully deleted. The status of every successful version will be <code>Deleted</code>. ',
        }),
      ]),
    ),
    failedVersions: Type.Optional(
      Type.Intersect([
        PackageVersionErrorMapSchema,
        Type.Any({
          description:
            '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the deleted package that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeletePackageVersionsResult' },
)

export type DeletePackageVersionsResult = Static<typeof DeletePackageVersionsResultSchema>

export const DeleteRepositoryResultSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description: ' Information about the deleted repository after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRepositoryResult' },
)

export type DeleteRepositoryResult = Static<typeof DeleteRepositoryResultSchema>

export const DeleteRepositoryPermissionsPolicyResultSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({
          description: ' Information about the deleted policy after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRepositoryPermissionsPolicyResult' },
)

export type DeleteRepositoryPermissionsPolicyResult = Static<
  typeof DeleteRepositoryPermissionsPolicyResultSchema
>

export const DescribeDomainResultSchema = Type.Object(
  { domain: Type.Optional(DomainDescriptionSchema) },
  { ref: 'DescribeDomainResult' },
)

export type DescribeDomainResult = Static<typeof DescribeDomainResultSchema>

export const PackageDescriptionSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({ description: 'A format that specifies the type of the package.' }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([PackageNameSchema, Type.Any({ description: 'The name of the package.' })]),
    ),
    originConfiguration: Type.Optional(
      Type.Intersect([
        PackageOriginConfigurationSchema,
        Type.Any({ description: 'The package origin configuration for the package.' }),
      ]),
    ),
  },
  { ref: 'PackageDescription', description: 'Details about a package.' },
)

export type PackageDescription = Static<typeof PackageDescriptionSchema>

export const DescribePackageResultSchema = Type.Object(
  {
    package: Type.Intersect([
      PackageDescriptionSchema,
      Type.Any({
        description:
          'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDescription.html">PackageDescription</a> object that contains information about the requested package.',
      }),
    ]),
  },
  { ref: 'DescribePackageResult' },
)

export type DescribePackageResult = Static<typeof DescribePackageResultSchema>

export const String255Schema = Type.String({ ref: 'String255', minLength: 1, maxLength: 255 })

export type String255 = Static<typeof String255Schema>

export const LicenseInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' Name of the license. ' })]),
    ),
    url: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The URL for license data. ' })]),
    ),
  },
  { ref: 'LicenseInfo', description: ' Details of the license data. ' },
)

export type LicenseInfo = Static<typeof LicenseInfoSchema>

export const LicenseInfoListSchema = Type.Array(LicenseInfoSchema, { ref: 'LicenseInfoList' })

export type LicenseInfoList = Static<typeof LicenseInfoListSchema>

export const DomainEntryPointSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({
          description: 'The name of the repository that a package was originally published to.',
        }),
      ]),
    ),
    externalConnectionName: Type.Optional(
      Type.Intersect([
        ExternalConnectionNameSchema,
        Type.Any({
          description: 'The name of the external connection that a package was ingested from.',
        }),
      ]),
    ),
  },
  {
    ref: 'DomainEntryPoint',
    description:
      'Information about how a package originally entered the CodeArtifact domain. For packages published directly to CodeArtifact, the entry point is the repository it was published to. For packages ingested from an external repository, the entry point is the external connection that it was ingested from. An external connection is a CodeArtifact repository that is connected to an external repository such as the npm registry or NuGet gallery.',
  },
)

export type DomainEntryPoint = Static<typeof DomainEntryPointSchema>

export const PackageVersionOriginTypeSchema = Type.Union(
  [Type.Literal('INTERNAL'), Type.Literal('EXTERNAL'), Type.Literal('UNKNOWN')],
  { ref: 'PackageVersionOriginType' },
)

export type PackageVersionOriginType = Static<typeof PackageVersionOriginTypeSchema>

export const PackageVersionOriginSchema = Type.Object(
  {
    domainEntryPoint: Type.Optional(
      Type.Intersect([
        DomainEntryPointSchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainEntryPoint.html">DomainEntryPoint</a> object that contains information about from which repository or external connection the package version was added to the domain.',
        }),
      ]),
    ),
    originType: Type.Optional(
      Type.Intersect([
        PackageVersionOriginTypeSchema,
        Type.Any({
          description:
            'Describes how the package version was originally added to the domain. An <code>INTERNAL</code> origin type means the package version was published directly to a repository in the domain. An <code>EXTERNAL</code> origin type means the package version was ingested from an external connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'PackageVersionOrigin',
    description: 'Information about how a package version was added to a repository.',
  },
)

export type PackageVersionOrigin = Static<typeof PackageVersionOriginSchema>

export const PackageVersionDescriptionSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({ description: ' The format of the package version. ' }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package version. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
        }),
      ]),
    ),
    packageName: Type.Optional(
      Type.Intersect([
        PackageNameSchema,
        Type.Any({ description: ' The name of the requested package. ' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        String255Schema,
        Type.Any({
          description:
            " The name of the package that is displayed. The <code>displayName</code> varies depending on the package version's format. For example, if an npm package is named <code>ui</code>, is in the namespace <code>vue</code>, and has the format <code>npm</code>, then the <code>displayName</code> is <code>@vue/ui</code>. ",
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        PackageVersionSchema,
        Type.Any({ description: ' The version of the package. ' }),
      ]),
    ),
    summary: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " A summary of the package version. The summary is extracted from the package. The information in and detail level of the summary depends on the package version's format. ",
        }),
      ]),
    ),
    homePage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The homepage associated with the package. ' }),
      ]),
    ),
    sourceCodeRepository: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The repository for the source code in the package version, or the source code used to build it. ',
        }),
      ]),
    ),
    publishedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' A timestamp that contains the date and time the package version was published. ',
        }),
      ]),
    ),
    licenses: Type.Optional(
      Type.Intersect([
        LicenseInfoListSchema,
        Type.Any({
          description: ' Information about licenses associated with the package version. ',
        }),
      ]),
    ),
    revision: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionSchema,
        Type.Any({ description: ' The revision of the package version. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PackageVersionStatusSchema,
        Type.Any({ description: ' A string that contains the status of the package version. ' }),
      ]),
    ),
    origin: Type.Optional(
      Type.Intersect([
        PackageVersionOriginSchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
        }),
      ]),
    ),
  },
  { ref: 'PackageVersionDescription', description: ' Details about a package version. ' },
)

export type PackageVersionDescription = Static<typeof PackageVersionDescriptionSchema>

export const DescribePackageVersionResultSchema = Type.Object(
  {
    packageVersion: Type.Intersect([
      PackageVersionDescriptionSchema,
      Type.Any({
        description:
          ' A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionDescription.html">PackageVersionDescription</a> object that contains information about the requested package version. ',
      }),
    ]),
  },
  { ref: 'DescribePackageVersionResult' },
)

export type DescribePackageVersionResult = Static<typeof DescribePackageVersionResultSchema>

export const DescribeRepositoryResultSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description:
            ' A <code>RepositoryDescription</code> object that contains the requested repository information. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRepositoryResult' },
)

export type DescribeRepositoryResult = Static<typeof DescribeRepositoryResultSchema>

export const DisassociateExternalConnectionResultSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description: ' The repository associated with the removed external connection. ',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateExternalConnectionResult' },
)

export type DisassociateExternalConnectionResult = Static<
  typeof DisassociateExternalConnectionResultSchema
>

export const DisposePackageVersionsResultSchema = Type.Object(
  {
    successfulVersions: Type.Optional(
      Type.Intersect([
        SuccessfulPackageVersionInfoMapSchema,
        Type.Any({
          description: ' A list of the package versions that were successfully disposed. ',
        }),
      ]),
    ),
    failedVersions: Type.Optional(
      Type.Intersect([
        PackageVersionErrorMapSchema,
        Type.Any({
          description:
            '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the disposed package versions that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DisposePackageVersionsResult' },
)

export type DisposePackageVersionsResult = Static<typeof DisposePackageVersionsResultSchema>

export const GetAuthorizationTokenResultSchema = Type.Object(
  {
    authorizationToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The returned authentication token. ' }),
      ]),
    ),
    expiration: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' A timestamp that specifies the date and time the authorization token expires. ',
        }),
      ]),
    ),
  },
  { ref: 'GetAuthorizationTokenResult' },
)

export type GetAuthorizationTokenResult = Static<typeof GetAuthorizationTokenResultSchema>

export const GetDomainPermissionsPolicyResultSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({ description: ' The returned resource policy. ' }),
      ]),
    ),
  },
  { ref: 'GetDomainPermissionsPolicyResult' },
)

export type GetDomainPermissionsPolicyResult = Static<typeof GetDomainPermissionsPolicyResultSchema>

export const AssetSchema = Type.String({ ref: 'Asset' })

export type Asset = Static<typeof AssetSchema>

export const GetPackageVersionAssetResultSchema = Type.Object(
  {
    asset: Type.Optional(
      Type.Intersect([
        AssetSchema,
        Type.Any({ description: ' The binary file, or asset, that is downloaded.' }),
      ]),
    ),
  },
  { ref: 'GetPackageVersionAssetResult' },
)

export type GetPackageVersionAssetResult = Static<typeof GetPackageVersionAssetResultSchema>

export const GetPackageVersionReadmeResultSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({ description: ' The format of the package with the requested readme file. ' }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package version with the requested readme file. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        }),
      ]),
    ),
    package: Type.Optional(
      Type.Intersect([
        PackageNameSchema,
        Type.Any({
          description: ' The name of the package that contains the returned readme file. ',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        PackageVersionSchema,
        Type.Any({ description: ' The version of the package with the requested readme file. ' }),
      ]),
    ),
    versionRevision: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionSchema,
        Type.Any({ description: ' The current revision associated with the package version. ' }),
      ]),
    ),
    readme: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The text of the returned readme file. ' }),
      ]),
    ),
  },
  { ref: 'GetPackageVersionReadmeResult' },
)

export type GetPackageVersionReadmeResult = Static<typeof GetPackageVersionReadmeResultSchema>

export const GetRepositoryEndpointResultSchema = Type.Object(
  {
    repositoryEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' A string that specifies the URL of the returned endpoint. ' }),
      ]),
    ),
  },
  { ref: 'GetRepositoryEndpointResult' },
)

export type GetRepositoryEndpointResult = Static<typeof GetRepositoryEndpointResultSchema>

export const GetRepositoryPermissionsPolicyResultSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({ description: ' The returned resource policy. ' }),
      ]),
    ),
  },
  { ref: 'GetRepositoryPermissionsPolicyResult' },
)

export type GetRepositoryPermissionsPolicyResult = Static<
  typeof GetRepositoryPermissionsPolicyResultSchema
>

export const DomainSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: ' The name of the domain. ' })]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: ' The ARN of the domain. ' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DomainStatusSchema,
        Type.Any({ description: ' A string that contains the status of the domain. ' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' A timestamp that contains the date and time the domain was created. ',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: ' The key used to encrypt the domain. ' }),
      ]),
    ),
  },
  {
    ref: 'DomainSummary',
    description:
      ' Information about a domain, including its name, Amazon Resource Name (ARN), and status. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListDomains.html">ListDomains</a> operation returns a list of <code>DomainSummary</code> objects. ',
  },
)

export type DomainSummary = Static<typeof DomainSummarySchema>

export const DomainSummaryListSchema = Type.Array(DomainSummarySchema, { ref: 'DomainSummaryList' })

export type DomainSummaryList = Static<typeof DomainSummaryListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '\\S+',
  minLength: 1,
  maxLength: 2000,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListDomainsResultSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Intersect([
        DomainSummaryListSchema,
        Type.Any({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainSummary.html">DomainSummary</a> objects. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainsResult' },
)

export type ListDomainsResult = Static<typeof ListDomainsResultSchema>

export const AssetNameSchema = Type.String({
  ref: 'AssetName',
  pattern: '\\P{C}+',
  minLength: 1,
  maxLength: 255,
})

export type AssetName = Static<typeof AssetNameSchema>

export const LongOptionalSchema = Type.Integer({ ref: 'LongOptional' })

export type LongOptional = Static<typeof LongOptionalSchema>

export const HashValueSchema = Type.String({
  ref: 'HashValue',
  pattern: '[0-9a-f]+',
  minLength: 32,
  maxLength: 512,
})

export type HashValue = Static<typeof HashValueSchema>

export const AssetHashesSchema = Type.Record(Type.String(), HashValueSchema, { ref: 'AssetHashes' })

export type AssetHashes = Static<typeof AssetHashesSchema>

export const AssetSummarySchema = Type.Object(
  {
    name: Type.Intersect([AssetNameSchema, Type.Any({ description: ' The name of the asset. ' })]),
    size: Type.Optional(
      Type.Intersect([LongOptionalSchema, Type.Any({ description: ' The size of the asset. ' })]),
    ),
    hashes: Type.Optional(
      Type.Intersect([AssetHashesSchema, Type.Any({ description: ' The hashes of the asset. ' })]),
    ),
  },
  { ref: 'AssetSummary', description: ' Contains details about a package version asset. ' },
)

export type AssetSummary = Static<typeof AssetSummarySchema>

export const AssetSummaryListSchema = Type.Array(AssetSummarySchema, { ref: 'AssetSummaryList' })

export type AssetSummaryList = Static<typeof AssetSummaryListSchema>

export const ListPackageVersionAssetsResultSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({
          description:
            ' The format of the package that contains the requested package version assets. ',
        }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package version that contains the requested package version assets. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        }),
      ]),
    ),
    package: Type.Optional(
      Type.Intersect([
        PackageNameSchema,
        Type.Any({
          description:
            ' The name of the package that contains the requested package version assets. ',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        PackageVersionSchema,
        Type.Any({
          description: ' The version of the package associated with the requested assets. ',
        }),
      ]),
    ),
    versionRevision: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionSchema,
        Type.Any({ description: ' The current revision associated with the package version. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
      ]),
    ),
    assets: Type.Optional(
      Type.Intersect([
        AssetSummaryListSchema,
        Type.Any({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> objects. ',
        }),
      ]),
    ),
  },
  { ref: 'ListPackageVersionAssetsResult' },
)

export type ListPackageVersionAssetsResult = Static<typeof ListPackageVersionAssetsResultSchema>

export const PackageDependencySchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package that this package depends on. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
        }),
      ]),
    ),
    package: Type.Optional(
      Type.Intersect([
        PackageNameSchema,
        Type.Any({ description: ' The name of the package that this package depends on. ' }),
      ]),
    ),
    dependencyType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p> The type of a package dependency. The possible values depend on the package type.</p> <ul> <li> <p>npm: <code>regular</code>, <code>dev</code>, <code>peer</code>, <code>optional</code> </p> </li> <li> <p>maven: <code>optional</code>, <code>parent</code>, <code>compile</code>, <code>runtime</code>, <code>test</code>, <code>system</code>, <code>provided</code>.</p> <note> <p>Note that <code>parent</code> is not a regular Maven dependency type; instead this is extracted from the <code>&lt;parent&gt;</code> element if one is defined in the package version's POM file.</p> </note> </li> <li> <p>nuget: The <code>dependencyType</code> field is never set for NuGet packages.</p> </li> <li> <p>pypi: <code>Requires-Dist</code> </p> </li> </ul>",
        }),
      ]),
    ),
    versionRequirement: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The required version, or version range, of the package that this package depends on. The version format is specific to the package type. For example, the following are possible valid required versions: <code>1.2.3</code>, <code>^2.3.4</code>, or <code>4.x</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'PackageDependency', description: ' Details about a package dependency. ' },
)

export type PackageDependency = Static<typeof PackageDependencySchema>

export const PackageDependencyListSchema = Type.Array(PackageDependencySchema, {
  ref: 'PackageDependencyList',
})

export type PackageDependencyList = Static<typeof PackageDependencyListSchema>

export const ListPackageVersionDependenciesResultSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({
          description:
            ' A format that specifies the type of the package that contains the returned dependencies. ',
        }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package version that contains the returned dependencies. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        }),
      ]),
    ),
    package: Type.Optional(
      Type.Intersect([
        PackageNameSchema,
        Type.Any({
          description:
            ' The name of the package that contains the returned package versions dependencies. ',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        PackageVersionSchema,
        Type.Any({ description: ' The version of the package that is specified in the request. ' }),
      ]),
    ),
    versionRevision: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionSchema,
        Type.Any({ description: ' The current revision associated with the package version. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        }),
      ]),
    ),
    dependencies: Type.Optional(
      Type.Intersect([
        PackageDependencyListSchema,
        Type.Any({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDependency.html">PackageDependency</a> objects. ',
        }),
      ]),
    ),
  },
  { ref: 'ListPackageVersionDependenciesResult' },
)

export type ListPackageVersionDependenciesResult = Static<
  typeof ListPackageVersionDependenciesResultSchema
>

export const PackageVersionSummarySchema = Type.Object(
  {
    version: Type.Intersect([
      PackageVersionSchema,
      Type.Any({ description: ' Information about a package version. ' }),
    ]),
    revision: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionSchema,
        Type.Any({ description: ' The revision associated with a package version. ' }),
      ]),
    ),
    status: Type.Intersect([
      PackageVersionStatusSchema,
      Type.Any({
        description:
          ' A string that contains the status of the package version. It can be one of the following: ',
      }),
    ]),
    origin: Type.Optional(
      Type.Intersect([
        PackageVersionOriginSchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
        }),
      ]),
    ),
  },
  {
    ref: 'PackageVersionSummary',
    description:
      ' Details about a package version, including its status, version, and revision. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a> operation returns a list of <code>PackageVersionSummary</code> objects. ',
  },
)

export type PackageVersionSummary = Static<typeof PackageVersionSummarySchema>

export const PackageVersionSummaryListSchema = Type.Array(PackageVersionSummarySchema, {
  ref: 'PackageVersionSummaryList',
})

export type PackageVersionSummaryList = Static<typeof PackageVersionSummaryListSchema>

export const ListPackageVersionsResultSchema = Type.Object(
  {
    defaultDisplayVersion: Type.Optional(
      Type.Intersect([
        PackageVersionSchema,
        Type.Any({
          description:
            "<p> The default package version to display. This depends on the package format: </p> <ul> <li> <p> For Maven and PyPI packages, it's the most recently published package version. </p> </li> <li> <p> For npm packages, it's the version referenced by the <code>latest</code> tag. If the <code>latest</code> tag is not set, it's the most recently published package version. </p> </li> </ul>",
        }),
      ]),
    ),
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({ description: ' A format of the package. ' }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({
          description:
            '<p>The namespace of the package that contains the requested package versions. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
        }),
      ]),
    ),
    package: Type.Optional(
      Type.Intersect([PackageNameSchema, Type.Any({ description: ' The name of the package. ' })]),
    ),
    versions: Type.Optional(
      Type.Intersect([
        PackageVersionSummaryListSchema,
        Type.Any({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionSummary.html">PackageVersionSummary</a> objects. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListPackageVersionsResult' },
)

export type ListPackageVersionsResult = Static<typeof ListPackageVersionsResultSchema>

export const PackageSummaryListSchema = Type.Array(PackageSummarySchema, {
  ref: 'PackageSummaryList',
})

export type PackageSummaryList = Static<typeof PackageSummaryListSchema>

export const ListPackagesResultSchema = Type.Object(
  {
    packages: Type.Optional(
      Type.Intersect([
        PackageSummaryListSchema,
        Type.Any({
          description:
            ' The list of returned <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageSummary.html">PackageSummary</a> objects. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListPackagesResult' },
)

export type ListPackagesResult = Static<typeof ListPackagesResultSchema>

export const RepositorySummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: ' The name of the repository. ' }),
      ]),
    ),
    administratorAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: ' The Amazon Web Services account ID that manages the repository. ',
        }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: ' The name of the domain that contains the repository. ' }),
      ]),
    ),
    domainOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: ' The ARN of the repository. ' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description of the repository. ' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp that represents the date and time the repository was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'RepositorySummary',
    description:
      ' Details about a repository, including its Amazon Resource Name (ARN), description, and domain information. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListRepositories.html">ListRepositories</a> operation returns a list of <code>RepositorySummary</code> objects. ',
  },
)

export type RepositorySummary = Static<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = Type.Array(RepositorySummarySchema, {
  ref: 'RepositorySummaryList',
})

export type RepositorySummaryList = Static<typeof RepositorySummaryListSchema>

export const ListRepositoriesResultSchema = Type.Object(
  {
    repositories: Type.Optional(
      Type.Intersect([
        RepositorySummaryListSchema,
        Type.Any({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_RepositorySummary.html">RepositorySummary</a> objects. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListRepositoriesResult' },
)

export type ListRepositoriesResult = Static<typeof ListRepositoriesResultSchema>

export const ListRepositoriesInDomainResultSchema = Type.Object(
  {
    repositories: Type.Optional(
      Type.Intersect([
        RepositorySummaryListSchema,
        Type.Any({ description: ' The returned list of repositories. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListRepositoriesInDomainResult' },
)

export type ListRepositoriesInDomainResult = Static<typeof ListRepositoriesInDomainResultSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of tag key and value pairs associated with the specified resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResult' },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const PublishPackageVersionResultSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        PackageFormatSchema,
        Type.Any({ description: 'The format of the package version.' }),
      ]),
    ),
    namespace: Type.Optional(
      Type.Intersect([
        PackageNamespaceSchema,
        Type.Any({ description: 'The namespace of the package version.' }),
      ]),
    ),
    package: Type.Optional(
      Type.Intersect([PackageNameSchema, Type.Any({ description: 'The name of the package.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        PackageVersionSchema,
        Type.Any({ description: 'The version of the package.' }),
      ]),
    ),
    versionRevision: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionSchema,
        Type.Any({ description: 'The revision of the package version.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PackageVersionStatusSchema,
        Type.Any({
          description:
            'A string that contains the status of the package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/packages-overview.html#package-version-status.html#package-version-status">Package version status</a> in the <i>CodeArtifact User Guide</i>.',
        }),
      ]),
    ),
    asset: Type.Optional(
      Type.Intersect([
        AssetSummarySchema,
        Type.Any({
          description:
            'An <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> for the published asset.',
        }),
      ]),
    ),
  },
  { ref: 'PublishPackageVersionResult' },
)

export type PublishPackageVersionResult = Static<typeof PublishPackageVersionResultSchema>

export const PutDomainPermissionsPolicyResultSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({
          description: ' The resource policy that was set after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'PutDomainPermissionsPolicyResult' },
)

export type PutDomainPermissionsPolicyResult = Static<typeof PutDomainPermissionsPolicyResultSchema>

export const PutPackageOriginConfigurationResultSchema = Type.Object(
  {
    originConfiguration: Type.Optional(
      Type.Intersect([
        PackageOriginConfigurationSchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that describes the origin configuration set for the package. It contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that describes how new versions of the package can be introduced to the repository.',
        }),
      ]),
    ),
  },
  { ref: 'PutPackageOriginConfigurationResult' },
)

export type PutPackageOriginConfigurationResult = Static<
  typeof PutPackageOriginConfigurationResultSchema
>

export const PutRepositoryPermissionsPolicyResultSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({
          description: ' The resource policy that was set after processing the request. ',
        }),
      ]),
    ),
  },
  { ref: 'PutRepositoryPermissionsPolicyResult' },
)

export type PutRepositoryPermissionsPolicyResult = Static<
  typeof PutRepositoryPermissionsPolicyResultSchema
>

export const TagResourceResultSchema = Type.Object({}, { ref: 'TagResourceResult' })

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = Type.Object({}, { ref: 'UntagResourceResult' })

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const UpdatePackageVersionsStatusResultSchema = Type.Object(
  {
    successfulVersions: Type.Optional(
      Type.Intersect([
        SuccessfulPackageVersionInfoMapSchema,
        Type.Any({
          description:
            ' A list of <code>PackageVersionError</code> objects, one for each package version with a status that failed to update. ',
        }),
      ]),
    ),
    failedVersions: Type.Optional(
      Type.Intersect([
        PackageVersionErrorMapSchema,
        Type.Any({
          description:
            ' A list of <code>SuccessfulPackageVersionInfo</code> objects, one for each package version with a status that successfully updated. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePackageVersionsStatusResult' },
)

export type UpdatePackageVersionsStatusResult = Static<
  typeof UpdatePackageVersionsStatusResultSchema
>

export const UpdateRepositoryResultSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({ description: ' The updated repository. ' }),
      ]),
    ),
  },
  { ref: 'UpdateRepositoryResult' },
)

export type UpdateRepositoryResult = Static<typeof UpdateRepositoryResultSchema>

export const AssociateExternalConnectionRequestSchema = Type.Object(
  {},
  { ref: 'AssociateExternalConnectionRequest' },
)

export type AssociateExternalConnectionRequest = Static<
  typeof AssociateExternalConnectionRequestSchema
>

export const AuthorizationTokenDurationSecondsSchema = Type.Integer({
  ref: 'AuthorizationTokenDurationSeconds',
  minimum: 0,
  maximum: 43200,
})

export type AuthorizationTokenDurationSeconds = Static<
  typeof AuthorizationTokenDurationSecondsSchema
>

export const BooleanOptionalSchema = Type.Boolean({ ref: 'BooleanOptional' })

export type BooleanOptional = Static<typeof BooleanOptionalSchema>

export const PackageVersionListSchema = Type.Array(PackageVersionSchema, {
  ref: 'PackageVersionList',
  maxItems: 100,
})

export type PackageVersionList = Static<typeof PackageVersionListSchema>

export const PackageVersionRevisionMapSchema = Type.Record(
  Type.String(),
  PackageVersionRevisionSchema,
  { ref: 'PackageVersionRevisionMap' },
)

export type PackageVersionRevisionMap = Static<typeof PackageVersionRevisionMapSchema>

export const CopyPackageVersionsRequestSchema = Type.Object(
  {
    versions: Type.Optional(
      Type.Intersect([
        PackageVersionListSchema,
        Type.Any({
          description:
            '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        }),
      ]),
    ),
    versionRevisions: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionMapSchema,
        Type.Any({
          description:
            '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        }),
      ]),
    ),
    allowOverwrite: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
        }),
      ]),
    ),
    includeFromUpstream: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'CopyPackageVersionsRequest' },
)

export type CopyPackageVersionsRequest = Static<typeof CopyPackageVersionsRequestSchema>

export const CreateDomainRequestSchema = Type.Object(
  {
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tag key-value pairs for the domain.' }),
      ]),
    ),
  },
  { ref: 'CreateDomainRequest' },
)

export type CreateDomainRequest = Static<typeof CreateDomainRequestSchema>

export const UpstreamRepositoryListSchema = Type.Array(UpstreamRepositorySchema, {
  ref: 'UpstreamRepositoryList',
})

export type UpstreamRepositoryList = Static<typeof UpstreamRepositoryListSchema>

export const CreateRepositoryRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' A description of the created repository. ' }),
      ]),
    ),
    upstreams: Type.Optional(
      Type.Intersect([
        UpstreamRepositoryListSchema,
        Type.Any({
          description:
            ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tag key-value pairs for the repository.' }),
      ]),
    ),
  },
  { ref: 'CreateRepositoryRequest' },
)

export type CreateRepositoryRequest = Static<typeof CreateRepositoryRequestSchema>

export const DeleteDomainPermissionsPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDomainPermissionsPolicyRequest' },
)

export type DeleteDomainPermissionsPolicyRequest = Static<
  typeof DeleteDomainPermissionsPolicyRequestSchema
>

export const DeleteDomainRequestSchema = Type.Object({}, { ref: 'DeleteDomainRequest' })

export type DeleteDomainRequest = Static<typeof DeleteDomainRequestSchema>

export const DeletePackageRequestSchema = Type.Object({}, { ref: 'DeletePackageRequest' })

export type DeletePackageRequest = Static<typeof DeletePackageRequestSchema>

export const DeletePackageVersionsRequestSchema = Type.Object(
  {
    versions: Type.Intersect([
      PackageVersionListSchema,
      Type.Any({
        description: ' An array of strings that specify the versions of the package to delete. ',
      }),
    ]),
    expectedStatus: Type.Optional(
      Type.Intersect([
        PackageVersionStatusSchema,
        Type.Any({ description: ' The expected status of the package version to delete. ' }),
      ]),
    ),
  },
  { ref: 'DeletePackageVersionsRequest' },
)

export type DeletePackageVersionsRequest = Static<typeof DeletePackageVersionsRequestSchema>

export const DeleteRepositoryPermissionsPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRepositoryPermissionsPolicyRequest' },
)

export type DeleteRepositoryPermissionsPolicyRequest = Static<
  typeof DeleteRepositoryPermissionsPolicyRequestSchema
>

export const DeleteRepositoryRequestSchema = Type.Object({}, { ref: 'DeleteRepositoryRequest' })

export type DeleteRepositoryRequest = Static<typeof DeleteRepositoryRequestSchema>

export const DescribeDomainRequestSchema = Type.Object({}, { ref: 'DescribeDomainRequest' })

export type DescribeDomainRequest = Static<typeof DescribeDomainRequestSchema>

export const DescribePackageRequestSchema = Type.Object({}, { ref: 'DescribePackageRequest' })

export type DescribePackageRequest = Static<typeof DescribePackageRequestSchema>

export const DescribePackageVersionRequestSchema = Type.Object(
  {},
  { ref: 'DescribePackageVersionRequest' },
)

export type DescribePackageVersionRequest = Static<typeof DescribePackageVersionRequestSchema>

export const DescribeRepositoryRequestSchema = Type.Object({}, { ref: 'DescribeRepositoryRequest' })

export type DescribeRepositoryRequest = Static<typeof DescribeRepositoryRequestSchema>

export const DisassociateExternalConnectionRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateExternalConnectionRequest' },
)

export type DisassociateExternalConnectionRequest = Static<
  typeof DisassociateExternalConnectionRequestSchema
>

export const DisposePackageVersionsRequestSchema = Type.Object(
  {
    versions: Type.Intersect([
      PackageVersionListSchema,
      Type.Any({ description: ' The versions of the package you want to dispose. ' }),
    ]),
    versionRevisions: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionMapSchema,
        Type.Any({ description: ' The revisions of the package versions you want to dispose. ' }),
      ]),
    ),
    expectedStatus: Type.Optional(
      Type.Intersect([
        PackageVersionStatusSchema,
        Type.Any({ description: ' The expected status of the package version to dispose. ' }),
      ]),
    ),
  },
  { ref: 'DisposePackageVersionsRequest' },
)

export type DisposePackageVersionsRequest = Static<typeof DisposePackageVersionsRequestSchema>

export const GetAuthorizationTokenRequestSchema = Type.Object(
  {},
  { ref: 'GetAuthorizationTokenRequest' },
)

export type GetAuthorizationTokenRequest = Static<typeof GetAuthorizationTokenRequestSchema>

export const GetDomainPermissionsPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetDomainPermissionsPolicyRequest' },
)

export type GetDomainPermissionsPolicyRequest = Static<
  typeof GetDomainPermissionsPolicyRequestSchema
>

export const GetPackageVersionAssetRequestSchema = Type.Object(
  {},
  { ref: 'GetPackageVersionAssetRequest' },
)

export type GetPackageVersionAssetRequest = Static<typeof GetPackageVersionAssetRequestSchema>

export const GetPackageVersionReadmeRequestSchema = Type.Object(
  {},
  { ref: 'GetPackageVersionReadmeRequest' },
)

export type GetPackageVersionReadmeRequest = Static<typeof GetPackageVersionReadmeRequestSchema>

export const GetRepositoryEndpointRequestSchema = Type.Object(
  {},
  { ref: 'GetRepositoryEndpointRequest' },
)

export type GetRepositoryEndpointRequest = Static<typeof GetRepositoryEndpointRequestSchema>

export const GetRepositoryPermissionsPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetRepositoryPermissionsPolicyRequest' },
)

export type GetRepositoryPermissionsPolicyRequest = Static<
  typeof GetRepositoryPermissionsPolicyRequestSchema
>

export const HashAlgorithmSchema = Type.Union(
  [Type.Literal('MD5'), Type.Literal('SHA-1'), Type.Literal('SHA-256'), Type.Literal('SHA-512')],
  { ref: 'HashAlgorithm' },
)

export type HashAlgorithm = Static<typeof HashAlgorithmSchema>

export const ListDomainsMaxResultsSchema = Type.Integer({
  ref: 'ListDomainsMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type ListDomainsMaxResults = Static<typeof ListDomainsMaxResultsSchema>

export const ListDomainsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        ListDomainsMaxResultsSchema,
        Type.Any({ description: ' The maximum number of results to return per page. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainsRequest' },
)

export type ListDomainsRequest = Static<typeof ListDomainsRequestSchema>

export const ListPackageVersionAssetsMaxResultsSchema = Type.Integer({
  ref: 'ListPackageVersionAssetsMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type ListPackageVersionAssetsMaxResults = Static<
  typeof ListPackageVersionAssetsMaxResultsSchema
>

export const ListPackageVersionAssetsRequestSchema = Type.Object(
  {},
  { ref: 'ListPackageVersionAssetsRequest' },
)

export type ListPackageVersionAssetsRequest = Static<typeof ListPackageVersionAssetsRequestSchema>

export const ListPackageVersionDependenciesRequestSchema = Type.Object(
  {},
  { ref: 'ListPackageVersionDependenciesRequest' },
)

export type ListPackageVersionDependenciesRequest = Static<
  typeof ListPackageVersionDependenciesRequestSchema
>

export const ListPackageVersionsMaxResultsSchema = Type.Integer({
  ref: 'ListPackageVersionsMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type ListPackageVersionsMaxResults = Static<typeof ListPackageVersionsMaxResultsSchema>

export const PackageVersionSortTypeSchema = Type.Literal('PUBLISHED_TIME', {
  ref: 'PackageVersionSortType',
})

export type PackageVersionSortType = Static<typeof PackageVersionSortTypeSchema>

export const ListPackageVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListPackageVersionsRequest' },
)

export type ListPackageVersionsRequest = Static<typeof ListPackageVersionsRequestSchema>

export const ListPackagesMaxResultsSchema = Type.Integer({
  ref: 'ListPackagesMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type ListPackagesMaxResults = Static<typeof ListPackagesMaxResultsSchema>

export const ListPackagesRequestSchema = Type.Object({}, { ref: 'ListPackagesRequest' })

export type ListPackagesRequest = Static<typeof ListPackagesRequestSchema>

export const ListRepositoriesInDomainMaxResultsSchema = Type.Integer({
  ref: 'ListRepositoriesInDomainMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type ListRepositoriesInDomainMaxResults = Static<
  typeof ListRepositoriesInDomainMaxResultsSchema
>

export const ListRepositoriesInDomainRequestSchema = Type.Object(
  {},
  { ref: 'ListRepositoriesInDomainRequest' },
)

export type ListRepositoriesInDomainRequest = Static<typeof ListRepositoriesInDomainRequestSchema>

export const ListRepositoriesMaxResultsSchema = Type.Integer({
  ref: 'ListRepositoriesMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type ListRepositoriesMaxResults = Static<typeof ListRepositoriesMaxResultsSchema>

export const ListRepositoriesRequestSchema = Type.Object({}, { ref: 'ListRepositoriesRequest' })

export type ListRepositoriesRequest = Static<typeof ListRepositoriesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const SHA256Schema = Type.String({
  ref: 'SHA256',
  pattern: '[0-9a-f]+',
  minLength: 64,
  maxLength: 64,
})

export type SHA256 = Static<typeof SHA256Schema>

export const PublishPackageVersionRequestSchema = Type.Object(
  {
    assetContent: Type.Intersect([
      AssetSchema,
      Type.Any({ description: 'The content of the asset to publish.' }),
    ]),
  },
  { ref: 'PublishPackageVersionRequest' },
)

export type PublishPackageVersionRequest = Static<typeof PublishPackageVersionRequestSchema>

export const PutDomainPermissionsPolicyRequestSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: ' The name of the domain on which to set the resource policy. ' }),
    ]),
    domainOwner: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
        }),
      ]),
    ),
    policyRevision: Type.Optional(
      Type.Intersect([
        PolicyRevisionSchema,
        Type.Any({
          description:
            " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
        }),
      ]),
    ),
    policyDocument: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({
        description:
          ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
      }),
    ]),
  },
  { ref: 'PutDomainPermissionsPolicyRequest' },
)

export type PutDomainPermissionsPolicyRequest = Static<
  typeof PutDomainPermissionsPolicyRequestSchema
>

export const PutPackageOriginConfigurationRequestSchema = Type.Object(
  {
    restrictions: Type.Intersect([
      PackageOriginRestrictionsSchema,
      Type.Any({
        description:
          '<p>A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the <code>upstream</code> and <code>publish</code> package origin restrictions. The <code>upstream</code> restriction determines if new package versions can be ingested or retained from external connections or upstream repositories. The <code>publish</code> restriction determines if new package versions can be published directly to the repository.</p> <p>You must include both the desired <code>upstream</code> and <code>publish</code> restrictions.</p>',
      }),
    ]),
  },
  { ref: 'PutPackageOriginConfigurationRequest' },
)

export type PutPackageOriginConfigurationRequest = Static<
  typeof PutPackageOriginConfigurationRequestSchema
>

export const PutRepositoryPermissionsPolicyRequestSchema = Type.Object(
  {
    policyRevision: Type.Optional(
      Type.Intersect([
        PolicyRevisionSchema,
        Type.Any({
          description:
            " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
        }),
      ]),
    ),
    policyDocument: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({
        description:
          ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
      }),
    ]),
  },
  { ref: 'PutRepositoryPermissionsPolicyRequest' },
)

export type PutRepositoryPermissionsPolicyRequest = Static<
  typeof PutRepositoryPermissionsPolicyRequestSchema
>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags you want to modify or add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description: 'The tag key for each tag that you want to remove from the resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdatePackageVersionsStatusRequestSchema = Type.Object(
  {
    versions: Type.Intersect([
      PackageVersionListSchema,
      Type.Any({
        description:
          ' An array of strings that specify the versions of the package with the statuses to update. ',
      }),
    ]),
    versionRevisions: Type.Optional(
      Type.Intersect([
        PackageVersionRevisionMapSchema,
        Type.Any({
          description:
            ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
        }),
      ]),
    ),
    expectedStatus: Type.Optional(
      Type.Intersect([
        PackageVersionStatusSchema,
        Type.Any({
          description:
            " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
        }),
      ]),
    ),
    targetStatus: Type.Intersect([
      PackageVersionStatusSchema,
      Type.Any({ description: ' The status you want to change the package version status to. ' }),
    ]),
  },
  { ref: 'UpdatePackageVersionsStatusRequest' },
)

export type UpdatePackageVersionsStatusRequest = Static<
  typeof UpdatePackageVersionsStatusRequestSchema
>

export const UpdateRepositoryRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' An updated repository description. ' }),
      ]),
    ),
    upstreams: Type.Optional(
      Type.Intersect([
        UpstreamRepositoryListSchema,
        Type.Any({
          description:
            ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRepositoryRequest' },
)

export type UpdateRepositoryRequest = Static<typeof UpdateRepositoryRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
