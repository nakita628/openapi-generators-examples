import { t, type UnwrapSchema } from 'elysia'
import { LicenseWithCountsSchema } from '../../components/schemas'

export const LicensesModel = {
  listLicensesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listLicensesResponse200: t.Object({ licenses: t.Optional(t.Array(LicenseWithCountsSchema)) }),
  listLicensesResponse401: t.Unknown(),
  listLicensesResponse403: t.Unknown(),
  listLicensesResponse404: t.Unknown(),
} as const

export type LicensesModel = {
  [k in keyof typeof LicensesModel]: UnwrapSchema<(typeof LicensesModel)[k]>
}
