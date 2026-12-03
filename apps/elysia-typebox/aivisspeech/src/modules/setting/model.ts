import { t, type UnwrapSchema } from 'elysia'

export const SettingModel = {
  setting_postBody: t.Object(
    {
      cors_policy_mode: t.UnionEnum(['all', 'localapps'], {
        title: 'CorsPolicyMode',
        description: 'CORS の許可モード。',
        default: undefined,
      }),
      allow_origin: t.Optional(t.String({ title: 'Allow Origin' })),
    },
    { title: 'Body_setting_post_setting_post' },
  ),
} as const

export type SettingModel = {
  [k in keyof typeof SettingModel]: UnwrapSchema<(typeof SettingModel)[k]>
}
