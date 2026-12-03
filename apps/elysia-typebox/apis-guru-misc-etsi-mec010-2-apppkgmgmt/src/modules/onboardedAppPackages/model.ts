import { t, type UnwrapSchema } from 'elysia'

export const OnboardedAppPackagesModel = {
  appDGETParams: t.Object({ appDId: t.String() }),
  appDGETQuery: t.Object({
    filter: t.Optional(t.String()),
    all_fields: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    exclude_fields: t.Optional(t.String()),
    exclude_default: t.Optional(t.String()),
  }),
  appDIdGETParams: t.Object({ appDId: t.String() }),
  appDIdPUTParams: t.Object({ appDId: t.String() }),
} as const

export type OnboardedAppPackagesModel = {
  [k in keyof typeof OnboardedAppPackagesModel]: UnwrapSchema<(typeof OnboardedAppPackagesModel)[k]>
}
