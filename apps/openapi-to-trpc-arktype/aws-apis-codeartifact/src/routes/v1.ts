import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllowPublishSchema,
  AllowUpstreamSchema,
  AssociateExternalConnectionResultSchema,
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
  DisassociateExternalConnectionResultSchema,
  DisposePackageVersionsResultSchema,
  GetAuthorizationTokenResultSchema,
  GetDomainPermissionsPolicyResultSchema,
  GetPackageVersionAssetResultSchema,
  GetPackageVersionReadmeResultSchema,
  GetRepositoryEndpointResultSchema,
  GetRepositoryPermissionsPolicyResultSchema,
  ListDomainsResultSchema,
  ListPackageVersionAssetsResultSchema,
  ListPackageVersionDependenciesResultSchema,
  ListPackageVersionsResultSchema,
  ListPackagesResultSchema,
  ListRepositoriesInDomainResultSchema,
  ListRepositoriesResultSchema,
  ListTagsForResourceResultSchema,
  PackageVersionRevisionSchema,
  PackageVersionSchema,
  PublishPackageVersionResultSchema,
  PutDomainPermissionsPolicyResultSchema,
  PutPackageOriginConfigurationResultSchema,
  PutRepositoryPermissionsPolicyResultSchema,
  TagKeySchema,
  TagResourceResultSchema,
  TagSchema,
  UntagResourceResultSchema,
  UpdatePackageVersionsStatusResultSchema,
  UpdateRepositoryResultSchema,
  UpstreamRepositorySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1RepositoryExternalConnectionDomainRepositoryExternalConnection: t.procedure
    .input(
      type({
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
      }),
    )
    .output(AssociateExternalConnectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryExternalConnectionDomainRepositoryExternalConnection: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DisassociateExternalConnectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackage: t.procedure
    .input(
      type({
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
      }),
    )
    .output(CopyPackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainDomain: t.procedure
    .input(
      type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(DescribeDomainResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainDomain: t.procedure
    .input(
      type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      }),
    )
    .output(CreateDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainDomain: t.procedure
    .input(
      type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(DeleteDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryDomainRepository: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DescribeRepositoryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RepositoryDomainRepository: t.procedure
    .input(
      type({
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
        'description?': type('string')
          .and(/\P{C}*/u)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' An updated repository description. '),
        'upstreams?': type(UpstreamRepositorySchema)
          .array()
          .describe(
            ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          ),
      }),
    )
    .output(UpdateRepositoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RepositoryDomainRepository: t.procedure
    .input(
      type({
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
      }),
    )
    .output(CreateRepositoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryDomainRepository: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DeleteRepositoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainPermissionsPolicyDomain: t.procedure
    .input(
      type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(GetDomainPermissionsPolicyResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainPermissionsPolicyDomain: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DeleteDomainPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DescribePackageResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      type({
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
      }),
    )
    .output(PutPackageOriginConfigurationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DeletePackageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDeleteDomainRepositoryFormatPackage: t.procedure
    .input(
      type({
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
        versions: type(type(PackageVersionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(' An array of strings that specify the versions of the package to delete. '),
        'expectedStatus?': type(
          "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
        ).describe(' The expected status of the package version to delete. '),
      }),
    )
    .output(DeletePackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryPermissionsPoliciesDomainRepository: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DeleteRepositoryPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DescribePackageVersionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDisposeDomainRepositoryFormatPackage: t.procedure
    .input(
      type({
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
        versions: type(type(PackageVersionSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(' The versions of the package you want to dispose. '),
        'versionRevisions?': type({ '[string]': PackageVersionRevisionSchema }).describe(
          ' The revisions of the package versions you want to dispose. ',
        ),
        'expectedStatus?': type(
          "'Published' | 'Unfinished' | 'Unlisted' | 'Archived' | 'Disposed' | 'Deleted'",
        ).describe(' The expected status of the package version to dispose. '),
      }),
    )
    .output(DisposePackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthorizationTokenDomain: t.procedure
    .input(
      type({
        domain: type('string')
          .and(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'domain-owner?': type('string')
          .and(/[0-9]{12}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'duration?': 'number.integer >= 0 & number.integer <= 43200',
      }),
    )
    .output(GetAuthorizationTokenResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAsset: t.procedure
    .input(
      type({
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
      }),
    )
    .output(GetPackageVersionAssetResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionReadmeDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      type({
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
      }),
    )
    .output(GetPackageVersionReadmeResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryEndpointDomainRepositoryFormat: t.procedure
    .input(
      type({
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
      }),
    )
    .output(GetRepositoryEndpointResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryPermissionsPolicyDomainRepository: t.procedure
    .input(
      type({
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
      }),
    )
    .output(GetRepositoryPermissionsPolicyResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RepositoryPermissionsPolicyDomainRepository: t.procedure
    .input(
      type({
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
      }),
    )
    .output(PutRepositoryPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Domains: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListDomainsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionAssetsDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      type({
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
        'max-results?': 'number.integer >= 1 & number.integer <= 1000',
        'next-token?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListPackageVersionAssetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionDependenciesDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      type({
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
      }),
    )
    .output(ListPackageVersionDependenciesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDomainRepositoryFormatPackage: t.procedure
    .input(
      type({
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
        'max-results?': 'number.integer >= 1 & number.integer <= 1000',
        'next-token?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'originType?': "'INTERNAL' | 'EXTERNAL' | 'UNKNOWN'",
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListPackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackagesDomainRepository: t.procedure
    .input(
      type({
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
        'max-results?': 'number.integer >= 1 & number.integer <= 1000',
        'next-token?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'publish?': "'ALLOW' | 'BLOCK'",
        'upstream?': "'ALLOW' | 'BLOCK'",
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListPackagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Repositories: t.procedure
    .input(
      type({
        'repository-prefix?': type('string')
          .and(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 1000',
        'next-token?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListRepositoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainRepositoriesDomain: t.procedure
    .input(
      type({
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
        'max-results?': 'number.integer >= 1 & number.integer <= 1000',
        'next-token?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListRepositoriesInDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256: t.procedure
    .input(
      type({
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
        'unfinished?': 'boolean',
        assetContent: type('string').describe('The content of the asset to publish.'),
      }),
    )
    .output(PublishPackageVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DomainPermissionsPolicy: t.procedure
    .input(
      type({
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
      }),
    )
    .output(PutDomainPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        tags: type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe('The tags you want to modify or add to the resource.'),
      }),
    )
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UntagResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        tagKeys: type(type(TagKeySchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe('The tag key for each tag that you want to remove from the resource.'),
      }),
    )
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsUpdateStatusDomainRepositoryFormatPackage: t.procedure
    .input(
      type({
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
      }),
    )
    .output(UpdatePackageVersionsStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
