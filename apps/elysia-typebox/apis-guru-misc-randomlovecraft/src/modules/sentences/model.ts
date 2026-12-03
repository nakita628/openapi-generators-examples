import { t, type UnwrapSchema } from 'elysia'
import { SentenceSchema } from '../../components/schemas'

export const SentencesModel = {
  getSentencesQuery: t.Object({ limit: t.Optional(t.Integer({ maximum: 100, default: 1 })) }),
  getSentencesResponse200: t.Object({ data: t.Optional(t.Array(SentenceSchema)) }),
  getSpecificSentenceParams: t.Object({ id: t.String() }),
  getSpecificSentenceResponse200: t.Object({ data: t.Optional(SentenceSchema) }),
} as const

export type SentencesModel = {
  [k in keyof typeof SentencesModel]: UnwrapSchema<(typeof SentencesModel)[k]>
}
