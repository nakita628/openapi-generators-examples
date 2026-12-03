import { t, type UnwrapSchema } from 'elysia'
import { CreditCastSchema, CreditCrewSchema } from '../../components/schemas'

export const PersonModel = {
  getPersonByPersonIdParams: t.Object({ personId: t.Number({ example: 287 }) }),
  getPersonByPersonIdQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getPersonByPersonIdCombined_creditsParams: t.Object({ personId: t.Number({ example: 287 }) }),
  getPersonByPersonIdCombined_creditsQuery: t.Object({
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getPersonByPersonIdCombined_creditsResponse200: t.Object({
    cast: t.Optional(t.Array(CreditCastSchema)),
    crew: t.Optional(t.Array(CreditCrewSchema)),
    id: t.Optional(t.Number()),
  }),
} as const

export type PersonModel = { [k in keyof typeof PersonModel]: UnwrapSchema<(typeof PersonModel)[k]> }
