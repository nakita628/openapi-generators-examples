import { t, type UnwrapSchema } from 'elysia'

export const ApplicationModel = {
  getApplicationByAppIdEnvironmentParams: t.Object({ appId: t.String() }),
  getApplicationByAppIdEnvironmentQuery: t.Object({ token: t.Optional(t.String()) }),
  putApplicationByAppIdEnvironmentParams: t.Object({ appId: t.String() }),
  putApplicationByAppIdEnvironmentQuery: t.Object({ token: t.Optional(t.String()) }),
} as const

export type ApplicationModel = {
  [k in keyof typeof ApplicationModel]: UnwrapSchema<(typeof ApplicationModel)[k]>
}
