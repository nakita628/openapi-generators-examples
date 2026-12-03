import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RepositoryNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
  .min(2)
  .max(100)
  .meta({ ref: 'RepositoryName' })

export type RepositoryName = z.infer<typeof RepositoryNameSchema>

export const AccountIdSchema = z
  .string()
  .regex(/[0-9]{12}/)
  .length(12)
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const DomainNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
  .min(2)
  .max(50)
  .meta({ ref: 'DomainName' })

export type DomainName = z.infer<typeof DomainNameSchema>

export const ArnSchema = z.string().regex(/\S+/).min(1).max(1011).meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const DescriptionSchema = z
  .string()
  .regex(/\P{C}*/u)
  .max(1000)
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const UpstreamRepositoryInfoSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: ' The name of an upstream repository. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about an upstream repository. ' })
  .meta({ ref: 'UpstreamRepositoryInfo' })

export type UpstreamRepositoryInfo = z.infer<typeof UpstreamRepositoryInfoSchema>

export const UpstreamRepositoryInfoListSchema = z
  .array(UpstreamRepositoryInfoSchema)
  .meta({ ref: 'UpstreamRepositoryInfoList' })

export type UpstreamRepositoryInfoList = z.infer<typeof UpstreamRepositoryInfoListSchema>

export const ExternalConnectionNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
  .min(2)
  .max(100)
  .meta({ ref: 'ExternalConnectionName' })

export type ExternalConnectionName = z.infer<typeof ExternalConnectionNameSchema>

export const PackageFormatSchema = z
  .enum(['npm', 'pypi', 'maven', 'nuget', 'generic'])
  .meta({ ref: 'PackageFormat' })

export type PackageFormat = z.infer<typeof PackageFormatSchema>

export const ExternalConnectionStatusSchema = z
  .literal('Available')
  .meta({ ref: 'ExternalConnectionStatus' })

export type ExternalConnectionStatus = z.infer<typeof ExternalConnectionStatusSchema>

export const RepositoryExternalConnectionInfoSchema = z
  .object({
    externalConnectionName: z
      .intersection(
        ExternalConnectionNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the external connection associated with a repository. ',
          }),
      )
      .exactOptional(),
    packageFormat: z
      .intersection(
        PackageFormatSchema,
        z
          .any()
          .meta({
            description:
              "<p> The package format associated with a repository's external connection. The valid package formats are: </p> <ul> <li> <p> <code>npm</code>: A Node Package Manager (npm) package. </p> </li> <li> <p> <code>pypi</code>: A Python Package Index (PyPI) package. </p> </li> <li> <p> <code>maven</code>: A Maven package that contains compiled code in a distributable format, such as a JAR file. </p> </li> <li> <p> <code>nuget</code>: A NuGet package. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ExternalConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              ' The status of the external connection of a repository. There is one valid value, <code>Available</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains information about the external connection of a repository. ' })
  .meta({ ref: 'RepositoryExternalConnectionInfo' })

export type RepositoryExternalConnectionInfo = z.infer<
  typeof RepositoryExternalConnectionInfoSchema
>

export const RepositoryExternalConnectionInfoListSchema = z
  .array(RepositoryExternalConnectionInfoSchema)
  .meta({ ref: 'RepositoryExternalConnectionInfoList' })

export type RepositoryExternalConnectionInfoList = z.infer<
  typeof RepositoryExternalConnectionInfoListSchema
>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const RepositoryDescriptionSchema = z
  .object({
    name: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: ' The name of the repository. ' }),
      )
      .exactOptional(),
    administratorAccount: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that manages the repository. ',
          }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: ' The name of the domain that contains the repository. ' }),
      )
      .exactOptional(),
    domainOwner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain that contains the repository. It does not include dashes or spaces. ',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the repository. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' A text description of the repository. ' }),
      )
      .exactOptional(),
    upstreams: z
      .intersection(
        UpstreamRepositoryInfoListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
      )
      .exactOptional(),
    externalConnections: z
      .intersection(
        RepositoryExternalConnectionInfoListSchema,
        z
          .any()
          .meta({
            description: ' An array of external connections associated with the repository. ',
          }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that represents the date and time the repository was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The details of a repository stored in CodeArtifact. A CodeArtifact repository contains a set of package versions, each of which maps to a set of assets. Repositories are polyglot—a single repository can contain packages of any supported type. Each repository exposes endpoints for fetching and publishing packages using tools like the <code>npm</code> CLI, the Maven CLI (<code>mvn</code>), and <code>pip</code>. You can create up to 100 repositories per Amazon Web Services account. ',
  })
  .meta({ ref: 'RepositoryDescription' })

export type RepositoryDescription = z.infer<typeof RepositoryDescriptionSchema>

export const AssociateExternalConnectionResultSchema = z
  .object({
    repository: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the connected repository after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateExternalConnectionResult' })

export type AssociateExternalConnectionResult = z.infer<
  typeof AssociateExternalConnectionResultSchema
>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const PackageVersionStatusSchema = z
  .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
  .meta({ ref: 'PackageVersionStatus' })

export type PackageVersionStatus = z.infer<typeof PackageVersionStatusSchema>

export const SuccessfulPackageVersionInfoSchema = z
  .object({
    revision: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The revision of a package version. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PackageVersionStatusSchema,
        z.any().meta({ description: ' The status of a package version. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains the revision and status of a package version. ' })
  .meta({ ref: 'SuccessfulPackageVersionInfo' })

export type SuccessfulPackageVersionInfo = z.infer<typeof SuccessfulPackageVersionInfoSchema>

export const SuccessfulPackageVersionInfoMapSchema = z
  .record(z.string(), SuccessfulPackageVersionInfoSchema)
  .meta({ ref: 'SuccessfulPackageVersionInfoMap' })

export type SuccessfulPackageVersionInfoMap = z.infer<typeof SuccessfulPackageVersionInfoMapSchema>

export const PackageVersionErrorCodeSchema = z
  .enum([
    'ALREADY_EXISTS',
    'MISMATCHED_REVISION',
    'MISMATCHED_STATUS',
    'NOT_ALLOWED',
    'NOT_FOUND',
    'SKIPPED',
  ])
  .meta({ ref: 'PackageVersionErrorCode' })

export type PackageVersionErrorCode = z.infer<typeof PackageVersionErrorCodeSchema>

export const ErrorMessageSchema = z.string().meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const PackageVersionErrorSchema = z
  .object({
    errorCode: z
      .intersection(
        PackageVersionErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The error code associated with the error. Valid error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: ' The error message associated with the error. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'l An error associated with package. ' })
  .meta({ ref: 'PackageVersionError' })

export type PackageVersionError = z.infer<typeof PackageVersionErrorSchema>

export const PackageVersionErrorMapSchema = z
  .record(z.string(), PackageVersionErrorSchema)
  .meta({ ref: 'PackageVersionErrorMap' })

export type PackageVersionErrorMap = z.infer<typeof PackageVersionErrorMapSchema>

export const CopyPackageVersionsResultSchema = z
  .object({
    successfulVersions: z
      .intersection(
        SuccessfulPackageVersionInfoMapSchema,
        z
          .any()
          .meta({
            description:
              ' A list of the package versions that were successfully copied to your repository. ',
          }),
      )
      .exactOptional(),
    failedVersions: z
      .intersection(
        PackageVersionErrorMapSchema,
        z
          .any()
          .meta({
            description:
              '<p> A map of package versions that failed to copy and their error codes. The possible error codes are in the <code>PackageVersionError</code> data type. They are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CopyPackageVersionsResult' })

export type CopyPackageVersionsResult = z.infer<typeof CopyPackageVersionsResultSchema>

export const PackageVersionSchema = z
  .string()
  .regex(/[^#\/\s]+/)
  .min(1)
  .max(255)
  .meta({ ref: 'PackageVersion' })

export type PackageVersion = z.infer<typeof PackageVersionSchema>

export const PackageVersionRevisionSchema = z
  .string()
  .regex(/\S+/)
  .min(1)
  .max(50)
  .meta({ ref: 'PackageVersionRevision' })

export type PackageVersionRevision = z.infer<typeof PackageVersionRevisionSchema>

export const DomainStatusSchema = z.enum(['Active', 'Deleted']).meta({ ref: 'DomainStatus' })

export type DomainStatus = z.infer<typeof DomainStatusSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const DomainDescriptionSchema = z
  .object({
    name: z
      .intersection(DomainNameSchema, z.any().meta({ description: ' The name of the domain. ' }))
      .exactOptional(),
    owner: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: ' The Amazon Web Services account ID that owns the domain. ' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the domain. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DomainStatusSchema,
        z.any().meta({ description: ' The current status of a domain. ' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' A timestamp that represents the date and time the domain was created. ',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of an Key Management Service (KMS) key associated with a domain. ',
          }),
      )
      .exactOptional(),
    repositoryCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: ' The number of repositories in the domain. ' }),
      )
      .exactOptional(),
    assetSizeBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: ' The total size of all assets in the domain. ' }),
      )
      .exactOptional(),
    s3BucketArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon S3 bucket that is used to store package assets in the domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a domain. A domain is a container for repositories. When you create a domain, it is empty until you add one or more repositories. ',
  })
  .meta({ ref: 'DomainDescription' })

export type DomainDescription = z.infer<typeof DomainDescriptionSchema>

export const CreateDomainResultSchema = z
  .object({
    domain: z
      .intersection(
        DomainDescriptionSchema,
        z
          .any()
          .meta({
            description:
              ' Contains information about the created domain after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDomainResult' })

export type CreateDomainResult = z.infer<typeof CreateDomainResultSchema>

export const TagKeySchema = z
  .string()
  .regex(/\P{C}+/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/\P{C}*/u)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
    value: z.intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' })),
  })
  .meta({
    description:
      'A tag is a key-value pair that can be used to manage, search for, or filter resources in CodeArtifact.',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const CreateRepositoryResultSchema = z
  .object({
    repository: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description: ' Information about the created repository after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRepositoryResult' })

export type CreateRepositoryResult = z.infer<typeof CreateRepositoryResultSchema>

export const UpstreamRepositorySchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: ' The name of an upstream repository. ' }),
    ),
  })
  .meta({
    description:
      ' Information about an upstream repository. A list of <code>UpstreamRepository</code> objects is an input parameter to <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_CreateRepository.html">CreateRepository</a> and <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdateRepository.html">UpdateRepository</a>. ',
  })
  .meta({ ref: 'UpstreamRepository' })

export type UpstreamRepository = z.infer<typeof UpstreamRepositorySchema>

export const DeleteDomainResultSchema = z
  .object({
    domain: z
      .intersection(
        DomainDescriptionSchema,
        z
          .any()
          .meta({
            description:
              ' Contains information about the deleted domain after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteDomainResult' })

export type DeleteDomainResult = z.infer<typeof DeleteDomainResultSchema>

export const PolicyRevisionSchema = z
  .string()
  .regex(/\S+/)
  .min(1)
  .max(100)
  .meta({ ref: 'PolicyRevision' })

export type PolicyRevision = z.infer<typeof PolicyRevisionSchema>

export const PolicyDocumentSchema = z
  .string()
  .regex(/[\P{C}\s]+/u)
  .min(1)
  .max(7168)
  .meta({ ref: 'PolicyDocument' })

export type PolicyDocument = z.infer<typeof PolicyDocumentSchema>

export const ResourcePolicySchema = z
  .object({
    resourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: ' The ARN of the resource associated with the resource policy ' }),
      )
      .exactOptional(),
    revision: z
      .intersection(
        PolicyRevisionSchema,
        z.any().meta({ description: ' The current revision of the resource policy. ' }),
      )
      .exactOptional(),
    document: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: ' The resource policy formatted in JSON. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An CodeArtifact resource policy that contains a resource ARN, document details, and a revision. ',
  })
  .meta({ ref: 'ResourcePolicy' })

export type ResourcePolicy = z.infer<typeof ResourcePolicySchema>

export const DeleteDomainPermissionsPolicyResultSchema = z
  .object({
    policy: z
      .intersection(
        ResourcePolicySchema,
        z
          .any()
          .meta({
            description:
              ' Information about the deleted resource policy after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteDomainPermissionsPolicyResult' })

export type DeleteDomainPermissionsPolicyResult = z.infer<
  typeof DeleteDomainPermissionsPolicyResultSchema
>

export const PackageNamespaceSchema = z
  .string()
  .regex(/[^#\/\s]+/)
  .min(1)
  .max(255)
  .meta({ ref: 'PackageNamespace' })

export type PackageNamespace = z.infer<typeof PackageNamespaceSchema>

export const PackageNameSchema = z
  .string()
  .regex(/[^#\/\s]+/)
  .min(1)
  .max(255)
  .meta({ ref: 'PackageName' })

export type PackageName = z.infer<typeof PackageNameSchema>

export const AllowPublishSchema = z.enum(['ALLOW', 'BLOCK']).meta({ ref: 'AllowPublish' })

export type AllowPublish = z.infer<typeof AllowPublishSchema>

export const AllowUpstreamSchema = z.enum(['ALLOW', 'BLOCK']).meta({ ref: 'AllowUpstream' })

export type AllowUpstream = z.infer<typeof AllowUpstreamSchema>

export const PackageOriginRestrictionsSchema = z
  .object({
    publish: z.intersection(
      AllowPublishSchema,
      z
        .any()
        .meta({
          description:
            'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
        }),
    ),
    upstream: z.intersection(
      AllowUpstreamSchema,
      z
        .any()
        .meta({
          description:
            'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
        }),
    ),
  })
  .meta({
    description:
      'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
  })
  .meta({ ref: 'PackageOriginRestrictions' })

export type PackageOriginRestrictions = z.infer<typeof PackageOriginRestrictionsSchema>

export const PackageOriginConfigurationSchema = z
  .object({
    restrictions: z
      .intersection(
        PackageOriginRestrictionsSchema,
        z
          .any()
          .meta({
            description:
              'A <code>PackageOriginRestrictions</code> object that contains information about the upstream and publish package origin configuration for the package.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the package origin configuration of a package.' })
  .meta({ ref: 'PackageOriginConfiguration' })

export type PackageOriginConfiguration = z.infer<typeof PackageOriginConfigurationSchema>

export const PackageSummarySchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: ' The format of the package. ' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(PackageNameSchema, z.any().meta({ description: ' The name of the package. ' }))
      .exactOptional(),
    originConfiguration: z
      .intersection(
        PackageOriginConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the upstream and publish package origin restrictions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Details about a package, including its format, namespace, and name. ' })
  .meta({ ref: 'PackageSummary' })

export type PackageSummary = z.infer<typeof PackageSummarySchema>

export const DeletePackageResultSchema = z
  .object({ deletedPackage: PackageSummarySchema.exactOptional() })
  .meta({ ref: 'DeletePackageResult' })

export type DeletePackageResult = z.infer<typeof DeletePackageResultSchema>

export const DeletePackageVersionsResultSchema = z
  .object({
    successfulVersions: z
      .intersection(
        SuccessfulPackageVersionInfoMapSchema,
        z
          .any()
          .meta({
            description:
              ' A list of the package versions that were successfully deleted. The status of every successful version will be <code>Deleted</code>. ',
          }),
      )
      .exactOptional(),
    failedVersions: z
      .intersection(
        PackageVersionErrorMapSchema,
        z
          .any()
          .meta({
            description:
              '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the deleted package that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeletePackageVersionsResult' })

export type DeletePackageVersionsResult = z.infer<typeof DeletePackageVersionsResultSchema>

export const DeleteRepositoryResultSchema = z
  .object({
    repository: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description: ' Information about the deleted repository after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteRepositoryResult' })

export type DeleteRepositoryResult = z.infer<typeof DeleteRepositoryResultSchema>

export const DeleteRepositoryPermissionsPolicyResultSchema = z
  .object({
    policy: z
      .intersection(
        ResourcePolicySchema,
        z
          .any()
          .meta({
            description: ' Information about the deleted policy after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteRepositoryPermissionsPolicyResult' })

export type DeleteRepositoryPermissionsPolicyResult = z.infer<
  typeof DeleteRepositoryPermissionsPolicyResultSchema
>

export const DescribeDomainResultSchema = z
  .object({ domain: DomainDescriptionSchema.exactOptional() })
  .meta({ ref: 'DescribeDomainResult' })

export type DescribeDomainResult = z.infer<typeof DescribeDomainResultSchema>

export const PackageDescriptionSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: 'A format that specifies the type of the package.' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(PackageNameSchema, z.any().meta({ description: 'The name of the package.' }))
      .exactOptional(),
    originConfiguration: z
      .intersection(
        PackageOriginConfigurationSchema,
        z.any().meta({ description: 'The package origin configuration for the package.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a package.' })
  .meta({ ref: 'PackageDescription' })

export type PackageDescription = z.infer<typeof PackageDescriptionSchema>

export const DescribePackageResultSchema = z
  .object({
    package: z.intersection(
      PackageDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDescription.html">PackageDescription</a> object that contains information about the requested package.',
        }),
    ),
  })
  .meta({ ref: 'DescribePackageResult' })

export type DescribePackageResult = z.infer<typeof DescribePackageResultSchema>

export const String255Schema = z.string().min(1).max(255).meta({ ref: 'String255' })

export type String255 = z.infer<typeof String255Schema>

export const LicenseInfoSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: ' Name of the license. ' }))
      .exactOptional(),
    url: z
      .intersection(StringSchema, z.any().meta({ description: ' The URL for license data. ' }))
      .exactOptional(),
  })
  .meta({ description: ' Details of the license data. ' })
  .meta({ ref: 'LicenseInfo' })

export type LicenseInfo = z.infer<typeof LicenseInfoSchema>

export const LicenseInfoListSchema = z.array(LicenseInfoSchema).meta({ ref: 'LicenseInfoList' })

export type LicenseInfoList = z.infer<typeof LicenseInfoListSchema>

export const DomainEntryPointSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the repository that a package was originally published to.',
          }),
      )
      .exactOptional(),
    externalConnectionName: z
      .intersection(
        ExternalConnectionNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the external connection that a package was ingested from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about how a package originally entered the CodeArtifact domain. For packages published directly to CodeArtifact, the entry point is the repository it was published to. For packages ingested from an external repository, the entry point is the external connection that it was ingested from. An external connection is a CodeArtifact repository that is connected to an external repository such as the npm registry or NuGet gallery.',
  })
  .meta({ ref: 'DomainEntryPoint' })

export type DomainEntryPoint = z.infer<typeof DomainEntryPointSchema>

export const PackageVersionOriginTypeSchema = z
  .enum(['INTERNAL', 'EXTERNAL', 'UNKNOWN'])
  .meta({ ref: 'PackageVersionOriginType' })

export type PackageVersionOriginType = z.infer<typeof PackageVersionOriginTypeSchema>

export const PackageVersionOriginSchema = z
  .object({
    domainEntryPoint: z
      .intersection(
        DomainEntryPointSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainEntryPoint.html">DomainEntryPoint</a> object that contains information about from which repository or external connection the package version was added to the domain.',
          }),
      )
      .exactOptional(),
    originType: z
      .intersection(
        PackageVersionOriginTypeSchema,
        z
          .any()
          .meta({
            description:
              'Describes how the package version was originally added to the domain. An <code>INTERNAL</code> origin type means the package version was published directly to a repository in the domain. An <code>EXTERNAL</code> origin type means the package version was ingested from an external connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about how a package version was added to a repository.' })
  .meta({ ref: 'PackageVersionOrigin' })

export type PackageVersionOrigin = z.infer<typeof PackageVersionOriginSchema>

export const PackageVersionDescriptionSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: ' The format of the package version. ' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package version. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    packageName: z
      .intersection(
        PackageNameSchema,
        z.any().meta({ description: ' The name of the requested package. ' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        String255Schema,
        z
          .any()
          .meta({
            description:
              " The name of the package that is displayed. The <code>displayName</code> varies depending on the package version's format. For example, if an npm package is named <code>ui</code>, is in the namespace <code>vue</code>, and has the format <code>npm</code>, then the <code>displayName</code> is <code>@vue/ui</code>. ",
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        PackageVersionSchema,
        z.any().meta({ description: ' The version of the package. ' }),
      )
      .exactOptional(),
    summary: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " A summary of the package version. The summary is extracted from the package. The information in and detail level of the summary depends on the package version's format. ",
          }),
      )
      .exactOptional(),
    homePage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The homepage associated with the package. ' }),
      )
      .exactOptional(),
    sourceCodeRepository: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The repository for the source code in the package version, or the source code used to build it. ',
          }),
      )
      .exactOptional(),
    publishedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' A timestamp that contains the date and time the package version was published. ',
          }),
      )
      .exactOptional(),
    licenses: z
      .intersection(
        LicenseInfoListSchema,
        z
          .any()
          .meta({
            description: ' Information about licenses associated with the package version. ',
          }),
      )
      .exactOptional(),
    revision: z
      .intersection(
        PackageVersionRevisionSchema,
        z.any().meta({ description: ' The revision of the package version. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PackageVersionStatusSchema,
        z
          .any()
          .meta({ description: ' A string that contains the status of the package version. ' }),
      )
      .exactOptional(),
    origin: z
      .intersection(
        PackageVersionOriginSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Details about a package version. ' })
  .meta({ ref: 'PackageVersionDescription' })

export type PackageVersionDescription = z.infer<typeof PackageVersionDescriptionSchema>

export const DescribePackageVersionResultSchema = z
  .object({
    packageVersion: z.intersection(
      PackageVersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            ' A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionDescription.html">PackageVersionDescription</a> object that contains information about the requested package version. ',
        }),
    ),
  })
  .meta({ ref: 'DescribePackageVersionResult' })

export type DescribePackageVersionResult = z.infer<typeof DescribePackageVersionResultSchema>

export const DescribeRepositoryResultSchema = z
  .object({
    repository: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>RepositoryDescription</code> object that contains the requested repository information. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRepositoryResult' })

export type DescribeRepositoryResult = z.infer<typeof DescribeRepositoryResultSchema>

export const DisassociateExternalConnectionResultSchema = z
  .object({
    repository: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description: ' The repository associated with the removed external connection. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisassociateExternalConnectionResult' })

export type DisassociateExternalConnectionResult = z.infer<
  typeof DisassociateExternalConnectionResultSchema
>

export const DisposePackageVersionsResultSchema = z
  .object({
    successfulVersions: z
      .intersection(
        SuccessfulPackageVersionInfoMapSchema,
        z
          .any()
          .meta({
            description: ' A list of the package versions that were successfully disposed. ',
          }),
      )
      .exactOptional(),
    failedVersions: z
      .intersection(
        PackageVersionErrorMapSchema,
        z
          .any()
          .meta({
            description:
              '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the disposed package versions that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisposePackageVersionsResult' })

export type DisposePackageVersionsResult = z.infer<typeof DisposePackageVersionsResultSchema>

export const GetAuthorizationTokenResultSchema = z
  .object({
    authorizationToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The returned authentication token. ' }),
      )
      .exactOptional(),
    expiration: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' A timestamp that specifies the date and time the authorization token expires. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAuthorizationTokenResult' })

export type GetAuthorizationTokenResult = z.infer<typeof GetAuthorizationTokenResultSchema>

export const GetDomainPermissionsPolicyResultSchema = z
  .object({
    policy: z
      .intersection(
        ResourcePolicySchema,
        z.any().meta({ description: ' The returned resource policy. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDomainPermissionsPolicyResult' })

export type GetDomainPermissionsPolicyResult = z.infer<
  typeof GetDomainPermissionsPolicyResultSchema
>

export const AssetSchema = z.string().meta({ ref: 'Asset' })

export type Asset = z.infer<typeof AssetSchema>

export const GetPackageVersionAssetResultSchema = z
  .object({
    asset: z
      .intersection(
        AssetSchema,
        z.any().meta({ description: ' The binary file, or asset, that is downloaded.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPackageVersionAssetResult' })

export type GetPackageVersionAssetResult = z.infer<typeof GetPackageVersionAssetResultSchema>

export const GetPackageVersionReadmeResultSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z
          .any()
          .meta({ description: ' The format of the package with the requested readme file. ' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package version with the requested readme file. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(
        PackageNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the package that contains the returned readme file. ',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        PackageVersionSchema,
        z
          .any()
          .meta({ description: ' The version of the package with the requested readme file. ' }),
      )
      .exactOptional(),
    versionRevision: z
      .intersection(
        PackageVersionRevisionSchema,
        z
          .any()
          .meta({ description: ' The current revision associated with the package version. ' }),
      )
      .exactOptional(),
    readme: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The text of the returned readme file. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPackageVersionReadmeResult' })

export type GetPackageVersionReadmeResult = z.infer<typeof GetPackageVersionReadmeResultSchema>

export const GetRepositoryEndpointResultSchema = z
  .object({
    repositoryEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' A string that specifies the URL of the returned endpoint. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRepositoryEndpointResult' })

export type GetRepositoryEndpointResult = z.infer<typeof GetRepositoryEndpointResultSchema>

export const GetRepositoryPermissionsPolicyResultSchema = z
  .object({
    policy: z
      .intersection(
        ResourcePolicySchema,
        z.any().meta({ description: ' The returned resource policy. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRepositoryPermissionsPolicyResult' })

export type GetRepositoryPermissionsPolicyResult = z.infer<
  typeof GetRepositoryPermissionsPolicyResultSchema
>

export const DomainSummarySchema = z
  .object({
    name: z
      .intersection(DomainNameSchema, z.any().meta({ description: ' The name of the domain. ' }))
      .exactOptional(),
    owner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: ' The ARN of the domain. ' }))
      .exactOptional(),
    status: z
      .intersection(
        DomainStatusSchema,
        z.any().meta({ description: ' A string that contains the status of the domain. ' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' A timestamp that contains the date and time the domain was created. ',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: ' The key used to encrypt the domain. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a domain, including its name, Amazon Resource Name (ARN), and status. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListDomains.html">ListDomains</a> operation returns a list of <code>DomainSummary</code> objects. ',
  })
  .meta({ ref: 'DomainSummary' })

export type DomainSummary = z.infer<typeof DomainSummarySchema>

export const DomainSummaryListSchema = z
  .array(DomainSummarySchema)
  .meta({ ref: 'DomainSummaryList' })

export type DomainSummaryList = z.infer<typeof DomainSummaryListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/\S+/)
  .min(1)
  .max(2000)
  .meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListDomainsResultSchema = z
  .object({
    domains: z
      .intersection(
        DomainSummaryListSchema,
        z
          .any()
          .meta({
            description:
              ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainSummary.html">DomainSummary</a> objects. ',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDomainsResult' })

export type ListDomainsResult = z.infer<typeof ListDomainsResultSchema>

export const AssetNameSchema = z
  .string()
  .regex(/\P{C}+/u)
  .min(1)
  .max(255)
  .meta({ ref: 'AssetName' })

export type AssetName = z.infer<typeof AssetNameSchema>

export const LongOptionalSchema = z.int().meta({ ref: 'LongOptional' })

export type LongOptional = z.infer<typeof LongOptionalSchema>

export const HashValueSchema = z
  .string()
  .regex(/[0-9a-f]+/)
  .min(32)
  .max(512)
  .meta({ ref: 'HashValue' })

export type HashValue = z.infer<typeof HashValueSchema>

export const AssetHashesSchema = z.record(z.string(), HashValueSchema).meta({ ref: 'AssetHashes' })

export type AssetHashes = z.infer<typeof AssetHashesSchema>

export const AssetSummarySchema = z
  .object({
    name: z.intersection(
      AssetNameSchema,
      z.any().meta({ description: ' The name of the asset. ' }),
    ),
    size: z
      .intersection(LongOptionalSchema, z.any().meta({ description: ' The size of the asset. ' }))
      .exactOptional(),
    hashes: z
      .intersection(AssetHashesSchema, z.any().meta({ description: ' The hashes of the asset. ' }))
      .exactOptional(),
  })
  .meta({ description: ' Contains details about a package version asset. ' })
  .meta({ ref: 'AssetSummary' })

export type AssetSummary = z.infer<typeof AssetSummarySchema>

export const AssetSummaryListSchema = z.array(AssetSummarySchema).meta({ ref: 'AssetSummaryList' })

export type AssetSummaryList = z.infer<typeof AssetSummaryListSchema>

export const ListPackageVersionAssetsResultSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z
          .any()
          .meta({
            description:
              ' The format of the package that contains the requested package version assets. ',
          }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package version that contains the requested package version assets. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(
        PackageNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the package that contains the requested package version assets. ',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        PackageVersionSchema,
        z
          .any()
          .meta({
            description: ' The version of the package associated with the requested assets. ',
          }),
      )
      .exactOptional(),
    versionRevision: z
      .intersection(
        PackageVersionRevisionSchema,
        z
          .any()
          .meta({ description: ' The current revision associated with the package version. ' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' If there are additional results, this is the token for the next set of results. ',
          }),
      )
      .exactOptional(),
    assets: z
      .intersection(
        AssetSummaryListSchema,
        z
          .any()
          .meta({
            description:
              ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> objects. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPackageVersionAssetsResult' })

export type ListPackageVersionAssetsResult = z.infer<typeof ListPackageVersionAssetsResultSchema>

export const PackageDependencySchema = z
  .object({
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package that this package depends on. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(
        PackageNameSchema,
        z.any().meta({ description: ' The name of the package that this package depends on. ' }),
      )
      .exactOptional(),
    dependencyType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p> The type of a package dependency. The possible values depend on the package type.</p> <ul> <li> <p>npm: <code>regular</code>, <code>dev</code>, <code>peer</code>, <code>optional</code> </p> </li> <li> <p>maven: <code>optional</code>, <code>parent</code>, <code>compile</code>, <code>runtime</code>, <code>test</code>, <code>system</code>, <code>provided</code>.</p> <note> <p>Note that <code>parent</code> is not a regular Maven dependency type; instead this is extracted from the <code>&lt;parent&gt;</code> element if one is defined in the package version's POM file.</p> </note> </li> <li> <p>nuget: The <code>dependencyType</code> field is never set for NuGet packages.</p> </li> <li> <p>pypi: <code>Requires-Dist</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    versionRequirement: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The required version, or version range, of the package that this package depends on. The version format is specific to the package type. For example, the following are possible valid required versions: <code>1.2.3</code>, <code>^2.3.4</code>, or <code>4.x</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Details about a package dependency. ' })
  .meta({ ref: 'PackageDependency' })

export type PackageDependency = z.infer<typeof PackageDependencySchema>

export const PackageDependencyListSchema = z
  .array(PackageDependencySchema)
  .meta({ ref: 'PackageDependencyList' })

export type PackageDependencyList = z.infer<typeof PackageDependencyListSchema>

export const ListPackageVersionDependenciesResultSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z
          .any()
          .meta({
            description:
              ' A format that specifies the type of the package that contains the returned dependencies. ',
          }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package version that contains the returned dependencies. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(
        PackageNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the package that contains the returned package versions dependencies. ',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        PackageVersionSchema,
        z
          .any()
          .meta({ description: ' The version of the package that is specified in the request. ' }),
      )
      .exactOptional(),
    versionRevision: z
      .intersection(
        PackageVersionRevisionSchema,
        z
          .any()
          .meta({ description: ' The current revision associated with the package version. ' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
          }),
      )
      .exactOptional(),
    dependencies: z
      .intersection(
        PackageDependencyListSchema,
        z
          .any()
          .meta({
            description:
              ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDependency.html">PackageDependency</a> objects. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPackageVersionDependenciesResult' })

export type ListPackageVersionDependenciesResult = z.infer<
  typeof ListPackageVersionDependenciesResultSchema
>

export const PackageVersionSummarySchema = z
  .object({
    version: z.intersection(
      PackageVersionSchema,
      z.any().meta({ description: ' Information about a package version. ' }),
    ),
    revision: z
      .intersection(
        PackageVersionRevisionSchema,
        z.any().meta({ description: ' The revision associated with a package version. ' }),
      )
      .exactOptional(),
    status: z.intersection(
      PackageVersionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' A string that contains the status of the package version. It can be one of the following: ',
        }),
    ),
    origin: z
      .intersection(
        PackageVersionOriginSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Details about a package version, including its status, version, and revision. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a> operation returns a list of <code>PackageVersionSummary</code> objects. ',
  })
  .meta({ ref: 'PackageVersionSummary' })

export type PackageVersionSummary = z.infer<typeof PackageVersionSummarySchema>

export const PackageVersionSummaryListSchema = z
  .array(PackageVersionSummarySchema)
  .meta({ ref: 'PackageVersionSummaryList' })

export type PackageVersionSummaryList = z.infer<typeof PackageVersionSummaryListSchema>

export const ListPackageVersionsResultSchema = z
  .object({
    defaultDisplayVersion: z
      .intersection(
        PackageVersionSchema,
        z
          .any()
          .meta({
            description:
              "<p> The default package version to display. This depends on the package format: </p> <ul> <li> <p> For Maven and PyPI packages, it's the most recently published package version. </p> </li> <li> <p> For npm packages, it's the version referenced by the <code>latest</code> tag. If the <code>latest</code> tag is not set, it's the most recently published package version. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: ' A format of the package. ' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package that contains the requested package versions. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(PackageNameSchema, z.any().meta({ description: ' The name of the package. ' }))
      .exactOptional(),
    versions: z
      .intersection(
        PackageVersionSummaryListSchema,
        z
          .any()
          .meta({
            description:
              ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionSummary.html">PackageVersionSummary</a> objects. ',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' If there are additional results, this is the token for the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPackageVersionsResult' })

export type ListPackageVersionsResult = z.infer<typeof ListPackageVersionsResultSchema>

export const PackageSummaryListSchema = z
  .array(PackageSummarySchema)
  .meta({ ref: 'PackageSummaryList' })

export type PackageSummaryList = z.infer<typeof PackageSummaryListSchema>

export const ListPackagesResultSchema = z
  .object({
    packages: z
      .intersection(
        PackageSummaryListSchema,
        z
          .any()
          .meta({
            description:
              ' The list of returned <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageSummary.html">PackageSummary</a> objects. ',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' If there are additional results, this is the token for the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPackagesResult' })

export type ListPackagesResult = z.infer<typeof ListPackagesResultSchema>

export const RepositorySummarySchema = z
  .object({
    name: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: ' The name of the repository. ' }),
      )
      .exactOptional(),
    administratorAccount: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Web Services account ID that manages the repository. ',
          }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: ' The name of the domain that contains the repository. ' }),
      )
      .exactOptional(),
    domainOwner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: ' The ARN of the repository. ' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description of the repository. ' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that represents the date and time the repository was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Details about a repository, including its Amazon Resource Name (ARN), description, and domain information. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListRepositories.html">ListRepositories</a> operation returns a list of <code>RepositorySummary</code> objects. ',
  })
  .meta({ ref: 'RepositorySummary' })

export type RepositorySummary = z.infer<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = z
  .array(RepositorySummarySchema)
  .meta({ ref: 'RepositorySummaryList' })

export type RepositorySummaryList = z.infer<typeof RepositorySummaryListSchema>

export const ListRepositoriesResultSchema = z
  .object({
    repositories: z
      .intersection(
        RepositorySummaryListSchema,
        z
          .any()
          .meta({
            description:
              ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_RepositorySummary.html">RepositorySummary</a> objects. ',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' If there are additional results, this is the token for the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRepositoriesResult' })

export type ListRepositoriesResult = z.infer<typeof ListRepositoriesResultSchema>

export const ListRepositoriesInDomainResultSchema = z
  .object({
    repositories: z
      .intersection(
        RepositorySummaryListSchema,
        z.any().meta({ description: ' The returned list of repositories. ' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' If there are additional results, this is the token for the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRepositoriesInDomainResult' })

export type ListRepositoriesInDomainResult = z.infer<typeof ListRepositoriesInDomainResultSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResultSchema = z
  .object({
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tag key and value pairs associated with the specified resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResult' })

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const PublishPackageVersionResultSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: 'The format of the package version.' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z.any().meta({ description: 'The namespace of the package version.' }),
      )
      .exactOptional(),
    package: z
      .intersection(PackageNameSchema, z.any().meta({ description: 'The name of the package.' }))
      .exactOptional(),
    version: z
      .intersection(
        PackageVersionSchema,
        z.any().meta({ description: 'The version of the package.' }),
      )
      .exactOptional(),
    versionRevision: z
      .intersection(
        PackageVersionRevisionSchema,
        z.any().meta({ description: 'The revision of the package version.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PackageVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              'A string that contains the status of the package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/packages-overview.html#package-version-status.html#package-version-status">Package version status</a> in the <i>CodeArtifact User Guide</i>.',
          }),
      )
      .exactOptional(),
    asset: z
      .intersection(
        AssetSummarySchema,
        z
          .any()
          .meta({
            description:
              'An <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> for the published asset.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PublishPackageVersionResult' })

export type PublishPackageVersionResult = z.infer<typeof PublishPackageVersionResultSchema>

export const PutDomainPermissionsPolicyResultSchema = z
  .object({
    policy: z
      .intersection(
        ResourcePolicySchema,
        z
          .any()
          .meta({
            description: ' The resource policy that was set after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutDomainPermissionsPolicyResult' })

export type PutDomainPermissionsPolicyResult = z.infer<
  typeof PutDomainPermissionsPolicyResultSchema
>

export const PutPackageOriginConfigurationResultSchema = z
  .object({
    originConfiguration: z
      .intersection(
        PackageOriginConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that describes the origin configuration set for the package. It contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that describes how new versions of the package can be introduced to the repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutPackageOriginConfigurationResult' })

export type PutPackageOriginConfigurationResult = z.infer<
  typeof PutPackageOriginConfigurationResultSchema
>

export const PutRepositoryPermissionsPolicyResultSchema = z
  .object({
    policy: z
      .intersection(
        ResourcePolicySchema,
        z
          .any()
          .meta({
            description: ' The resource policy that was set after processing the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutRepositoryPermissionsPolicyResult' })

export type PutRepositoryPermissionsPolicyResult = z.infer<
  typeof PutRepositoryPermissionsPolicyResultSchema
>

export const TagResourceResultSchema = z.object({}).meta({ ref: 'TagResourceResult' })

export type TagResourceResult = z.infer<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = z.object({}).meta({ ref: 'UntagResourceResult' })

export type UntagResourceResult = z.infer<typeof UntagResourceResultSchema>

export const UpdatePackageVersionsStatusResultSchema = z
  .object({
    successfulVersions: z
      .intersection(
        SuccessfulPackageVersionInfoMapSchema,
        z
          .any()
          .meta({
            description:
              ' A list of <code>PackageVersionError</code> objects, one for each package version with a status that failed to update. ',
          }),
      )
      .exactOptional(),
    failedVersions: z
      .intersection(
        PackageVersionErrorMapSchema,
        z
          .any()
          .meta({
            description:
              ' A list of <code>SuccessfulPackageVersionInfo</code> objects, one for each package version with a status that successfully updated. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePackageVersionsStatusResult' })

export type UpdatePackageVersionsStatusResult = z.infer<
  typeof UpdatePackageVersionsStatusResultSchema
>

export const UpdateRepositoryResultSchema = z
  .object({
    repository: z
      .intersection(
        RepositoryDescriptionSchema,
        z.any().meta({ description: ' The updated repository. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRepositoryResult' })

export type UpdateRepositoryResult = z.infer<typeof UpdateRepositoryResultSchema>

export const AssociateExternalConnectionRequestSchema = z
  .object({})
  .meta({ ref: 'AssociateExternalConnectionRequest' })

export type AssociateExternalConnectionRequest = z.infer<
  typeof AssociateExternalConnectionRequestSchema
>

export const AuthorizationTokenDurationSecondsSchema = z
  .int()
  .min(0)
  .max(43200)
  .meta({ ref: 'AuthorizationTokenDurationSeconds' })

export type AuthorizationTokenDurationSeconds = z.infer<
  typeof AuthorizationTokenDurationSecondsSchema
>

export const BooleanOptionalSchema = z.boolean().meta({ ref: 'BooleanOptional' })

export type BooleanOptional = z.infer<typeof BooleanOptionalSchema>

export const PackageVersionListSchema = z
  .array(PackageVersionSchema)
  .max(100)
  .meta({ ref: 'PackageVersionList' })

export type PackageVersionList = z.infer<typeof PackageVersionListSchema>

export const PackageVersionRevisionMapSchema = z
  .record(z.string(), PackageVersionRevisionSchema)
  .meta({ ref: 'PackageVersionRevisionMap' })

export type PackageVersionRevisionMap = z.infer<typeof PackageVersionRevisionMapSchema>

export const CopyPackageVersionsRequestSchema = z
  .object({
    versions: z
      .intersection(
        PackageVersionListSchema,
        z
          .any()
          .meta({
            description:
              '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          }),
      )
      .exactOptional(),
    versionRevisions: z
      .intersection(
        PackageVersionRevisionMapSchema,
        z
          .any()
          .meta({
            description:
              '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          }),
      )
      .exactOptional(),
    allowOverwrite: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
          }),
      )
      .exactOptional(),
    includeFromUpstream: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CopyPackageVersionsRequest' })

export type CopyPackageVersionsRequest = z.infer<typeof CopyPackageVersionsRequestSchema>

export const CreateDomainRequestSchema = z
  .object({
    encryptionKey: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'One or more tag key-value pairs for the domain.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDomainRequest' })

export type CreateDomainRequest = z.infer<typeof CreateDomainRequestSchema>

export const UpstreamRepositoryListSchema = z
  .array(UpstreamRepositorySchema)
  .meta({ ref: 'UpstreamRepositoryList' })

export type UpstreamRepositoryList = z.infer<typeof UpstreamRepositoryListSchema>

export const CreateRepositoryRequestSchema = z
  .object({
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' A description of the created repository. ' }),
      )
      .exactOptional(),
    upstreams: z
      .intersection(
        UpstreamRepositoryListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'One or more tag key-value pairs for the repository.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRepositoryRequest' })

export type CreateRepositoryRequest = z.infer<typeof CreateRepositoryRequestSchema>

export const DeleteDomainPermissionsPolicyRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteDomainPermissionsPolicyRequest' })

export type DeleteDomainPermissionsPolicyRequest = z.infer<
  typeof DeleteDomainPermissionsPolicyRequestSchema
>

export const DeleteDomainRequestSchema = z.object({}).meta({ ref: 'DeleteDomainRequest' })

export type DeleteDomainRequest = z.infer<typeof DeleteDomainRequestSchema>

export const DeletePackageRequestSchema = z.object({}).meta({ ref: 'DeletePackageRequest' })

export type DeletePackageRequest = z.infer<typeof DeletePackageRequestSchema>

export const DeletePackageVersionsRequestSchema = z
  .object({
    versions: z.intersection(
      PackageVersionListSchema,
      z
        .any()
        .meta({
          description: ' An array of strings that specify the versions of the package to delete. ',
        }),
    ),
    expectedStatus: z
      .intersection(
        PackageVersionStatusSchema,
        z.any().meta({ description: ' The expected status of the package version to delete. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeletePackageVersionsRequest' })

export type DeletePackageVersionsRequest = z.infer<typeof DeletePackageVersionsRequestSchema>

export const DeleteRepositoryPermissionsPolicyRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteRepositoryPermissionsPolicyRequest' })

export type DeleteRepositoryPermissionsPolicyRequest = z.infer<
  typeof DeleteRepositoryPermissionsPolicyRequestSchema
>

export const DeleteRepositoryRequestSchema = z.object({}).meta({ ref: 'DeleteRepositoryRequest' })

export type DeleteRepositoryRequest = z.infer<typeof DeleteRepositoryRequestSchema>

export const DescribeDomainRequestSchema = z.object({}).meta({ ref: 'DescribeDomainRequest' })

export type DescribeDomainRequest = z.infer<typeof DescribeDomainRequestSchema>

export const DescribePackageRequestSchema = z.object({}).meta({ ref: 'DescribePackageRequest' })

export type DescribePackageRequest = z.infer<typeof DescribePackageRequestSchema>

export const DescribePackageVersionRequestSchema = z
  .object({})
  .meta({ ref: 'DescribePackageVersionRequest' })

export type DescribePackageVersionRequest = z.infer<typeof DescribePackageVersionRequestSchema>

export const DescribeRepositoryRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeRepositoryRequest' })

export type DescribeRepositoryRequest = z.infer<typeof DescribeRepositoryRequestSchema>

export const DisassociateExternalConnectionRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateExternalConnectionRequest' })

export type DisassociateExternalConnectionRequest = z.infer<
  typeof DisassociateExternalConnectionRequestSchema
>

export const DisposePackageVersionsRequestSchema = z
  .object({
    versions: z.intersection(
      PackageVersionListSchema,
      z.any().meta({ description: ' The versions of the package you want to dispose. ' }),
    ),
    versionRevisions: z
      .intersection(
        PackageVersionRevisionMapSchema,
        z
          .any()
          .meta({ description: ' The revisions of the package versions you want to dispose. ' }),
      )
      .exactOptional(),
    expectedStatus: z
      .intersection(
        PackageVersionStatusSchema,
        z.any().meta({ description: ' The expected status of the package version to dispose. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisposePackageVersionsRequest' })

export type DisposePackageVersionsRequest = z.infer<typeof DisposePackageVersionsRequestSchema>

export const GetAuthorizationTokenRequestSchema = z
  .object({})
  .meta({ ref: 'GetAuthorizationTokenRequest' })

export type GetAuthorizationTokenRequest = z.infer<typeof GetAuthorizationTokenRequestSchema>

export const GetDomainPermissionsPolicyRequestSchema = z
  .object({})
  .meta({ ref: 'GetDomainPermissionsPolicyRequest' })

export type GetDomainPermissionsPolicyRequest = z.infer<
  typeof GetDomainPermissionsPolicyRequestSchema
>

export const GetPackageVersionAssetRequestSchema = z
  .object({})
  .meta({ ref: 'GetPackageVersionAssetRequest' })

export type GetPackageVersionAssetRequest = z.infer<typeof GetPackageVersionAssetRequestSchema>

export const GetPackageVersionReadmeRequestSchema = z
  .object({})
  .meta({ ref: 'GetPackageVersionReadmeRequest' })

export type GetPackageVersionReadmeRequest = z.infer<typeof GetPackageVersionReadmeRequestSchema>

export const GetRepositoryEndpointRequestSchema = z
  .object({})
  .meta({ ref: 'GetRepositoryEndpointRequest' })

export type GetRepositoryEndpointRequest = z.infer<typeof GetRepositoryEndpointRequestSchema>

export const GetRepositoryPermissionsPolicyRequestSchema = z
  .object({})
  .meta({ ref: 'GetRepositoryPermissionsPolicyRequest' })

export type GetRepositoryPermissionsPolicyRequest = z.infer<
  typeof GetRepositoryPermissionsPolicyRequestSchema
>

export const HashAlgorithmSchema = z
  .enum(['MD5', 'SHA-1', 'SHA-256', 'SHA-512'])
  .meta({ ref: 'HashAlgorithm' })

export type HashAlgorithm = z.infer<typeof HashAlgorithmSchema>

export const ListDomainsMaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListDomainsMaxResults' })

export type ListDomainsMaxResults = z.infer<typeof ListDomainsMaxResultsSchema>

export const ListDomainsRequestSchema = z
  .object({
    maxResults: z
      .intersection(
        ListDomainsMaxResultsSchema,
        z.any().meta({ description: ' The maximum number of results to return per page. ' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDomainsRequest' })

export type ListDomainsRequest = z.infer<typeof ListDomainsRequestSchema>

export const ListPackageVersionAssetsMaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListPackageVersionAssetsMaxResults' })

export type ListPackageVersionAssetsMaxResults = z.infer<
  typeof ListPackageVersionAssetsMaxResultsSchema
>

export const ListPackageVersionAssetsRequestSchema = z
  .object({})
  .meta({ ref: 'ListPackageVersionAssetsRequest' })

export type ListPackageVersionAssetsRequest = z.infer<typeof ListPackageVersionAssetsRequestSchema>

export const ListPackageVersionDependenciesRequestSchema = z
  .object({})
  .meta({ ref: 'ListPackageVersionDependenciesRequest' })

export type ListPackageVersionDependenciesRequest = z.infer<
  typeof ListPackageVersionDependenciesRequestSchema
>

export const ListPackageVersionsMaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListPackageVersionsMaxResults' })

export type ListPackageVersionsMaxResults = z.infer<typeof ListPackageVersionsMaxResultsSchema>

export const PackageVersionSortTypeSchema = z
  .literal('PUBLISHED_TIME')
  .meta({ ref: 'PackageVersionSortType' })

export type PackageVersionSortType = z.infer<typeof PackageVersionSortTypeSchema>

export const ListPackageVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListPackageVersionsRequest' })

export type ListPackageVersionsRequest = z.infer<typeof ListPackageVersionsRequestSchema>

export const ListPackagesMaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListPackagesMaxResults' })

export type ListPackagesMaxResults = z.infer<typeof ListPackagesMaxResultsSchema>

export const ListPackagesRequestSchema = z.object({}).meta({ ref: 'ListPackagesRequest' })

export type ListPackagesRequest = z.infer<typeof ListPackagesRequestSchema>

export const ListRepositoriesInDomainMaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListRepositoriesInDomainMaxResults' })

export type ListRepositoriesInDomainMaxResults = z.infer<
  typeof ListRepositoriesInDomainMaxResultsSchema
>

export const ListRepositoriesInDomainRequestSchema = z
  .object({})
  .meta({ ref: 'ListRepositoriesInDomainRequest' })

export type ListRepositoriesInDomainRequest = z.infer<typeof ListRepositoriesInDomainRequestSchema>

export const ListRepositoriesMaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListRepositoriesMaxResults' })

export type ListRepositoriesMaxResults = z.infer<typeof ListRepositoriesMaxResultsSchema>

export const ListRepositoriesRequestSchema = z.object({}).meta({ ref: 'ListRepositoriesRequest' })

export type ListRepositoriesRequest = z.infer<typeof ListRepositoriesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const SHA256Schema = z
  .string()
  .regex(/[0-9a-f]+/)
  .length(64)
  .meta({ ref: 'SHA256' })

export type SHA256 = z.infer<typeof SHA256Schema>

export const PublishPackageVersionRequestSchema = z
  .object({
    assetContent: z.intersection(
      AssetSchema,
      z.any().meta({ description: 'The content of the asset to publish.' }),
    ),
  })
  .meta({ ref: 'PublishPackageVersionRequest' })

export type PublishPackageVersionRequest = z.infer<typeof PublishPackageVersionRequestSchema>

export const PutDomainPermissionsPolicyRequestSchema = z
  .object({
    domain: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({ description: ' The name of the domain on which to set the resource policy. ' }),
    ),
    domainOwner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          }),
      )
      .exactOptional(),
    policyRevision: z
      .intersection(
        PolicyRevisionSchema,
        z
          .any()
          .meta({
            description:
              " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
          }),
      )
      .exactOptional(),
    policyDocument: z.intersection(
      PolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
        }),
    ),
  })
  .meta({ ref: 'PutDomainPermissionsPolicyRequest' })

export type PutDomainPermissionsPolicyRequest = z.infer<
  typeof PutDomainPermissionsPolicyRequestSchema
>

export const PutPackageOriginConfigurationRequestSchema = z
  .object({
    restrictions: z.intersection(
      PackageOriginRestrictionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the <code>upstream</code> and <code>publish</code> package origin restrictions. The <code>upstream</code> restriction determines if new package versions can be ingested or retained from external connections or upstream repositories. The <code>publish</code> restriction determines if new package versions can be published directly to the repository.</p> <p>You must include both the desired <code>upstream</code> and <code>publish</code> restrictions.</p>',
        }),
    ),
  })
  .meta({ ref: 'PutPackageOriginConfigurationRequest' })

export type PutPackageOriginConfigurationRequest = z.infer<
  typeof PutPackageOriginConfigurationRequestSchema
>

export const PutRepositoryPermissionsPolicyRequestSchema = z
  .object({
    policyRevision: z
      .intersection(
        PolicyRevisionSchema,
        z
          .any()
          .meta({
            description:
              " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
          }),
      )
      .exactOptional(),
    policyDocument: z.intersection(
      PolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
        }),
    ),
  })
  .meta({ ref: 'PutRepositoryPermissionsPolicyRequest' })

export type PutRepositoryPermissionsPolicyRequest = z.infer<
  typeof PutRepositoryPermissionsPolicyRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags you want to modify or add to the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z
  .object({
    tagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description: 'The tag key for each tag that you want to remove from the resource.',
        }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdatePackageVersionsStatusRequestSchema = z
  .object({
    versions: z.intersection(
      PackageVersionListSchema,
      z
        .any()
        .meta({
          description:
            ' An array of strings that specify the versions of the package with the statuses to update. ',
        }),
    ),
    versionRevisions: z
      .intersection(
        PackageVersionRevisionMapSchema,
        z
          .any()
          .meta({
            description:
              ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
          }),
      )
      .exactOptional(),
    expectedStatus: z
      .intersection(
        PackageVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
          }),
      )
      .exactOptional(),
    targetStatus: z.intersection(
      PackageVersionStatusSchema,
      z
        .any()
        .meta({ description: ' The status you want to change the package version status to. ' }),
    ),
  })
  .meta({ ref: 'UpdatePackageVersionsStatusRequest' })

export type UpdatePackageVersionsStatusRequest = z.infer<
  typeof UpdatePackageVersionsStatusRequestSchema
>

export const UpdateRepositoryRequestSchema = z
  .object({
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' An updated repository description. ' }),
      )
      .exactOptional(),
    upstreams: z
      .intersection(
        UpstreamRepositoryListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRepositoryRequest' })

export type UpdateRepositoryRequest = z.infer<typeof UpdateRepositoryRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
