import { t, type UnwrapSchema } from 'elysia'
import { LicenseSchema } from '../../components/schemas'

export const LicensesModel = {
  getLicensesHeaders: t.Object({ apikey: t.String() }),
  getLicensesResponse200: t.Array(LicenseSchema),
} as const

export type LicensesModel = {
  [k in keyof typeof LicensesModel]: UnwrapSchema<(typeof LicensesModel)[k]>
}
