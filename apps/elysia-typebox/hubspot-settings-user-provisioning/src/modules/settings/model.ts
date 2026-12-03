import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  getSettingsUsers202609Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getSettingsUsers202609UserIdParams: t.Object({ userId: t.String({ example: null }) }),
  getSettingsUsers202609UserIdQuery: t.Object({
    idProperty: t.Optional(
      t.UnionEnum(['EMAIL', 'USER_ID'], { example: null, default: undefined }),
    ),
  }),
  putSettingsUsers202609UserIdParams: t.Object({ userId: t.String({ example: null }) }),
  putSettingsUsers202609UserIdQuery: t.Object({
    idProperty: t.Optional(
      t.UnionEnum(['EMAIL', 'USER_ID'], { example: null, default: undefined }),
    ),
  }),
  deleteSettingsUsers202609UserIdParams: t.Object({ userId: t.String({ example: null }) }),
  deleteSettingsUsers202609UserIdQuery: t.Object({
    idProperty: t.Optional(
      t.UnionEnum(['EMAIL', 'USER_ID'], { example: null, default: undefined }),
    ),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
