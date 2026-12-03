import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const ImportcomponentModel = {
  ImportComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportComponentBody: t.Object({
    name: t.String({
      pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
      description: 'The name of the component.',
    }),
    semanticVersion: t.String({
      pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
      description:
        '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The description of the component. Describes the contents of the component.',
      }),
    ),
    changeDescription: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
      }),
    ),
    type: t.UnionEnum(['BUILD', 'TEST'], {
      description:
        'The type of the component denotes whether the component is used to build the image, or only to test it.',
      default: undefined,
    }),
    format: t.Literal('SHELL', {
      description: 'The format of the resource that you want to import as a component.',
    }),
    platform: t.UnionEnum(['Windows', 'Linux'], {
      description: 'The platform of the component.',
      default: undefined,
    }),
    data: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
      }),
    ),
    kmsKeyId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The ID of the KMS key that should be used to encrypt this component.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags of the component.',
      }),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token of the component.',
    }),
  }),
} as const

export type ImportcomponentModel = {
  [k in keyof typeof ImportcomponentModel]: UnwrapSchema<(typeof ImportcomponentModel)[k]>
}
