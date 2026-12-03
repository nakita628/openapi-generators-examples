import { t, type UnwrapSchema } from 'elysia'
import { TeamTalentSchema } from '../../components/schemas'

export const TalentModel = {
  getTalentQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2015, maximum: 9007199254740991 })),
  }),
  getTalentResponse200: t.Array(TeamTalentSchema),
} as const

export type TalentModel = { [k in keyof typeof TalentModel]: UnwrapSchema<(typeof TalentModel)[k]> }
