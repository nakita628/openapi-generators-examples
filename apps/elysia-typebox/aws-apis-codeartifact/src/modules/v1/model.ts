import { t, type UnwrapSchema } from 'elysia'
import {
  AllowPublishSchema,
  AllowUpstreamSchema,
  PackageVersionSchema,
  PackageVersionRevisionSchema,
  TagSchema,
  TagKeySchema,
  UpstreamRepositorySchema,
} from '../../components/schemas'

export const V1Model = {
  AssociateExternalConnectionQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    'external-connection': t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-:]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  AssociateExternalConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateExternalConnectionQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    'external-connection': t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-:]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  DisassociateExternalConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CopyPackageVersionsQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    'source-repository': t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    'destination-repository': t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  CopyPackageVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CopyPackageVersionsBody: t.Object({
    versions: t.Optional(
      t.Array(PackageVersionSchema, {
        maxItems: 100,
        description:
          '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
      }),
    ),
    versionRevisions: t.Optional(
      t.Record(t.String(), PackageVersionRevisionSchema, {
        description:
          '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
      }),
    ),
    allowOverwrite: t.Optional(
      t.Boolean({
        description:
          ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
      }),
    ),
    includeFromUpstream: t.Optional(
      t.Boolean({
        description:
          ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
      }),
    ),
  }),
  DescribeDomainQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
  }),
  DescribeDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
  }),
  CreateDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainBody: t.Object({
    encryptionKey: t.Optional(
      t.String({
        pattern: '\\S+',
        minLength: 1,
        maxLength: 1011,
        description:
          '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description: 'One or more tag key-value pairs for the domain.',
      }),
    ),
  }),
  DeleteDomainQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
  }),
  DeleteDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeRepositoryQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  DescribeRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRepositoryQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  UpdateRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRepositoryBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '\\P{C}*',
        maxLength: 1000,
        description: ' An updated repository description. ',
      }),
    ),
    upstreams: t.Optional(
      t.Array(UpstreamRepositorySchema, {
        description:
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
      }),
    ),
  }),
  CreateRepositoryQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  CreateRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRepositoryBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '\\P{C}*',
        maxLength: 1000,
        description: ' A description of the created repository. ',
      }),
    ),
    upstreams: t.Optional(
      t.Array(UpstreamRepositorySchema, {
        description:
          ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description: 'One or more tag key-value pairs for the repository.',
      }),
    ),
  }),
  DeleteRepositoryQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  DeleteRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDomainPermissionsPolicyQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
  }),
  GetDomainPermissionsPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDomainPermissionsPolicyQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    'policy-revision': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 100 })),
  }),
  DeleteDomainPermissionsPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribePackageQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  DescribePackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutPackageOriginConfigurationQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  PutPackageOriginConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutPackageOriginConfigurationBody: t.Object({
    restrictions: t.Object(
      {
        publish: t.Optional(t.Intersect([AllowPublishSchema, t.Unknown()])),
        upstream: t.Optional(t.Intersect([AllowUpstreamSchema, t.Unknown()])),
      },
      {
        description:
          'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
      },
    ),
  }),
  DeletePackageQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  DeletePackageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeletePackageVersionsQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  DeletePackageVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeletePackageVersionsBody: t.Object({
    versions: t.Array(PackageVersionSchema, {
      maxItems: 100,
      description: ' An array of strings that specify the versions of the package to delete. ',
    }),
    expectedStatus: t.Optional(
      t.UnionEnum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'], {
        description: ' The expected status of the package version to delete. ',
        default: undefined,
      }),
    ),
  }),
  DeleteRepositoryPermissionsPolicyQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    'policy-revision': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 100 })),
  }),
  DeleteRepositoryPermissionsPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribePackageVersionQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    version: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  DescribePackageVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisposePackageVersionsQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  DisposePackageVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisposePackageVersionsBody: t.Object({
    versions: t.Array(PackageVersionSchema, {
      maxItems: 100,
      description: ' The versions of the package you want to dispose. ',
    }),
    versionRevisions: t.Optional(
      t.Record(t.String(), PackageVersionRevisionSchema, {
        description: ' The revisions of the package versions you want to dispose. ',
      }),
    ),
    expectedStatus: t.Optional(
      t.UnionEnum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'], {
        description: ' The expected status of the package version to dispose. ',
        default: undefined,
      }),
    ),
  }),
  GetAuthorizationTokenQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    duration: t.Optional(t.Integer({ minimum: 0, maximum: 43200 })),
  }),
  GetAuthorizationTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPackageVersionAssetQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    version: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    asset: t.String({ pattern: '\\P{C}+', minLength: 1, maxLength: 255 }),
    revision: t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 50 })),
  }),
  GetPackageVersionAssetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetPackageVersionReadmeQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    version: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  GetPackageVersionReadmeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRepositoryEndpointQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
  }),
  GetRepositoryEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRepositoryPermissionsPolicyQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  GetRepositoryPermissionsPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRepositoryPermissionsPolicyQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
  }),
  PutRepositoryPermissionsPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRepositoryPermissionsPolicyBody: t.Object({
    policyRevision: t.Optional(
      t.String({
        pattern: '\\S+',
        minLength: 1,
        maxLength: 100,
        description:
          " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
      }),
    ),
    policyDocument: t.String({
      pattern: '[\\P{C}\\s]+',
      minLength: 1,
      maxLength: 7168,
      description:
        ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
    }),
  }),
  ListDomainsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDomainsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: ' The maximum number of results to return per page. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '\\S+',
        minLength: 1,
        maxLength: 2000,
        description:
          ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
      }),
    ),
  }),
  ListPackageVersionAssetsQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    version: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'next-token': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 })),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListPackageVersionAssetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPackageVersionDependenciesQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    version: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    'next-token': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 })),
  }),
  ListPackageVersionDependenciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPackageVersionsQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    status: t.Optional(
      t.UnionEnum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'], {
        default: undefined,
      }),
    ),
    sortBy: t.Optional(t.Literal('PUBLISHED_TIME')),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'next-token': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 })),
    originType: t.Optional(
      t.UnionEnum(['INTERNAL', 'EXTERNAL', 'UNKNOWN'], { default: undefined }),
    ),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListPackageVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPackagesQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.Optional(
      t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    ),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    'package-prefix': t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'next-token': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 })),
    publish: t.Optional(t.UnionEnum(['ALLOW', 'BLOCK'], { default: undefined })),
    upstream: t.Optional(t.UnionEnum(['ALLOW', 'BLOCK'], { default: undefined })),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListPackagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRepositoriesQuery: t.Object({
    'repository-prefix': t.Optional(
      t.String({ pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}', minLength: 2, maxLength: 100 }),
    ),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'next-token': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 })),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListRepositoriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRepositoriesInDomainQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    'administrator-account': t.Optional(
      t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
    ),
    'repository-prefix': t.Optional(
      t.String({ pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}', minLength: 2, maxLength: 100 }),
    ),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'next-token': t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 })),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListRepositoriesInDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceQuery: t.Object({
    resourceArn: t.String({ pattern: '\\S+', minLength: 1, maxLength: 1011 }),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishPackageVersionQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    version: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
    asset: t.String({ pattern: '\\P{C}+', minLength: 1, maxLength: 255 }),
    unfinished: t.Optional(t.Boolean()),
  }),
  PublishPackageVersionHeaders: t.Object({
    'x-amz-content-sha256': t.String({ pattern: '[0-9a-f]+', minLength: 64, maxLength: 64 }),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishPackageVersionBody: t.Object({
    assetContent: t.String({ description: 'The content of the asset to publish.' }),
  }),
  PutDomainPermissionsPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDomainPermissionsPolicyBody: t.Object({
    domain: t.String({
      pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
      minLength: 2,
      maxLength: 50,
      description: ' The name of the domain on which to set the resource policy. ',
    }),
    domainOwner: t.Optional(
      t.String({
        pattern: '[0-9]{12}',
        minLength: 12,
        maxLength: 12,
        description:
          ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
      }),
    ),
    policyRevision: t.Optional(
      t.String({
        pattern: '\\S+',
        minLength: 1,
        maxLength: 100,
        description:
          " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
      }),
    ),
    policyDocument: t.String({
      pattern: '[\\P{C}\\s]+',
      minLength: 1,
      maxLength: 7168,
      description:
        ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
    }),
  }),
  TagResourceQuery: t.Object({
    resourceArn: t.String({ pattern: '\\S+', minLength: 1, maxLength: 1011 }),
  }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    tags: t.Array(TagSchema, {
      minItems: 0,
      maxItems: 200,
      description: 'The tags you want to modify or add to the resource.',
    }),
  }),
  UntagResourceQuery: t.Object({
    resourceArn: t.String({ pattern: '\\S+', minLength: 1, maxLength: 1011 }),
  }),
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagResourceBody: t.Object({
    tagKeys: t.Array(TagKeySchema, {
      minItems: 0,
      maxItems: 200,
      description: 'The tag key for each tag that you want to remove from the resource.',
    }),
  }),
  UpdatePackageVersionsStatusQuery: t.Object({
    domain: t.String({ pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]', minLength: 2, maxLength: 50 }),
    'domain-owner': t.Optional(t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })),
    repository: t.String({
      pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
      minLength: 2,
      maxLength: 100,
    }),
    format: t.UnionEnum(['npm', 'pypi', 'maven', 'nuget', 'generic'], { default: undefined }),
    namespace: t.Optional(t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 })),
    package: t.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
  }),
  UpdatePackageVersionsStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePackageVersionsStatusBody: t.Object({
    versions: t.Array(PackageVersionSchema, {
      maxItems: 100,
      description:
        ' An array of strings that specify the versions of the package with the statuses to update. ',
    }),
    versionRevisions: t.Optional(
      t.Record(t.String(), PackageVersionRevisionSchema, {
        description:
          ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
      }),
    ),
    expectedStatus: t.Optional(
      t.UnionEnum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'], {
        description:
          " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
        default: undefined,
      }),
    ),
    targetStatus: t.UnionEnum(
      ['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'],
      {
        description: ' The status you want to change the package version status to. ',
        default: undefined,
      },
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
