import { t, type UnwrapSchema } from 'elysia'
import { AppPkgInfoSchema } from '../../components/schemas'

export const AppPackagesModel = {
  app_packagesGETQuery: t.Object({
    filter: t.Optional(t.String()),
    all_fields: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    exclude_fields: t.Optional(t.String()),
    exclude_default: t.Optional(t.String()),
  }),
  app_packagesGETResponse200: t.Array(AppPkgInfoSchema),
  app_packagesPOSTResponse201: t.Array(AppPkgInfoSchema),
  app_packageGETParams: t.Object({ appPkgId: t.String() }),
  app_packageDELETEParams: t.Object({ appPkgId: t.String() }),
  app_packagePATCHParams: t.Object({ appPkgId: t.String() }),
  appPkgIdGETParams: t.Object({ appPkgId: t.String() }),
  appPkgIdGETQuery: t.Object({
    filter: t.Optional(t.String()),
    all_fields: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    exclude_fields: t.Optional(t.String()),
    exclude_default: t.Optional(t.String()),
  }),
  appPkgGETParams: t.Object({ appPkgId: t.String() }),
  appPkgPUTParams: t.Object({ appPkgId: t.String() }),
} as const

export type AppPackagesModel = {
  [k in keyof typeof AppPackagesModel]: UnwrapSchema<(typeof AppPackagesModel)[k]>
}
