import { t, type UnwrapSchema } from 'elysia'

export const RegistersModel = {
  getRegistersBySource_register_languageParams: t.Object({
    source_register_language: t.UnionEnum(
      ['en', 'es', 'hi', 'id', 'lv', 'ms', 'sw', 'ur', 'de', 'pt', 'ta', 'gu'],
      { default: undefined },
    ),
  }),
  getRegistersBySource_register_languageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getRegistersBySource_register_languageByTarget_register_languageParams: t.Object({
    source_register_language: t.UnionEnum(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt'], {
      default: undefined,
    }),
    target_register_language: t.UnionEnum(
      ['es', 'en', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt'],
      { default: undefined },
    ),
  }),
  getRegistersBySource_register_languageByTarget_register_languageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type RegistersModel = {
  [k in keyof typeof RegistersModel]: UnwrapSchema<(typeof RegistersModel)[k]>
}
