import { t, type UnwrapSchema } from 'elysia'
import { ApplicationSchema } from '../../components/schemas'

export const VendorModel = {
  getVendorAppsByAddonIdLogscollectorParams: t.Object({ addonId: t.String() }),
  getVendorAppsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getVendorAppsResponse200: t.Array(ApplicationSchema),
  getVendorAppsAddonIdParams: t.Object({ addonId: t.String() }),
  putVendorAppsAddonIdParams: t.Object({ addonId: t.String() }),
  postVendorBillingOwnerIdParams: t.Object({ addonId: t.String() }),
  putVendorAppsByAddonIdMigration_callbackParams: t.Object({ addonId: t.String() }),
  putVendorAppsByAddonIdMigration_callbackQuery: t.Object({
    plan_id: t.Optional(t.String()),
    region: t.Optional(t.String()),
  }),
} as const

export type VendorModel = { [k in keyof typeof VendorModel]: UnwrapSchema<(typeof VendorModel)[k]> }
