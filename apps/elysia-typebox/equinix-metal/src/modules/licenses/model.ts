import { t, type UnwrapSchema } from 'elysia'

export const LicensesModel = {
  findLicenseByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findLicenseByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateLicenseParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateLicenseQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteLicenseParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type LicensesModel = {
  [k in keyof typeof LicensesModel]: UnwrapSchema<(typeof LicensesModel)[k]>
}
