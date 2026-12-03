import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository/external-connection#domain&repository&external-connection',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/copy#domain&source-repository&destination-repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domain#domain',
    sValidator(
      'query',
      v.object({
        domain: v.pipe(
          v.string(),
          v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain#domain',
    sValidator(
      'query',
      v.object({
        domain: v.pipe(
          v.string(),
          v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domain#domain',
    sValidator(
      'query',
      v.object({
        domain: v.pipe(
          v.string(),
          v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domain/permissions/policy#domain',
    sValidator(
      'query',
      v.object({
        domain: v.pipe(
          v.string(),
          v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domain/permissions/policy#domain',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package#domain&repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package#domain&repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/package#domain&repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/delete#domain&repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        versions: v.pipe(
          v.pipe(v.array(PackageVersionSchema), v.maxLength(100)),
          v.description(
            ' An array of strings that specify the versions of the package to delete. ',
          ),
        ),
        expectedStatus: v.optional(
          v.pipe(
            v.picklist(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted']),
            v.description(' The expected status of the package version to delete. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/repository/permissions/policies#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version#domain&repository&format&package&version',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/dispose#domain&repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/authorization-token#domain',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version/asset#domain&repository&format&package&version&asset',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/package/version/readme#domain&repository&format&package&version',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository/endpoint#domain&repository&format',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/repository/permissions/policy#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/repository/permissions/policy#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domains',
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/assets#domain&repository&format&package&version',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/dependencies#domain&repository&format&package&version',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions#domain&repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/packages#domain&repository',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/repositories',
    sValidator(
      'query',
      v.partial(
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
          'next-token': v.pipe(
            v.string(),
            v.regex(/\S+/),
            v.minCodePoints(1),
            v.maxCodePoints(2000),
          ),
          maxResults: v.string(),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domain/repositories#domain',
    sValidator(
      'query',
      v.object({
        domain: v.pipe(
          v.string(),
          v.regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        'domain-owner': v.optional(v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))),
        'administrator-account': v.optional(
          v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12)),
        ),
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags#resourceArn',
    sValidator(
      'query',
      v.object({
        resourceArn: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(1011)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/version/publish#domain&repository&format&package&version&asset&x-amz-content-sha256',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.pipe(v.string(), v.regex(/[0-9a-f]+/), v.codePoints(64)),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        assetContent: v.pipe(v.string(), v.description('The content of the asset to publish.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/domain/permissions/policy',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tag#resourceArn',
    sValidator(
      'query',
      v.object({
        resourceArn: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(1011)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description('The tags you want to modify or add to the resource.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/untag#resourceArn',
    sValidator(
      'query',
      v.object({
        resourceArn: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(1011)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        tagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
          v.description('The tag key for each tag that you want to remove from the resource.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/package/versions/update_status#domain&repository&format&package',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
