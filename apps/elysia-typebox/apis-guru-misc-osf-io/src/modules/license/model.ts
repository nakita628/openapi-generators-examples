import { t, type UnwrapSchema } from 'elysia'

export const LicenseModel = { licenses_readParams: t.Object({ license_id: t.String() }) } as const

export type LicenseModel = {
  [k in keyof typeof LicenseModel]: UnwrapSchema<(typeof LicenseModel)[k]>
}
