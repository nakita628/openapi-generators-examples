import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PackageVersionSchema,
  PackageVersionRevisionSchema,
  TagSchema,
  UpstreamRepositorySchema,
  AllowPublishSchema,
  AllowUpstreamSchema,
  TagKeySchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/repository/external-connection#domain&repository&external-connection',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        'external-connection': Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-:]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository/external-connection#domain&repository&external-connection',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        'external-connection': Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-:]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/copy#domain&source-repository&destination-repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        'source-repository': Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        'destination-repository': Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        versions: Type.Optional(
          Type.Array(PackageVersionSchema, {
            maxItems: 100,
            description:
              '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          }),
        ),
        versionRevisions: Type.Optional(
          Type.Record(Type.String(), PackageVersionRevisionSchema, {
            description:
              '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          }),
        ),
        allowOverwrite: Type.Optional(
          Type.Boolean({
            description:
              ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
          }),
        ),
        includeFromUpstream: Type.Optional(
          Type.Boolean({
            description:
              ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domain#domain',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain#domain',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        encryptionKey: Type.Optional(
          Type.String({
            pattern: '\\S+',
            minLength: 1,
            maxLength: 1011,
            description:
              '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
          }),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description: 'One or more tag key-value pairs for the domain.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domain#domain',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/repository#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            pattern: '\\P{C}*',
            maxLength: 1000,
            description: ' An updated repository description. ',
          }),
        ),
        upstreams: Type.Optional(
          Type.Array(UpstreamRepositorySchema, {
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/repository#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            pattern: '\\P{C}*',
            maxLength: 1000,
            description: ' A description of the created repository. ',
          }),
        ),
        upstreams: Type.Optional(
          Type.Array(UpstreamRepositorySchema, {
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description: 'One or more tag key-value pairs for the repository.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domain/permissions/policy#domain',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domain/permissions/policy#domain',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        'policy-revision': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 100 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package#domain&repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package#domain&repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        restrictions: Type.Object(
          {
            publish: Type.Optional(
              Type.Intersect([
                AllowPublishSchema,
                Type.Any({
                  description:
                    'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
                }),
              ]),
            ),
            upstream: Type.Optional(
              Type.Intersect([
                AllowUpstreamSchema,
                Type.Any({
                  description:
                    'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
                }),
              ]),
            ),
          },
          {
            description:
              'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/package#domain&repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/delete#domain&repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        versions: Type.Array(PackageVersionSchema, {
          maxItems: 100,
          description: ' An array of strings that specify the versions of the package to delete. ',
        }),
        expectedStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('Published'),
              Type.Literal('Unfinished'),
              Type.Literal('Unlisted'),
              Type.Literal('Archived'),
              Type.Literal('Disposed'),
              Type.Literal('Deleted'),
            ],
            { description: ' The expected status of the package version to delete. ' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository/permissions/policies#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        'policy-revision': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 100 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version#domain&repository&format&package&version',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        version: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/dispose#domain&repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        versions: Type.Array(PackageVersionSchema, {
          maxItems: 100,
          description: ' The versions of the package you want to dispose. ',
        }),
        versionRevisions: Type.Optional(
          Type.Record(Type.String(), PackageVersionRevisionSchema, {
            description: ' The revisions of the package versions you want to dispose. ',
          }),
        ),
        expectedStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('Published'),
              Type.Literal('Unfinished'),
              Type.Literal('Unlisted'),
              Type.Literal('Archived'),
              Type.Literal('Disposed'),
              Type.Literal('Deleted'),
            ],
            { description: ' The expected status of the package version to dispose. ' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/authorization-token#domain',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        duration: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 43200,
              () => 'must be <= 43200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version/asset#domain&repository&format&package&version&asset',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        version: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        asset: Type.String({ pattern: '\\P{C}+', minLength: 1, maxLength: 255 }),
        revision: Type.Optional(Type.String({ pattern: '\\S+', minLength: 1, maxLength: 50 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version/readme#domain&repository&format&package&version',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        version: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository/endpoint#domain&repository&format',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository/permissions/policy#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/repository/permissions/policy#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        policyRevision: Type.Optional(
          Type.String({
            pattern: '\\S+',
            minLength: 1,
            maxLength: 100,
            description:
              " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
          }),
        ),
        policyDocument: Type.String({
          pattern: '[\\P{C}\\s]+',
          minLength: 1,
          maxLength: 7168,
          description:
            ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description: ' The maximum number of results to return per page. ',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            pattern: '\\S+',
            minLength: 1,
            maxLength: 2000,
            description:
              ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/assets#domain&repository&format&package&version',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        version: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 }),
        ),
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/dependencies#domain&repository&format&package&version',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        version: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        'next-token': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions#domain&repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        status: Type.Optional(
          Type.Union([
            Type.Literal('Published'),
            Type.Literal('Unfinished'),
            Type.Literal('Unlisted'),
            Type.Literal('Archived'),
            Type.Literal('Disposed'),
            Type.Literal('Deleted'),
          ]),
        ),
        sortBy: Type.Optional(Type.Literal('PUBLISHED_TIME')),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 }),
        ),
        originType: Type.Optional(
          Type.Union([Type.Literal('INTERNAL'), Type.Literal('EXTERNAL'), Type.Literal('UNKNOWN')]),
        ),
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/packages#domain&repository',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Optional(
          Type.Union([
            Type.Literal('npm'),
            Type.Literal('pypi'),
            Type.Literal('maven'),
            Type.Literal('nuget'),
            Type.Literal('generic'),
          ]),
        ),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        'package-prefix': Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 }),
        ),
        publish: Type.Optional(Type.Union([Type.Literal('ALLOW'), Type.Literal('BLOCK')])),
        upstream: Type.Optional(Type.Union([Type.Literal('ALLOW'), Type.Literal('BLOCK')])),
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/repositories',
    tbValidator(
      'query',
      Type.Object({
        'repository-prefix': Type.Optional(
          Type.String({
            pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
            minLength: 2,
            maxLength: 100,
          }),
        ),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 }),
        ),
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain/repositories#domain',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        'administrator-account': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        'repository-prefix': Type.Optional(
          Type.String({
            pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
            minLength: 2,
            maxLength: 100,
          }),
        ),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(
          Type.String({ pattern: '\\S+', minLength: 1, maxLength: 2000 }),
        ),
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags#resourceArn',
    tbValidator(
      'query',
      Type.Object({ resourceArn: Type.String({ pattern: '\\S+', minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/publish#domain&repository&format&package&version&asset&x-amz-content-sha256',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        version: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        asset: Type.String({ pattern: '\\P{C}+', minLength: 1, maxLength: 255 }),
        unfinished: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.String({ pattern: '[0-9a-f]+', minLength: 64, maxLength: 64 }),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        assetContent: Type.String({ description: 'The content of the asset to publish.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/domain/permissions/policy',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
          description: ' The name of the domain on which to set the resource policy. ',
        }),
        domainOwner: Type.Optional(
          Type.String({
            pattern: '[0-9]{12}',
            minLength: 12,
            maxLength: 12,
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          }),
        ),
        policyRevision: Type.Optional(
          Type.String({
            pattern: '\\S+',
            minLength: 1,
            maxLength: 100,
            description:
              " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
          }),
        ),
        policyDocument: Type.String({
          pattern: '[\\P{C}\\s]+',
          minLength: 1,
          maxLength: 7168,
          description:
            ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tag#resourceArn',
    tbValidator(
      'query',
      Type.Object({ resourceArn: Type.String({ pattern: '\\S+', minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Array(TagSchema, {
          minItems: 0,
          maxItems: 200,
          description: 'The tags you want to modify or add to the resource.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/untag#resourceArn',
    tbValidator(
      'query',
      Type.Object({ resourceArn: Type.String({ pattern: '\\S+', minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tagKeys: Type.Array(TagKeySchema, {
          minItems: 0,
          maxItems: 200,
          description: 'The tag key for each tag that you want to remove from the resource.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/update_status#domain&repository&format&package',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.String({
          pattern: '[a-z][a-z0-9\\-]{0,48}[a-z0-9]',
          minLength: 2,
          maxLength: 50,
        }),
        'domain-owner': Type.Optional(
          Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 }),
        ),
        repository: Type.String({
          pattern: '[A-Za-z0-9][A-Za-z0-9._\\-]{1,99}',
          minLength: 2,
          maxLength: 100,
        }),
        format: Type.Union([
          Type.Literal('npm'),
          Type.Literal('pypi'),
          Type.Literal('maven'),
          Type.Literal('nuget'),
          Type.Literal('generic'),
        ]),
        namespace: Type.Optional(
          Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
        ),
        package: Type.String({ pattern: '[^#/\\s]+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        versions: Type.Array(PackageVersionSchema, {
          maxItems: 100,
          description:
            ' An array of strings that specify the versions of the package with the statuses to update. ',
        }),
        versionRevisions: Type.Optional(
          Type.Record(Type.String(), PackageVersionRevisionSchema, {
            description:
              ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
          }),
        ),
        expectedStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('Published'),
              Type.Literal('Unfinished'),
              Type.Literal('Unlisted'),
              Type.Literal('Archived'),
              Type.Literal('Disposed'),
              Type.Literal('Deleted'),
            ],
            {
              description:
                " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
            },
          ),
        ),
        targetStatus: Type.Union(
          [
            Type.Literal('Published'),
            Type.Literal('Unfinished'),
            Type.Literal('Unlisted'),
            Type.Literal('Archived'),
            Type.Literal('Disposed'),
            Type.Literal('Deleted'),
          ],
          { description: ' The status you want to change the package version status to. ' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
