import { t, type UnwrapSchema } from 'elysia'
import { TagKeySchema } from '../../components/schemas'

export const UntagresourceModel = {
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagResourceBody: t.Object({
    resourceArn: t.String({
      pattern:
        'arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\\d{1}|):(\\d{12}):savingsplan\\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$',
      description: 'The Amazon Resource Name (ARN) of the resource.',
    }),
    tagKeys: t.Array(TagKeySchema, { description: 'The tag keys.' }),
  }),
} as const

export type UntagresourceModel = {
  [k in keyof typeof UntagresourceModel]: UnwrapSchema<(typeof UntagresourceModel)[k]>
}
