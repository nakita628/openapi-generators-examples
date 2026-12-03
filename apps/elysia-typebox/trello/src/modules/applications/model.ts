import { t, type UnwrapSchema } from 'elysia'

export const ApplicationsModel = {
  applicationsKeyComplianceParams: t.Object({ key: t.String() }),
} as const

export type ApplicationsModel = {
  [k in keyof typeof ApplicationsModel]: UnwrapSchema<(typeof ApplicationsModel)[k]>
}
