import { t, type UnwrapSchema } from 'elysia'
import { ArnSchema } from '../../components/schemas'

export const BatchdeleteworldsModel = {
  BatchDeleteWorldsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteWorldsBody: t.Object({
    worlds: t.Array(ArnSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
    }),
  }),
} as const

export type BatchdeleteworldsModel = {
  [k in keyof typeof BatchdeleteworldsModel]: UnwrapSchema<(typeof BatchdeleteworldsModel)[k]>
}
