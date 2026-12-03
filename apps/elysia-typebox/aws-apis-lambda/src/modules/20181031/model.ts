import { t, type UnwrapSchema } from 'elysia'
import {
  ArchitectureSchema,
  BlobSchema,
  RuntimeSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
} from '../../components/schemas'

export const _20181031Model = {
  GetLayerVersionPolicyParams: t.Object({
    LayerName: t.String({
      pattern:
        '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 140,
    }),
    VersionNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetLayerVersionPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddLayerVersionPermissionParams: t.Object({
    LayerName: t.String({
      pattern:
        '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 140,
    }),
    VersionNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  AddLayerVersionPermissionQuery: t.Object({ RevisionId: t.Optional(t.String()) }),
  AddLayerVersionPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddLayerVersionPermissionBody: t.Object({
    StatementId: t.String({
      pattern: '([a-zA-Z0-9-_]+)',
      minLength: 1,
      maxLength: 100,
      description:
        'An identifier that distinguishes the policy from others on the same layer version.',
    }),
    Action: t.String({
      pattern: 'lambda:GetLayerVersion',
      maxLength: 22,
      description:
        'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
    }),
    Principal: t.String({
      pattern: '\\d{12}|\\*|arn:(aws[a-zA-Z-]*):iam::\\d{12}:root',
      description:
        'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
    }),
    OrganizationId: t.Optional(
      t.String({
        pattern: 'o-[a-z0-9]{10,32}',
        maxLength: 34,
        description:
          'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
      }),
    ),
  }),
  GetLayerVersionParams: t.Object({
    LayerName: t.String({
      pattern:
        '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 140,
    }),
    VersionNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetLayerVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteLayerVersionParams: t.Object({
    LayerName: t.String({
      pattern:
        '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 140,
    }),
    VersionNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  DeleteLayerVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetLayerVersionByArnQuery: t.Object({
    Arn: t.String({
      pattern: 'arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+',
      minLength: 1,
      maxLength: 140,
    }),
    find: t.Literal('LayerVersion'),
  }),
  GetLayerVersionByArnHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLayerVersionsParams: t.Object({
    LayerName: t.String({
      pattern:
        '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  ListLayerVersionsQuery: t.Object({
    CompatibleRuntime: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    CompatibleArchitecture: t.Optional(t.UnionEnum(['x86_64', 'arm64'], { default: undefined })),
  }),
  ListLayerVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishLayerVersionParams: t.Object({
    LayerName: t.String({
      pattern:
        '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  PublishLayerVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishLayerVersionBody: t.Object({
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'The description of the version.' }),
    ),
    Content: t.Object(
      {
        S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
        S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
        S3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
        ZipFile: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
      },
      {
        description:
          'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
      },
    ),
    CompatibleRuntimes: t.Optional(
      t.Array(RuntimeSchema, {
        maxItems: 15,
        description:
          '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
      }),
    ),
    LicenseInfo: t.Optional(
      t.String({
        maxLength: 512,
        description:
          '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
      }),
    ),
    CompatibleArchitectures: t.Optional(
      t.Array(ArchitectureSchema, {
        maxItems: 2,
        description:
          'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
      }),
    ),
  }),
  ListLayersQuery: t.Object({
    CompatibleRuntime: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    CompatibleArchitecture: t.Optional(t.UnionEnum(['x86_64', 'arm64'], { default: undefined })),
  }),
  ListLayersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveLayerVersionPermissionParams: t.Object({
    LayerName: t.String({
      pattern:
        '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 140,
    }),
    VersionNumber: t.Integer({ maximum: 9007199254740991 }),
    StatementId: t.String({ pattern: '([a-zA-Z0-9-_]+)', minLength: 1, maxLength: 100 }),
  }),
  RemoveLayerVersionPermissionQuery: t.Object({ RevisionId: t.Optional(t.String()) }),
  RemoveLayerVersionPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type _20181031Model = {
  [k in keyof typeof _20181031Model]: UnwrapSchema<(typeof _20181031Model)[k]>
}
