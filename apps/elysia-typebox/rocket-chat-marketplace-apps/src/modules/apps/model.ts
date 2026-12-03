import { t, type UnwrapSchema } from 'elysia'

export const AppsModel = {
  getAppsCountHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getAppsCountResponse200: t.Object({
    totalMarketplaceEnabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalPrivateEnabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    maxMarketplaceApps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    maxPrivateApps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getAppsCountResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAppsBuildExternalAppRequestHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getAppsBuildExternalAppRequestResponse200: t.Object({
    url: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getAppsBuildExternalAppRequestResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type AppsModel = { [k in keyof typeof AppsModel]: UnwrapSchema<(typeof AppsModel)[k]> }
