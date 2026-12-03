import { t, type UnwrapSchema } from 'elysia'

export const VocabularyRemoveModel = {
  DeleteVocabularyParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    VocabularyId: t.String({ minLength: 1, maxLength: 500 }),
  }),
  DeleteVocabularyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type VocabularyRemoveModel = {
  [k in keyof typeof VocabularyRemoveModel]: UnwrapSchema<(typeof VocabularyRemoveModel)[k]>
}
