import { t, type UnwrapSchema } from 'elysia'
import { SourceServerIDSchema, TagValueSchema } from '../../components/schemas'

export const StartcutoverModel = {
  StartCutoverHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartCutoverBody: t.Object({
    sourceServerIDs: t.Array(SourceServerIDSchema, {
      minItems: 1,
      maxItems: 200,
      description: 'Start Cutover by Source Server IDs.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, { description: 'Start Cutover by Tags.' }),
    ),
  }),
} as const

export type StartcutoverModel = {
  [k in keyof typeof StartcutoverModel]: UnwrapSchema<(typeof StartcutoverModel)[k]>
}
