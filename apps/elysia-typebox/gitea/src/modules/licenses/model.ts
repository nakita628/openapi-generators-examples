import { t, type UnwrapSchema } from 'elysia'
import { LicensesTemplateListEntrySchema } from '../../components/schemas'

export const LicensesModel = {
  listLicenseTemplatesResponse200: t.Array(LicensesTemplateListEntrySchema),
  getLicenseTemplateInfoParams: t.Object({ name: t.String() }),
} as const

export type LicensesModel = {
  [k in keyof typeof LicensesModel]: UnwrapSchema<(typeof LicensesModel)[k]>
}
