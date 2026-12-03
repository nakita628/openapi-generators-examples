import { t, type UnwrapSchema } from 'elysia'

export const CrxModel = {
  postSetPasswordQuery: t.Object({ old: t.String(), plain: t.String(), verify: t.String() }),
  getInstallStatusResponsedefault: t.String(),
  postPackageServiceQuery: t.Object({ cmd: t.String() }),
  postPackageServiceJsonParams: t.Object({ path: t.String() }),
  postPackageServiceJsonQuery: t.Object({
    cmd: t.String(),
    groupName: t.Optional(t.String()),
    packageName: t.Optional(t.String()),
    packageVersion: t.Optional(t.String()),
    _charset_: t.Optional(t.String()),
    force: t.Optional(t.Boolean()),
    recursive: t.Optional(t.Boolean()),
  }),
  postPackageServiceJsonBody: t.Form({ package: t.Optional(t.File()) }),
  postPackageServiceJsonResponsedefault: t.String(),
  postPackageUpdateQuery: t.Object({
    groupName: t.String(),
    packageName: t.String(),
    version: t.String(),
    path: t.String(),
    filter: t.Optional(t.String()),
    _charset_: t.Optional(t.String()),
  }),
  postPackageUpdateResponsedefault: t.String(),
} as const

export type CrxModel = { [k in keyof typeof CrxModel]: UnwrapSchema<(typeof CrxModel)[k]> }
