import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const CardsModel = {
  cardsResponse200: t.Array(CardResumeSchema),
  findPetsByTagsParams: t.Object({ cardId: t.String() }),
} as const

export type CardsModel = { [k in keyof typeof CardsModel]: UnwrapSchema<(typeof CardsModel)[k]> }
