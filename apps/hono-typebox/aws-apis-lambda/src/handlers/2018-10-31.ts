import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        LayerName: Type.String({
          pattern:
            '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
          minLength: 1,
          maxLength: 140,
        }),
        VersionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy',
    tbValidator(
      'param',
      Type.Object({
        LayerName: Type.String({
          pattern:
            '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
          minLength: 1,
          maxLength: 140,
        }),
        VersionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ RevisionId: Type.Optional(Type.String()) })),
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
        StatementId: Type.String({
          pattern: '([a-zA-Z0-9-_]+)',
          minLength: 1,
          maxLength: 100,
          description:
            'An identifier that distinguishes the policy from others on the same layer version.',
        }),
        Action: Type.String({
          pattern: 'lambda:GetLayerVersion',
          maxLength: 22,
          description:
            'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
        }),
        Principal: Type.String({
          pattern: '\\d{12}|\\*|arn:(aws[a-zA-Z-]*):iam::\\d{12}:root',
          description:
            'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
        }),
        OrganizationId: Type.Optional(
          Type.String({
            pattern: 'o-[a-z0-9]{10,32}',
            maxLength: 34,
            description:
              'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber',
    tbValidator(
      'param',
      Type.Object({
        LayerName: Type.String({
          pattern:
            '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
          minLength: 1,
          maxLength: 140,
        }),
        VersionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber',
    tbValidator(
      'param',
      Type.Object({
        LayerName: Type.String({
          pattern:
            '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
          minLength: 1,
          maxLength: 140,
        }),
        VersionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/2018-10-31/layers#find=LayerVersion&Arn',
    tbValidator(
      'query',
      Type.Object({
        Arn: Type.String({
          pattern: 'arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+',
          minLength: 1,
          maxLength: 140,
        }),
        find: Type.Literal('LayerVersion'),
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
    '/2018-10-31/layers/:LayerName/versions',
    tbValidator(
      'param',
      Type.Object({
        LayerName: Type.String({
          pattern:
            '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        CompatibleRuntime: Type.Optional(
          Type.Union([
            Type.Literal('nodejs'),
            Type.Literal('nodejs4.3'),
            Type.Literal('nodejs6.10'),
            Type.Literal('nodejs8.10'),
            Type.Literal('nodejs10.x'),
            Type.Literal('nodejs12.x'),
            Type.Literal('nodejs14.x'),
            Type.Literal('nodejs16.x'),
            Type.Literal('java8'),
            Type.Literal('java8.al2'),
            Type.Literal('java11'),
            Type.Literal('python2.7'),
            Type.Literal('python3.6'),
            Type.Literal('python3.7'),
            Type.Literal('python3.8'),
            Type.Literal('python3.9'),
            Type.Literal('dotnetcore1.0'),
            Type.Literal('dotnetcore2.0'),
            Type.Literal('dotnetcore2.1'),
            Type.Literal('dotnetcore3.1'),
            Type.Literal('dotnet6'),
            Type.Literal('nodejs4.3-edge'),
            Type.Literal('go1.x'),
            Type.Literal('ruby2.5'),
            Type.Literal('ruby2.7'),
            Type.Literal('provided'),
            Type.Literal('provided.al2'),
            Type.Literal('nodejs18.x'),
            Type.Literal('python3.10'),
            Type.Literal('java17'),
            Type.Literal('ruby3.2'),
            Type.Literal('python3.11'),
          ]),
        ),
        Marker: Type.Optional(Type.String()),
        MaxItems: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        CompatibleArchitecture: Type.Optional(
          Type.Union([Type.Literal('x86_64'), Type.Literal('arm64')]),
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
    '/2018-10-31/layers/:LayerName/versions',
    tbValidator(
      'param',
      Type.Object({
        LayerName: Type.String({
          pattern:
            '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
          minLength: 1,
          maxLength: 140,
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
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 256,
            description: 'The description of the version.',
          }),
        ),
        Content: Type.Object(
          {
            S3Bucket: Type.Optional(
              Type.Intersect([
                S3BucketSchema,
                Type.Any({ description: 'The Amazon S3 bucket of the layer archive.' }),
              ]),
            ),
            S3Key: Type.Optional(
              Type.Intersect([
                S3KeySchema,
                Type.Any({ description: 'The Amazon S3 key of the layer archive.' }),
              ]),
            ),
            S3ObjectVersion: Type.Optional(
              Type.Intersect([
                S3ObjectVersionSchema,
                Type.Any({
                  description:
                    'For versioned objects, the version of the layer archive object to use.',
                }),
              ]),
            ),
            ZipFile: Type.Optional(
              Type.Intersect([
                BlobSchema,
                Type.Any({
                  description:
                    'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
                }),
              ]),
            ),
          },
          {
            description:
              'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
          },
        ),
        CompatibleRuntimes: Type.Optional(
          Type.Array(RuntimeSchema, {
            maxItems: 15,
            description:
              '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          }),
        ),
        LicenseInfo: Type.Optional(
          Type.String({
            maxLength: 512,
            description:
              '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
          }),
        ),
        CompatibleArchitectures: Type.Optional(
          Type.Array(ArchitectureSchema, {
            maxItems: 2,
            description:
              'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2018-10-31/layers',
    tbValidator(
      'query',
      Type.Object({
        CompatibleRuntime: Type.Optional(
          Type.Union([
            Type.Literal('nodejs'),
            Type.Literal('nodejs4.3'),
            Type.Literal('nodejs6.10'),
            Type.Literal('nodejs8.10'),
            Type.Literal('nodejs10.x'),
            Type.Literal('nodejs12.x'),
            Type.Literal('nodejs14.x'),
            Type.Literal('nodejs16.x'),
            Type.Literal('java8'),
            Type.Literal('java8.al2'),
            Type.Literal('java11'),
            Type.Literal('python2.7'),
            Type.Literal('python3.6'),
            Type.Literal('python3.7'),
            Type.Literal('python3.8'),
            Type.Literal('python3.9'),
            Type.Literal('dotnetcore1.0'),
            Type.Literal('dotnetcore2.0'),
            Type.Literal('dotnetcore2.1'),
            Type.Literal('dotnetcore3.1'),
            Type.Literal('dotnet6'),
            Type.Literal('nodejs4.3-edge'),
            Type.Literal('go1.x'),
            Type.Literal('ruby2.5'),
            Type.Literal('ruby2.7'),
            Type.Literal('provided'),
            Type.Literal('provided.al2'),
            Type.Literal('nodejs18.x'),
            Type.Literal('python3.10'),
            Type.Literal('java17'),
            Type.Literal('ruby3.2'),
            Type.Literal('python3.11'),
          ]),
        ),
        Marker: Type.Optional(Type.String()),
        MaxItems: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        CompatibleArchitecture: Type.Optional(
          Type.Union([Type.Literal('x86_64'), Type.Literal('arm64')]),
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
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy/:StatementId',
    tbValidator(
      'param',
      Type.Object({
        LayerName: Type.String({
          pattern:
            '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
          minLength: 1,
          maxLength: 140,
        }),
        VersionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        StatementId: Type.String({ pattern: '([a-zA-Z0-9-_]+)', minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator('query', Type.Object({ RevisionId: Type.Optional(Type.String()) })),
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
