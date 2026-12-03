import { t, type UnwrapSchema } from 'elysia'
import { OsVersionSchema, TagValueSchema } from '../../components/schemas'

export const CreatecomponentModel = {
  CreateComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateComponentBody: t.Object({
    name: t.String({
      pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
      description: 'The name of the component.',
    }),
    semanticVersion: t.String({
      pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
      description:
        '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'Describes the contents of the component.',
      }),
    ),
    changeDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
      }),
    ),
    platform: t.UnionEnum(['Windows', 'Linux'], {
      description: 'The operating system platform of the component.',
      default: undefined,
    }),
    supportedOsVersions: t.Optional(
      t.Array(OsVersionSchema, {
        minItems: 1,
        maxItems: 25,
        description:
          'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
      }),
    ),
    data: t.Optional(
      t.String({
        pattern: '[^\\x00]+',
        minLength: 1,
        maxLength: 16000,
        description:
          'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
      }),
    ),
    kmsKeyId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The ID of the KMS key that is used to encrypt this component.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags that apply to the component.',
      }),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token of the component.',
    }),
  }),
} as const

export type CreatecomponentModel = {
  [k in keyof typeof CreatecomponentModel]: UnwrapSchema<(typeof CreatecomponentModel)[k]>
}
