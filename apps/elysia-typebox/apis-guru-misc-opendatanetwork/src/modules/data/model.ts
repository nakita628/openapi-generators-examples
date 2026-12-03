import { t, type UnwrapSchema } from 'elysia'

export const DataModel = {
  FindAllAvailableDataForSomeEntitiesQuery: t.Object({
    entity_id: t.String(),
    app_token: t.Optional(t.String()),
  }),
  FindAllAvailableDataForSomeEntitiesHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
  GetConstraintPermutationsForEntitiesParams: t.Object({ variable: t.String() }),
  GetConstraintPermutationsForEntitiesQuery: t.Object({
    entity_id: t.String(),
    constraint: t.String(),
    app_token: t.Optional(t.String()),
  }),
  GetConstraintPermutationsForEntitiesHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
  CreateAMapQuery: t.Object({
    variable: t.String(),
    entity_id: t.String(),
    constraint: t.Optional(t.String()),
    app_token: t.Optional(t.String()),
  }),
  CreateAMapHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
  GetValuesForVariablesQuery: t.Object({
    variable: t.String(),
    entity_id: t.Optional(t.String()),
    forecast: t.Optional(t.Number()),
    describe: t.Optional(t.Boolean()),
    format: t.Optional(t.Literal('google')),
    app_token: t.Optional(t.String()),
  }),
  GetValuesForVariablesHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
} as const

export type DataModel = { [k in keyof typeof DataModel]: UnwrapSchema<(typeof DataModel)[k]> }
