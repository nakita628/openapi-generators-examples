import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagresourceModel = {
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
    resourceShareArn: t.Optional(
      t.String({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
      }),
    ),
    tags: t.Array(TagSchema, {
      description:
        'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
    }),
    resourceArn: t.Optional(
      t.String({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
      }),
    ),
  }),
} as const

export type TagresourceModel = {
  [k in keyof typeof TagresourceModel]: UnwrapSchema<(typeof TagresourceModel)[k]>
}
