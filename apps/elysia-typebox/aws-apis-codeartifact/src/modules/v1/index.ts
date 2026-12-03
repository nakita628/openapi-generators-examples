import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AllowPublishSchema,
  AllowUpstreamSchema,
  ArnSchema,
  AssetSchema,
  AssetHashesSchema,
  AssetNameSchema,
  AssetSummarySchema,
  AssetSummaryListSchema,
  AssociateExternalConnectionResultSchema,
  ConflictExceptionSchema,
  CopyPackageVersionsResultSchema,
  CreateDomainResultSchema,
  CreateRepositoryResultSchema,
  DeleteDomainPermissionsPolicyResultSchema,
  DeleteDomainResultSchema,
  DeletePackageResultSchema,
  DeletePackageVersionsResultSchema,
  DeleteRepositoryPermissionsPolicyResultSchema,
  DeleteRepositoryResultSchema,
  DescribeDomainResultSchema,
  DescribePackageResultSchema,
  DescribePackageVersionResultSchema,
  DescribeRepositoryResultSchema,
  DescriptionSchema,
  DisassociateExternalConnectionResultSchema,
  DisposePackageVersionsResultSchema,
  DomainDescriptionSchema,
  DomainEntryPointSchema,
  DomainNameSchema,
  DomainStatusSchema,
  DomainSummarySchema,
  DomainSummaryListSchema,
  ErrorMessageSchema,
  ExternalConnectionNameSchema,
  ExternalConnectionStatusSchema,
  GetAuthorizationTokenResultSchema,
  GetDomainPermissionsPolicyResultSchema,
  GetPackageVersionAssetResultSchema,
  GetPackageVersionReadmeResultSchema,
  GetRepositoryEndpointResultSchema,
  GetRepositoryPermissionsPolicyResultSchema,
  HashValueSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  LicenseInfoSchema,
  LicenseInfoListSchema,
  ListDomainsResultSchema,
  ListPackageVersionAssetsResultSchema,
  ListPackageVersionDependenciesResultSchema,
  ListPackageVersionsResultSchema,
  ListPackagesResultSchema,
  ListRepositoriesInDomainResultSchema,
  ListRepositoriesResultSchema,
  ListTagsForResourceResultSchema,
  LongSchema,
  LongOptionalSchema,
  PackageDependencySchema,
  PackageDependencyListSchema,
  PackageDescriptionSchema,
  PackageFormatSchema,
  PackageNameSchema,
  PackageNamespaceSchema,
  PackageOriginConfigurationSchema,
  PackageOriginRestrictionsSchema,
  PackageSummarySchema,
  PackageSummaryListSchema,
  PackageVersionSchema,
  PackageVersionDescriptionSchema,
  PackageVersionErrorSchema,
  PackageVersionErrorCodeSchema,
  PackageVersionErrorMapSchema,
  PackageVersionOriginSchema,
  PackageVersionOriginTypeSchema,
  PackageVersionRevisionSchema,
  PackageVersionStatusSchema,
  PackageVersionSummarySchema,
  PackageVersionSummaryListSchema,
  PaginationTokenSchema,
  PolicyDocumentSchema,
  PolicyRevisionSchema,
  PublishPackageVersionResultSchema,
  PutDomainPermissionsPolicyResultSchema,
  PutPackageOriginConfigurationResultSchema,
  PutRepositoryPermissionsPolicyResultSchema,
  RepositoryDescriptionSchema,
  RepositoryExternalConnectionInfoSchema,
  RepositoryExternalConnectionInfoListSchema,
  RepositoryNameSchema,
  RepositorySummarySchema,
  RepositorySummaryListSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicySchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  String255Schema,
  SuccessfulPackageVersionInfoSchema,
  SuccessfulPackageVersionInfoMapSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResultSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UntagResourceResultSchema,
  UpdatePackageVersionsStatusResultSchema,
  UpdateRepositoryResultSchema,
  UpstreamRepositorySchema,
  UpstreamRepositoryInfoSchema,
  UpstreamRepositoryInfoListSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AllowPublish: AllowPublishSchema,
    AllowUpstream: AllowUpstreamSchema,
    Arn: ArnSchema,
    Asset: AssetSchema,
    AssetHashes: AssetHashesSchema,
    AssetName: AssetNameSchema,
    AssetSummary: AssetSummarySchema,
    AssetSummaryList: AssetSummaryListSchema,
    AssociateExternalConnectionResult: AssociateExternalConnectionResultSchema,
    ConflictException: ConflictExceptionSchema,
    CopyPackageVersionsResult: CopyPackageVersionsResultSchema,
    CreateDomainResult: CreateDomainResultSchema,
    CreateRepositoryResult: CreateRepositoryResultSchema,
    DeleteDomainPermissionsPolicyResult: DeleteDomainPermissionsPolicyResultSchema,
    DeleteDomainResult: DeleteDomainResultSchema,
    DeletePackageResult: DeletePackageResultSchema,
    DeletePackageVersionsResult: DeletePackageVersionsResultSchema,
    DeleteRepositoryPermissionsPolicyResult: DeleteRepositoryPermissionsPolicyResultSchema,
    DeleteRepositoryResult: DeleteRepositoryResultSchema,
    DescribeDomainResult: DescribeDomainResultSchema,
    DescribePackageResult: DescribePackageResultSchema,
    DescribePackageVersionResult: DescribePackageVersionResultSchema,
    DescribeRepositoryResult: DescribeRepositoryResultSchema,
    Description: DescriptionSchema,
    DisassociateExternalConnectionResult: DisassociateExternalConnectionResultSchema,
    DisposePackageVersionsResult: DisposePackageVersionsResultSchema,
    DomainDescription: DomainDescriptionSchema,
    DomainEntryPoint: DomainEntryPointSchema,
    DomainName: DomainNameSchema,
    DomainStatus: DomainStatusSchema,
    DomainSummary: DomainSummarySchema,
    DomainSummaryList: DomainSummaryListSchema,
    ErrorMessage: ErrorMessageSchema,
    ExternalConnectionName: ExternalConnectionNameSchema,
    ExternalConnectionStatus: ExternalConnectionStatusSchema,
    GetAuthorizationTokenResult: GetAuthorizationTokenResultSchema,
    GetDomainPermissionsPolicyResult: GetDomainPermissionsPolicyResultSchema,
    GetPackageVersionAssetResult: GetPackageVersionAssetResultSchema,
    GetPackageVersionReadmeResult: GetPackageVersionReadmeResultSchema,
    GetRepositoryEndpointResult: GetRepositoryEndpointResultSchema,
    GetRepositoryPermissionsPolicyResult: GetRepositoryPermissionsPolicyResultSchema,
    HashValue: HashValueSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    LicenseInfo: LicenseInfoSchema,
    LicenseInfoList: LicenseInfoListSchema,
    ListDomainsResult: ListDomainsResultSchema,
    ListPackageVersionAssetsResult: ListPackageVersionAssetsResultSchema,
    ListPackageVersionDependenciesResult: ListPackageVersionDependenciesResultSchema,
    ListPackageVersionsResult: ListPackageVersionsResultSchema,
    ListPackagesResult: ListPackagesResultSchema,
    ListRepositoriesInDomainResult: ListRepositoriesInDomainResultSchema,
    ListRepositoriesResult: ListRepositoriesResultSchema,
    ListTagsForResourceResult: ListTagsForResourceResultSchema,
    Long: LongSchema,
    LongOptional: LongOptionalSchema,
    PackageDependency: PackageDependencySchema,
    PackageDependencyList: PackageDependencyListSchema,
    PackageDescription: PackageDescriptionSchema,
    PackageFormat: PackageFormatSchema,
    PackageName: PackageNameSchema,
    PackageNamespace: PackageNamespaceSchema,
    PackageOriginConfiguration: PackageOriginConfigurationSchema,
    PackageOriginRestrictions: PackageOriginRestrictionsSchema,
    PackageSummary: PackageSummarySchema,
    PackageSummaryList: PackageSummaryListSchema,
    PackageVersion: PackageVersionSchema,
    PackageVersionDescription: PackageVersionDescriptionSchema,
    PackageVersionError: PackageVersionErrorSchema,
    PackageVersionErrorCode: PackageVersionErrorCodeSchema,
    PackageVersionErrorMap: PackageVersionErrorMapSchema,
    PackageVersionOrigin: PackageVersionOriginSchema,
    PackageVersionOriginType: PackageVersionOriginTypeSchema,
    PackageVersionRevision: PackageVersionRevisionSchema,
    PackageVersionStatus: PackageVersionStatusSchema,
    PackageVersionSummary: PackageVersionSummarySchema,
    PackageVersionSummaryList: PackageVersionSummaryListSchema,
    PaginationToken: PaginationTokenSchema,
    PolicyDocument: PolicyDocumentSchema,
    PolicyRevision: PolicyRevisionSchema,
    PublishPackageVersionResult: PublishPackageVersionResultSchema,
    PutDomainPermissionsPolicyResult: PutDomainPermissionsPolicyResultSchema,
    PutPackageOriginConfigurationResult: PutPackageOriginConfigurationResultSchema,
    PutRepositoryPermissionsPolicyResult: PutRepositoryPermissionsPolicyResultSchema,
    RepositoryDescription: RepositoryDescriptionSchema,
    RepositoryExternalConnectionInfo: RepositoryExternalConnectionInfoSchema,
    RepositoryExternalConnectionInfoList: RepositoryExternalConnectionInfoListSchema,
    RepositoryName: RepositoryNameSchema,
    RepositorySummary: RepositorySummarySchema,
    RepositorySummaryList: RepositorySummaryListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePolicy: ResourcePolicySchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    String255: String255Schema,
    SuccessfulPackageVersionInfo: SuccessfulPackageVersionInfoSchema,
    SuccessfulPackageVersionInfoMap: SuccessfulPackageVersionInfoMapSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResult: TagResourceResultSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UntagResourceResult: UntagResourceResultSchema,
    UpdatePackageVersionsStatusResult: UpdatePackageVersionsStatusResultSchema,
    UpdateRepositoryResult: UpdateRepositoryResultSchema,
    UpstreamRepository: UpstreamRepositorySchema,
    UpstreamRepositoryInfo: UpstreamRepositoryInfoSchema,
    UpstreamRepositoryInfoList: UpstreamRepositoryInfoListSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/v1/repository/external-connection#domain&repository&external-connection',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V1Model.AssociateExternalConnectionQuery,
      headers: V1Model.AssociateExternalConnectionHeaders,
      response: {
        200: 'AssociateExternalConnectionResult',
        480: 'AccessDeniedException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'ResourceNotFoundException',
        484: 'ServiceQuotaExceededException',
        485: 'ThrottlingException',
        486: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds an existing external connection to a repository. One external connection is allowed per repository.</p> <note> <p>A repository can have one or more upstream repositories, or an external connection.</p> </note>',
        operationId: 'AssociateExternalConnection',
      },
    },
  )
  .delete(
    '/v1/repository/external-connection#domain&repository&external-connection',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V1Model.DisassociateExternalConnectionQuery,
      headers: V1Model.DisassociateExternalConnectionHeaders,
      response: {
        200: 'DisassociateExternalConnectionResult',
        480: 'AccessDeniedException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'ResourceNotFoundException',
        484: 'ServiceQuotaExceededException',
        485: 'ThrottlingException',
        486: 'ValidationException',
      },
      detail: {
        tags: [],
        description: ' Removes an existing external connection from a repository. ',
        operationId: 'DisassociateExternalConnection',
      },
    },
  )
  .post(
    '/v1/package/versions/copy#domain&source-repository&destination-repository&format&package',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: V1Model.CopyPackageVersionsQuery,
      headers: V1Model.CopyPackageVersionsHeaders,
      body: V1Model.CopyPackageVersionsBody,
      response: {
        200: 'CopyPackageVersionsResult',
        480: 'AccessDeniedException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'ResourceNotFoundException',
        484: 'ServiceQuotaExceededException',
        485: 'ThrottlingException',
        486: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p> Copies package versions from one repository to another repository in the same domain. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        operationId: 'CopyPackageVersions',
      },
    },
  )
  .get('/v1/domain#domain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DescribeDomainQuery,
    headers: V1Model.DescribeDomainHeaders,
    response: {
      200: 'DescribeDomainResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainDescription.html">DomainDescription</a> object that contains information about the requested domain. ',
      operationId: 'DescribeDomain',
    },
  })
  .post('/v1/domain#domain', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.CreateDomainQuery,
    headers: V1Model.CreateDomainHeaders,
    body: V1Model.CreateDomainBody,
    response: {
      200: 'CreateDomainResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "<p> Creates a domain. CodeArtifact <i>domains</i> make it easier to manage multiple repositories across an organization. You can use a domain to apply permissions across many repositories owned by different Amazon Web Services accounts. An asset is stored only once in a domain, even if it's in multiple repositories. </p> <p>Although you can have multiple domains, we recommend a single production domain that contains all published artifacts so that your development teams can find and share packages. You can use a second pre-production domain to test changes to the production domain configuration. </p>",
      operationId: 'CreateDomain',
    },
  })
  .delete('/v1/domain#domain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DeleteDomainQuery,
    headers: V1Model.DeleteDomainHeaders,
    response: {
      200: 'DeleteDomainResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Deletes a domain. You cannot delete a domain that contains repositories. If you want to delete a domain with repositories, first delete its repositories. ',
      operationId: 'DeleteDomain',
    },
  })
  .get('/v1/repository#domain&repository', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DescribeRepositoryQuery,
    headers: V1Model.DescribeRepositoryHeaders,
    response: {
      200: 'DescribeRepositoryResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a <code>RepositoryDescription</code> object that contains detailed information about the requested repository. ',
      operationId: 'DescribeRepository',
    },
  })
  .put('/v1/repository#domain&repository', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.UpdateRepositoryQuery,
    headers: V1Model.UpdateRepositoryHeaders,
    body: V1Model.UpdateRepositoryBody,
    response: {
      200: 'UpdateRepositoryResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description: ' Update the properties of a repository. ',
      operationId: 'UpdateRepository',
    },
  })
  .post('/v1/repository#domain&repository', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.CreateRepositoryQuery,
    headers: V1Model.CreateRepositoryHeaders,
    body: V1Model.CreateRepositoryBody,
    response: {
      200: 'CreateRepositoryResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: { tags: [], description: ' Creates a repository. ', operationId: 'CreateRepository' },
  })
  .delete('/v1/repository#domain&repository', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DeleteRepositoryQuery,
    headers: V1Model.DeleteRepositoryHeaders,
    response: {
      200: 'DeleteRepositoryResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: { tags: [], description: ' Deletes a repository. ', operationId: 'DeleteRepository' },
  })
  .get('/v1/domain/permissions/policy#domain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetDomainPermissionsPolicyQuery,
    headers: V1Model.GetDomainPermissionsPolicyHeaders,
    response: {
      200: 'GetDomainPermissionsPolicyResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Returns the resource policy attached to the specified domain. </p> <note> <p> The policy is a resource-based policy, not an identity-based policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies </a> in the <i>IAM User Guide</i>. </p> </note>',
      operationId: 'GetDomainPermissionsPolicy',
    },
  })
  .delete('/v1/domain/permissions/policy#domain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DeleteDomainPermissionsPolicyQuery,
    headers: V1Model.DeleteDomainPermissionsPolicyHeaders,
    response: {
      200: 'DeleteDomainPermissionsPolicyResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: ' Deletes the resource policy set on a domain. ',
      operationId: 'DeleteDomainPermissionsPolicy',
    },
  })
  .get('/v1/package#domain&repository&format&package', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DescribePackageQuery,
    headers: V1Model.DescribePackageHeaders,
    response: {
      200: 'DescribePackageResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDescription.html">PackageDescription</a> object that contains information about the requested package.',
      operationId: 'DescribePackage',
    },
  })
  .post('/v1/package#domain&repository&format&package', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.PutPackageOriginConfigurationQuery,
    headers: V1Model.PutPackageOriginConfigurationHeaders,
    body: V1Model.PutPackageOriginConfigurationBody,
    response: {
      200: 'PutPackageOriginConfigurationResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the package origin configuration for a package.</p> <p>The package origin configuration determines how new versions of a package can be added to a repository. You can allow or block direct publishing of new package versions, or ingestion and retaining of new package versions from an external connection or upstream source. For more information about package origin controls and configuration, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/package-origin-controls.html">Editing package origin controls</a> in the <i>CodeArtifact User Guide</i>.</p> <p> <code>PutPackageOriginConfiguration</code> can be called on a package that doesn\'t yet exist in the repository. When called on a package that does not exist, a package is created in the repository with no versions and the requested restrictions are set on the package. This can be used to preemptively block ingesting or retaining any versions from external connections or upstream repositories, or to block publishing any versions of the package into the repository before connecting any package managers or publishers to the repository.</p>',
      operationId: 'PutPackageOriginConfiguration',
    },
  })
  .delete('/v1/package#domain&repository&format&package', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DeletePackageQuery,
    headers: V1Model.DeletePackageHeaders,
    response: {
      200: 'DeletePackageResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a package and all associated package versions. A deleted package cannot be restored. To delete one or more package versions, use the <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DeletePackageVersions.html">DeletePackageVersions</a> API.',
      operationId: 'DeletePackage',
    },
  })
  .post(
    '/v1/package/versions/delete#domain&repository&format&package',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: V1Model.DeletePackageVersionsQuery,
      headers: V1Model.DeletePackageVersionsHeaders,
      body: V1Model.DeletePackageVersionsBody,
      response: {
        200: 'DeletePackageVersionsResult',
        480: 'AccessDeniedException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'ResourceNotFoundException',
        484: 'ThrottlingException',
        485: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          ' Deletes one or more versions of a package. A deleted package version cannot be restored in your repository. If you want to remove a package version from your repository and be able to restore it later, set its status to <code>Archived</code>. Archived packages cannot be downloaded from a repository and don\'t show up with list package APIs (for example, <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a>), but you can restore them using <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdatePackageVersionsStatus.html">UpdatePackageVersionsStatus</a>. ',
        operationId: 'DeletePackageVersions',
      },
    },
  )
  .delete('/v1/repository/permissions/policies#domain&repository', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DeleteRepositoryPermissionsPolicyQuery,
    headers: V1Model.DeleteRepositoryPermissionsPolicyHeaders,
    response: {
      200: 'DeleteRepositoryPermissionsPolicyResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Deletes the resource policy that is set on a repository. After a resource policy is deleted, the permissions allowed and denied by the deleted policy are removed. The effect of deleting a resource policy might not be immediate. </p> <important> <p> Use <code>DeleteRepositoryPermissionsPolicy</code> with caution. After a policy is deleted, Amazon Web Services users, roles, and accounts lose permissions to perform the repository actions granted by the deleted policy. </p> </important>',
      operationId: 'DeleteRepositoryPermissionsPolicy',
    },
  })
  .get('/v1/package/version#domain&repository&format&package&version', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.DescribePackageVersionQuery,
    headers: V1Model.DescribePackageVersionHeaders,
    response: {
      200: 'DescribePackageVersionResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionDescription.html">PackageVersionDescription</a> object that contains information about the requested package version. ',
      operationId: 'DescribePackageVersion',
    },
  })
  .post(
    '/v1/package/versions/dispose#domain&repository&format&package',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: V1Model.DisposePackageVersionsQuery,
      headers: V1Model.DisposePackageVersionsHeaders,
      body: V1Model.DisposePackageVersionsBody,
      response: {
        200: 'DisposePackageVersionsResult',
        480: 'AccessDeniedException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'ResourceNotFoundException',
        484: 'ThrottlingException',
        485: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p> Deletes the assets in package versions and sets the package versions\' status to <code>Disposed</code>. A disposed package version cannot be restored in your repository because its assets are deleted. </p> <p> To view all disposed package versions in a repository, use <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a> and set the <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html#API_ListPackageVersions_RequestSyntax">status</a> parameter to <code>Disposed</code>. </p> <p> To view information about a disposed package version, use <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DescribePackageVersion.html">DescribePackageVersion</a>. </p>',
        operationId: 'DisposePackageVersions',
      },
    },
  )
  .post('/v1/authorization-token#domain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetAuthorizationTokenQuery,
    headers: V1Model.GetAuthorizationTokenHeaders,
    response: {
      200: 'GetAuthorizationTokenResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Generates a temporary authorization token for accessing repositories in the domain. This API requires the <code>codeartifact:GetAuthorizationToken</code> and <code>sts:GetServiceBearerToken</code> permissions. For more information about authorization tokens, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/tokens-authentication.html">CodeArtifact authentication and tokens</a>. </p> <note> <p>CodeArtifact authorization tokens are valid for a period of 12 hours when created with the <code>login</code> command. You can call <code>login</code> periodically to refresh the token. When you create an authorization token with the <code>GetAuthorizationToken</code> API, you can set a custom authorization period, up to a maximum of 12 hours, with the <code>durationSeconds</code> parameter.</p> <p>The authorization period begins after <code>login</code> or <code>GetAuthorizationToken</code> is called. If <code>login</code> or <code>GetAuthorizationToken</code> is called while assuming a role, the token lifetime is independent of the maximum session duration of the role. For example, if you call <code>sts assume-role</code> and specify a session duration of 15 minutes, then generate a CodeArtifact authorization token, the token will be valid for the full authorization period even though this is longer than the 15-minute session duration.</p> <p>See <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM Roles</a> for more information on controlling session duration. </p> </note>',
      operationId: 'GetAuthorizationToken',
    },
  })
  .get(
    '/v1/package/version/asset#domain&repository&format&package&version&asset',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V1Model.GetPackageVersionAssetQuery,
      headers: V1Model.GetPackageVersionAssetHeaders,
      response: {
        200: 'GetPackageVersionAssetResult',
        480: 'AccessDeniedException',
        481: 'InternalServerException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'ValidationException',
        485: 'ConflictException',
      },
      detail: {
        tags: [],
        description:
          ' Returns an asset (or file) that is in a package. For example, for a Maven package version, use <code>GetPackageVersionAsset</code> to download a <code>JAR</code> file, a <code>POM</code> file, or any other assets in the package version. ',
        operationId: 'GetPackageVersionAsset',
      },
    },
  )
  .get(
    '/v1/package/version/readme#domain&repository&format&package&version',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V1Model.GetPackageVersionReadmeQuery,
      headers: V1Model.GetPackageVersionReadmeHeaders,
      response: {
        200: 'GetPackageVersionReadmeResult',
        480: 'AccessDeniedException',
        481: 'InternalServerException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p> Gets the readme file or descriptive text for a package version. </p> <p> The returned text might contain formatting. For example, it might contain formatting for Markdown or reStructuredText. </p>',
        operationId: 'GetPackageVersionReadme',
      },
    },
  )
  .get('/v1/repository/endpoint#domain&repository&format', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetRepositoryEndpointQuery,
    headers: V1Model.GetRepositoryEndpointHeaders,
    response: {
      200: 'GetRepositoryEndpointResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Returns the endpoint of a repository for a specific package format. A repository has one endpoint for each package format: </p> <ul> <li> <p> <code>maven</code> </p> </li> <li> <p> <code>npm</code> </p> </li> <li> <p> <code>nuget</code> </p> </li> <li> <p> <code>pypi</code> </p> </li> </ul>',
      operationId: 'GetRepositoryEndpoint',
    },
  })
  .get('/v1/repository/permissions/policy#domain&repository', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetRepositoryPermissionsPolicyQuery,
    headers: V1Model.GetRepositoryPermissionsPolicyHeaders,
    response: {
      200: 'GetRepositoryPermissionsPolicyResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: ' Returns the resource policy that is set on a repository. ',
      operationId: 'GetRepositoryPermissionsPolicy',
    },
  })
  .put('/v1/repository/permissions/policy#domain&repository', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.PutRepositoryPermissionsPolicyQuery,
    headers: V1Model.PutRepositoryPermissionsPolicyHeaders,
    body: V1Model.PutRepositoryPermissionsPolicyBody,
    response: {
      200: 'PutRepositoryPermissionsPolicyResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Sets the resource policy on a repository that specifies permissions to access it. </p> <p> When you call <code>PutRepositoryPermissionsPolicy</code>, the resource policy on the repository is ignored when evaluting permissions. This ensures that the owner of a repository cannot lock themselves out of the repository, which would prevent them from being able to update the resource policy. </p>',
      operationId: 'PutRepositoryPermissionsPolicy',
    },
  })
  .post('/v1/domains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListDomainsQuery,
    headers: V1Model.ListDomainsHeaders,
    body: V1Model.ListDomainsBody,
    response: {
      200: 'ListDomainsResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionDescription.html">DomainSummary</a> objects for all domains owned by the Amazon Web Services account that makes this call. Each returned <code>DomainSummary</code> object contains information about a domain. ',
      operationId: 'ListDomains',
    },
  })
  .post(
    '/v1/package/version/assets#domain&repository&format&package&version',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V1Model.ListPackageVersionAssetsQuery,
      headers: V1Model.ListPackageVersionAssetsHeaders,
      response: {
        200: 'ListPackageVersionAssetsResult',
        480: 'AccessDeniedException',
        481: 'InternalServerException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          ' Returns a list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> objects for assets in a package version. ',
        operationId: 'ListPackageVersionAssets',
      },
    },
  )
  .post(
    '/v1/package/version/dependencies#domain&repository&format&package&version',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: V1Model.ListPackageVersionDependenciesQuery,
      headers: V1Model.ListPackageVersionDependenciesHeaders,
      response: {
        200: 'ListPackageVersionDependenciesResult',
        480: 'AccessDeniedException',
        481: 'InternalServerException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          ' Returns the direct dependencies for a package version. The dependencies are returned as <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDependency.html">PackageDependency</a> objects. CodeArtifact extracts the dependencies for a package version from the metadata file for the package format (for example, the <code>package.json</code> file for npm packages and the <code>pom.xml</code> file for Maven). Any package version dependencies that are not listed in the configuration file are not returned. ',
        operationId: 'ListPackageVersionDependencies',
      },
    },
  )
  .post('/v1/package/versions#domain&repository&format&package', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListPackageVersionsQuery,
    headers: V1Model.ListPackageVersionsHeaders,
    response: {
      200: 'ListPackageVersionsResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionSummary.html">PackageVersionSummary</a> objects for package versions in a repository that match the request parameters. Package versions of all statuses will be returned by default when calling <code>list-package-versions</code> with no <code>--status</code> parameter. ',
      operationId: 'ListPackageVersions',
    },
  })
  .post('/v1/packages#domain&repository', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListPackagesQuery,
    headers: V1Model.ListPackagesHeaders,
    response: {
      200: 'ListPackagesResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageSummary.html">PackageSummary</a> objects for packages in a repository that match the request parameters. ',
      operationId: 'ListPackages',
    },
  })
  .post('/v1/repositories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListRepositoriesQuery,
    headers: V1Model.ListRepositoriesHeaders,
    response: {
      200: 'ListRepositoriesResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_RepositorySummary.html">RepositorySummary</a> objects. Each <code>RepositorySummary</code> contains information about a repository in the specified Amazon Web Services account and that matches the input parameters. ',
      operationId: 'ListRepositories',
    },
  })
  .post('/v1/domain/repositories#domain', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListRepositoriesInDomainQuery,
    headers: V1Model.ListRepositoriesInDomainHeaders,
    response: {
      200: 'ListRepositoriesInDomainResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_RepositorySummary.html">RepositorySummary</a> objects. Each <code>RepositorySummary</code> contains information about a repository in the specified domain and that matches the input parameters. ',
      operationId: 'ListRepositoriesInDomain',
    },
  })
  .post('/v1/tags#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListTagsForResourceQuery,
    headers: V1Model.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResult',
      480: 'AccessDeniedException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in CodeArtifact.',
      operationId: 'ListTagsForResource',
    },
  })
  .post(
    '/v1/package/version/publish#domain&repository&format&package&version&asset&x-amz-content-sha256',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: V1Model.PublishPackageVersionQuery,
      headers: V1Model.PublishPackageVersionHeaders,
      body: V1Model.PublishPackageVersionBody,
      response: {
        200: 'PublishPackageVersionResult',
        480: 'AccessDeniedException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'ResourceNotFoundException',
        484: 'ServiceQuotaExceededException',
        485: 'ThrottlingException',
        486: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a new package version containing one or more assets (or files).</p> <p>The <code>unfinished</code> flag can be used to keep the package version in the <code>Unfinished</code> state until all of its assets have been uploaded (see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/packages-overview.html#package-version-status.html#package-version-status">Package version status</a> in the <i>CodeArtifact user guide</i>). To set the package version’s status to <code>Published</code>, omit the <code>unfinished</code> flag when uploading the final asset, or set the status using <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdatePackageVersionsStatus.html">UpdatePackageVersionStatus</a>. Once a package version’s status is set to <code>Published</code>, it cannot change back to <code>Unfinished</code>.</p> <note> <p>Only generic packages can be published using this API. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/using-generic.html">Using generic packages</a> in the <i>CodeArtifact User Guide</i>.</p> </note>',
        operationId: 'PublishPackageVersion',
      },
    },
  )
  .put('/v1/domain/permissions/policy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.PutDomainPermissionsPolicyHeaders,
    body: V1Model.PutDomainPermissionsPolicyBody,
    response: {
      200: 'PutDomainPermissionsPolicyResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Sets a resource policy on a domain that specifies permissions to access it. </p> <p> When you call <code>PutDomainPermissionsPolicy</code>, the resource policy on the domain is ignored when evaluting permissions. This ensures that the owner of a domain cannot lock themselves out of the domain, which would prevent them from being able to update the resource policy. </p>',
      operationId: 'PutDomainPermissionsPolicy',
    },
  })
  .post('/v1/tag#resourceArn', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.TagResourceQuery,
    headers: V1Model.TagResourceHeaders,
    body: V1Model.TagResourceBody,
    response: {
      200: 'TagResourceResult',
      480: 'AccessDeniedException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Adds or updates tags for a resource in CodeArtifact.',
      operationId: 'TagResource',
    },
  })
  .post('/v1/untag#resourceArn', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.UntagResourceQuery,
    headers: V1Model.UntagResourceHeaders,
    body: V1Model.UntagResourceBody,
    response: {
      200: 'UntagResourceResult',
      480: 'AccessDeniedException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Removes tags from a resource in CodeArtifact.',
      operationId: 'UntagResource',
    },
  })
  .post(
    '/v1/package/versions/update_status#domain&repository&format&package',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: V1Model.UpdatePackageVersionsStatusQuery,
      headers: V1Model.UpdatePackageVersionsStatusHeaders,
      body: V1Model.UpdatePackageVersionsStatusBody,
      response: {
        200: 'UpdatePackageVersionsStatusResult',
        480: 'AccessDeniedException',
        481: 'ConflictException',
        482: 'InternalServerException',
        483: 'ResourceNotFoundException',
        484: 'ThrottlingException',
        485: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          ' Updates the status of one or more versions of a package. Using <code>UpdatePackageVersionsStatus</code>, you can update the status of package versions to <code>Archived</code>, <code>Published</code>, or <code>Unlisted</code>. To set the status of a package version to <code>Disposed</code>, use <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DisposePackageVersions.html">DisposePackageVersions</a>. ',
        operationId: 'UpdatePackageVersionsStatus',
      },
    },
  )
