import { t, type UnwrapSchema } from 'elysia'

export const AppsModel = {
  listHubAppsResponse200: t.Object({
    apps: t.Optional(
      t.Array(
        t.Object({
          id: t.Number(),
          app_id: t.Number(),
          summary: t.String(),
          apps: t.Array(t.String()),
          approved: t.Boolean(),
          votes: t.Number(),
        }),
      ),
    ),
  }),
  getHubAppByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getHubAppByIdResponse200: t.Object({
    app: t.Object({ summary: t.String(), value: t.Unknown() }),
  }),
  getHubRawAppByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getHubRawAppByIdResponse200: t.Object({
    app: t.Object({ summary: t.String(), value: t.Unknown() }),
  }),
} as const

export type AppsModel = { [k in keyof typeof AppsModel]: UnwrapSchema<(typeof AppsModel)[k]> }
