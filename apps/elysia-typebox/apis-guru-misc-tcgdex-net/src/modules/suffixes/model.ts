import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const SuffixesModel = {
  getSuffixesResponse200: t.Array(t.String()),
  getSuffixesBySuffixParams: t.Object({ suffix: t.String() }),
  getSuffixesBySuffixResponse200: t.Array(CardResumeSchema),
} as const

export type SuffixesModel = {
  [k in keyof typeof SuffixesModel]: UnwrapSchema<(typeof SuffixesModel)[k]>
}
