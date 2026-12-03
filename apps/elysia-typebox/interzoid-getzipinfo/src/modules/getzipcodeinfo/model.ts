import { t, type UnwrapSchema } from 'elysia'

export const GetzipcodeinfoModel = {
  getzipcodeinfoQuery: t.Object({ license: t.String(), zip: t.String() }),
  getzipcodeinfoResponse200: t.Object({
    AreaSquareMiles: t.Optional(t.String()),
    City: t.Optional(t.String()),
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    ElderlyHouseholdPercent: t.Optional(t.String()),
    FarmerHouseholdPercent: t.Optional(t.String()),
    IncomePercent100k: t.Optional(t.String()),
    IncomePercent200k: t.Optional(t.String()),
    IncomePercent50k: t.Optional(t.String()),
    Latitude: t.Optional(t.String()),
    Longitude: t.Optional(t.String()),
    MarriedHouseholdPercent: t.Optional(t.String()),
    Population: t.Optional(t.String()),
    State: t.Optional(t.String()),
    ZipCode: t.Optional(t.String()),
  }),
} as const

export type GetzipcodeinfoModel = {
  [k in keyof typeof GetzipcodeinfoModel]: UnwrapSchema<(typeof GetzipcodeinfoModel)[k]>
}
