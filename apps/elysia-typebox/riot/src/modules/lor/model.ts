import { t, type UnwrapSchema } from 'elysia'
import { LorDeckV1DeckDtoSchema, LorInventoryV1CardDtoSchema } from '../../components/schemas'

export const LorModel = {
  lorDeckV1GetDecksResponse200: t.Array(LorDeckV1DeckDtoSchema),
  lorDeckV1CreateDeckResponse200: t.String(),
  lorInventoryV1GetCardsResponse200: t.Array(LorInventoryV1CardDtoSchema),
  lorMatchV1GetMatchIdsByPUUIDParams: t.Object({ puuid: t.String() }),
  lorMatchV1GetMatchIdsByPUUIDResponse200: t.Array(t.String()),
  lorMatchV1GetMatchParams: t.Object({ matchId: t.String() }),
} as const

export type LorModel = { [k in keyof typeof LorModel]: UnwrapSchema<(typeof LorModel)[k]> }
