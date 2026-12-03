import { t, type UnwrapSchema } from 'elysia'

export const DataModel = {
  FetchAvailableInsightsHeaders: t.Object({
    'x-rapidapi-key': t.String(),
    'x-rapidapi-host': t.String(),
  }),
  FetchInsightQueryParametersParams: t.Object({ 'insight_id:': t.String() }),
  FetchInsightQueryParametersHeaders: t.Object({
    'x-rapidapi-key': t.String(),
    'x-rapidapi-host': t.String(),
  }),
  QueryInsightatLocationParams: t.Object({ 'insight_id:': t.String() }),
  QueryInsightatLocationQuery: t.Object({ version: t.String(), 'location[]': t.String() }),
  QueryInsightatLocationHeaders: t.Object({
    'x-rapidapi-key': t.String(),
    'x-rapidapi-host': t.String(),
  }),
} as const

export type DataModel = { [k in keyof typeof DataModel]: UnwrapSchema<(typeof DataModel)[k]> }
