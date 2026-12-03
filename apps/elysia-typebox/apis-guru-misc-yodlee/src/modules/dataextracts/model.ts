import { t, type UnwrapSchema } from 'elysia'

export const DataextractsModel = {
  getDataExtractsEventsQuery: t.Object({
    eventName: t.String(),
    fromDate: t.String(),
    toDate: t.String(),
  }),
  getDataExtractsUserDataQuery: t.Object({
    fromDate: t.String(),
    loginName: t.String(),
    toDate: t.String(),
  }),
} as const

export type DataextractsModel = {
  [k in keyof typeof DataextractsModel]: UnwrapSchema<(typeof DataextractsModel)[k]>
}
