import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'external-connection': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository/external-connection#domain&repository&external-connection',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'external-connection': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/copy#domain&source-repository&destination-repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'source-repository': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'destination-repository': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({
            description:
              '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          })
          .exactOptional(),
        versionRevisions: z
          .record(z.string(), PackageVersionRevisionSchema)
          .meta({
            description:
              '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          })
          .exactOptional(),
        allowOverwrite: z
          .boolean()
          .meta({
            description:
              ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
          })
          .exactOptional(),
        includeFromUpstream: z
          .boolean()
          .meta({
            description:
              ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domain#domain',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain#domain',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        encryptionKey: z
          .string()
          .regex(/\S+/)
          .min(1)
          .max(1011)
          .meta({
            description:
              '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'One or more tag key-value pairs for the domain.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domain#domain',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/\P{C}*/u)
          .max(1000)
          .meta({ description: ' An updated repository description. ' })
          .exactOptional(),
        upstreams: z
          .array(UpstreamRepositorySchema)
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/\P{C}*/u)
          .max(1000)
          .meta({ description: ' A description of the created repository. ' })
          .exactOptional(),
        upstreams: z
          .array(UpstreamRepositorySchema)
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'One or more tag key-value pairs for the repository.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domain/permissions/policy#domain',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domain/permissions/policy#domain',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'policy-revision': z.string().regex(/\S+/).min(1).max(100).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package#domain&repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package#domain&repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        restrictions: z
          .object({
            publish: z
              .intersection(
                AllowPublishSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
                  }),
              )
              .exactOptional(),
            upstream: z
              .intersection(
                AllowUpstreamSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/package#domain&repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/delete#domain&repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({
            description:
              ' An array of strings that specify the versions of the package to delete. ',
          }),
        expectedStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({ description: ' The expected status of the package version to delete. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository/permissions/policies#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'policy-revision': z.string().regex(/\S+/).min(1).max(100).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version#domain&repository&format&package&version',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/dispose#domain&repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({ description: ' The versions of the package you want to dispose. ' }),
        versionRevisions: z
          .record(z.string(), PackageVersionRevisionSchema)
          .meta({ description: ' The revisions of the package versions you want to dispose. ' })
          .exactOptional(),
        expectedStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({ description: ' The expected status of the package version to dispose. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/authorization-token#domain',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(43200),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version/asset#domain&repository&format&package&version&asset',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        asset: z
          .string()
          .regex(/\P{C}+/u)
          .min(1)
          .max(255),
        revision: z.string().regex(/\S+/).min(1).max(50).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version/readme#domain&repository&format&package&version',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository/endpoint#domain&repository&format',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository/permissions/policy#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/repository/permissions/policy#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        policyRevision: z
          .string()
          .regex(/\S+/)
          .min(1)
          .max(100)
          .meta({
            description:
              " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
          })
          .exactOptional(),
        policyDocument: z
          .string()
          .regex(/[\P{C}\s]+/u)
          .min(1)
          .max(7168)
          .meta({
            description:
              ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: ' The maximum number of results to return per page. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/\S+/)
          .min(1)
          .max(2000)
          .meta({
            description:
              ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/assets#domain&repository&format&package&version',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/dependencies#domain&repository&format&package&version',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions#domain&repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        status: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .exactOptional(),
        sortBy: z.literal('PUBLISHED_TIME').exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        originType: z.enum(['INTERNAL', 'EXTERNAL', 'UNKNOWN']).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/packages#domain&repository',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']).exactOptional(),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        'package-prefix': z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        publish: z.enum(['ALLOW', 'BLOCK']).exactOptional(),
        upstream: z.enum(['ALLOW', 'BLOCK']).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/repositories',
    sValidator(
      'query',
      z.object({
        'repository-prefix': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100)
          .exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain/repositories#domain',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'administrator-account': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'repository-prefix': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100)
          .exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags#resourceArn',
    sValidator('query', z.object({ resourceArn: z.string().regex(/\S+/).min(1).max(1011) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/publish#domain&repository&format&package&version&asset&x-amz-content-sha256',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        asset: z
          .string()
          .regex(/\P{C}+/u)
          .min(1)
          .max(255),
        unfinished: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z
          .string()
          .regex(/[0-9a-f]+/)
          .length(64),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        assetContent: z.string().meta({ description: 'The content of the asset to publish.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/domain/permissions/policy',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50)
          .meta({ description: ' The name of the domain on which to set the resource policy. ' }),
        domainOwner: z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          })
          .exactOptional(),
        policyRevision: z
          .string()
          .regex(/\S+/)
          .min(1)
          .max(100)
          .meta({
            description:
              " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
          })
          .exactOptional(),
        policyDocument: z
          .string()
          .regex(/[\P{C}\s]+/u)
          .min(1)
          .max(7168)
          .meta({
            description:
              ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tag#resourceArn',
    sValidator('query', z.object({ resourceArn: z.string().regex(/\S+/).min(1).max(1011) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'The tags you want to modify or add to the resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/untag#resourceArn',
    sValidator('query', z.object({ resourceArn: z.string().regex(/\S+/).min(1).max(1011) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tagKeys: z
          .array(TagKeySchema)
          .min(0)
          .max(200)
          .meta({
            description: 'The tag key for each tag that you want to remove from the resource.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/update_status#domain&repository&format&package',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({
            description:
              ' An array of strings that specify the versions of the package with the statuses to update. ',
          }),
        versionRevisions: z
          .record(z.string(), PackageVersionRevisionSchema)
          .meta({
            description:
              ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
          })
          .exactOptional(),
        expectedStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({
            description:
              " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
          })
          .exactOptional(),
        targetStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({ description: ' The status you want to change the package version status to. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
