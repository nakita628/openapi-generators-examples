import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BlobSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
  ArchitectureSchema,
  RuntimeSchema,
} from '../components'

export const _20181031Handler = new Hono()
  .get(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy',
    sValidator(
      'param',
      v.object({
        LayerName: v.pipe(
          v.string(),
          v.regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy',
    sValidator(
      'param',
      v.object({
        LayerName: v.pipe(
          v.string(),
          v.regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ RevisionId: v.string() }))),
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
        StatementId: v.pipe(
          v.pipe(v.string(), v.regex(/([a-zA-Z0-9-_]+)/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'An identifier that distinguishes the policy from others on the same layer version.',
          ),
        ),
        Action: v.pipe(
          v.pipe(v.string(), v.regex(/lambda:GetLayerVersion/), v.maxCodePoints(22)),
          v.description(
            'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
          ),
        ),
        Principal: v.pipe(
          v.pipe(v.string(), v.regex(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)),
          v.description(
            'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
          ),
        ),
        OrganizationId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/o-[a-z0-9]{10,32}/), v.maxCodePoints(34)),
            v.description(
              'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber',
    sValidator(
      'param',
      v.object({
        LayerName: v.pipe(
          v.string(),
          v.regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber',
    sValidator(
      'param',
      v.object({
        LayerName: v.pipe(
          v.string(),
          v.regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    '/2018-10-31/layers#find=LayerVersion&Arn',
    sValidator(
      'query',
      v.object({
        Arn: v.pipe(
          v.string(),
          v.regex(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        find: v.literal('LayerVersion'),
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
    '/2018-10-31/layers/:LayerName/versions',
    sValidator(
      'param',
      v.object({
        LayerName: v.pipe(
          v.string(),
          v.regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          CompatibleRuntime: v.picklist([
            'nodejs',
            'nodejs4.3',
            'nodejs6.10',
            'nodejs8.10',
            'nodejs10.x',
            'nodejs12.x',
            'nodejs14.x',
            'nodejs16.x',
            'java8',
            'java8.al2',
            'java11',
            'python2.7',
            'python3.6',
            'python3.7',
            'python3.8',
            'python3.9',
            'dotnetcore1.0',
            'dotnetcore2.0',
            'dotnetcore2.1',
            'dotnetcore3.1',
            'dotnet6',
            'nodejs4.3-edge',
            'go1.x',
            'ruby2.5',
            'ruby2.7',
            'provided',
            'provided.al2',
            'nodejs18.x',
            'python3.10',
            'java17',
            'ruby3.2',
            'python3.11',
          ]),
          Marker: v.string(),
          MaxItems: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          CompatibleArchitecture: v.picklist(['x86_64', 'arm64']),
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
    '/2018-10-31/layers/:LayerName/versions',
    sValidator(
      'param',
      v.object({
        LayerName: v.pipe(
          v.string(),
          v.regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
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
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The description of the version.'),
          ),
        ),
        Content: v.pipe(
          v.partial(
            v.object({
              S3Bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket of the layer archive.')),
              ]),
              S3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('The Amazon S3 key of the layer archive.')),
              ]),
              S3ObjectVersion: v.intersect([
                S3ObjectVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'For versioned objects, the version of the layer archive object to use.',
                  ),
                ),
              ]),
              ZipFile: v.intersect([
                BlobSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
          ),
        ),
        CompatibleRuntimes: v.optional(
          v.pipe(
            v.pipe(v.array(RuntimeSchema), v.maxLength(15)),
            v.description(
              '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
            ),
          ),
        ),
        LicenseInfo: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(512)),
            v.description(
              '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
            ),
          ),
        ),
        CompatibleArchitectures: v.optional(
          v.pipe(
            v.pipe(v.array(ArchitectureSchema), v.maxLength(2)),
            v.description(
              'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2018-10-31/layers',
    sValidator(
      'query',
      v.partial(
        v.object({
          CompatibleRuntime: v.picklist([
            'nodejs',
            'nodejs4.3',
            'nodejs6.10',
            'nodejs8.10',
            'nodejs10.x',
            'nodejs12.x',
            'nodejs14.x',
            'nodejs16.x',
            'java8',
            'java8.al2',
            'java11',
            'python2.7',
            'python3.6',
            'python3.7',
            'python3.8',
            'python3.9',
            'dotnetcore1.0',
            'dotnetcore2.0',
            'dotnetcore2.1',
            'dotnetcore3.1',
            'dotnet6',
            'nodejs4.3-edge',
            'go1.x',
            'ruby2.5',
            'ruby2.7',
            'provided',
            'provided.al2',
            'nodejs18.x',
            'python3.10',
            'java17',
            'ruby3.2',
            'python3.11',
          ]),
          Marker: v.string(),
          MaxItems: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          CompatibleArchitecture: v.picklist(['x86_64', 'arm64']),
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
  .delete(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy/:StatementId',
    sValidator(
      'param',
      v.object({
        LayerName: v.pipe(
          v.string(),
          v.regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        StatementId: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z0-9-_]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ RevisionId: v.string() }))),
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
