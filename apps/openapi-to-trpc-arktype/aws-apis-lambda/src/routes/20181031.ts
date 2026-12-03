import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddLayerVersionPermissionResponseSchema,
  ArchitectureSchema,
  BlobSchema,
  GetLayerVersionPolicyResponseSchema,
  GetLayerVersionResponseSchema,
  ListLayerVersionsResponseSchema,
  ListLayersResponseSchema,
  PublishLayerVersionResponseSchema,
  RuntimeSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
} from '../components'

const t = initTRPC.create()

export const _20181031Router = t.router({
  get20181031LayersLayerNameVersionsVersionNumberPolicy: t.procedure
    .input(
      type({
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        VersionNumber: 'number.integer',
      }),
    )
    .output(GetLayerVersionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20181031LayersLayerNameVersionsVersionNumberPolicy: t.procedure
    .input(
      type({
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        VersionNumber: 'number.integer',
        'RevisionId?': 'string',
        StatementId: type('string')
          .and(/([a-zA-Z0-9-_]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'An identifier that distinguishes the policy from others on the same layer version.',
          ),
        Action: type('string')
          .and(/lambda:GetLayerVersion/)
          .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
          .describe(
            'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
          ),
        Principal: type('string')
          .and(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)
          .describe(
            'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
          ),
        'OrganizationId?': type('string')
          .and(/o-[a-z0-9]{10,32}/)
          .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
          .describe(
            'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
          ),
      }),
    )
    .output(AddLayerVersionPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersLayerNameVersionsVersionNumber: t.procedure
    .input(
      type({
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        VersionNumber: 'number.integer',
      }),
    )
    .output(GetLayerVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20181031LayersLayerNameVersionsVersionNumber: t.procedure
    .input(
      type({
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        VersionNumber: 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersFindLayerVersionArn: t.procedure
    .input(
      type({
        Arn: type('string')
          .and(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        find: "'LayerVersion'",
      }),
    )
    .output(GetLayerVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersLayerNameVersions: t.procedure
    .input(
      type({
        'CompatibleRuntime?': type.enumerated(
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
        ),
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Marker?': 'string',
        'MaxItems?': 'number.integer >= 1 & number.integer <= 50',
        'CompatibleArchitecture?': "'x86_64' | 'arm64'",
      }),
    )
    .output(ListLayerVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20181031LayersLayerNameVersions: t.procedure
    .input(
      type({
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description of the version.'),
        Content: type({
          'S3Bucket?': type(S3BucketSchema).and(
            type('unknown').describe('The Amazon S3 bucket of the layer archive.'),
          ),
          'S3Key?': type(S3KeySchema).and(
            type('unknown').describe('The Amazon S3 key of the layer archive.'),
          ),
          'S3ObjectVersion?': type(S3ObjectVersionSchema).and(
            type('unknown').describe(
              'For versioned objects, the version of the layer archive object to use.',
            ),
          ),
          'ZipFile?': type(BlobSchema).and(
            type('unknown').describe(
              'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
            ),
          ),
        }).describe(
          'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
        ),
        'CompatibleRuntimes?': type(type(RuntimeSchema).array())
          .and(type('unknown[] <= 15'))
          .describe(
            '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          ),
        'LicenseInfo?': type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
          ),
        'CompatibleArchitectures?': type(type(ArchitectureSchema).array())
          .and(type('unknown[] <= 2'))
          .describe(
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          ),
      }),
    )
    .output(PublishLayerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031Layers: t.procedure
    .input(
      type({
        'CompatibleRuntime?': type.enumerated(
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
        ),
        'Marker?': 'string',
        'MaxItems?': 'number.integer >= 1 & number.integer <= 50',
        'CompatibleArchitecture?': "'x86_64' | 'arm64'",
      }),
    )
    .output(ListLayersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20181031LayersLayerNameVersionsVersionNumberPolicyStatementId: t.procedure
    .input(
      type({
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        VersionNumber: 'number.integer',
        StatementId: type('string')
          .and(/([a-zA-Z0-9-_]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'RevisionId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
