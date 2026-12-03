import { t, type UnwrapSchema } from 'elysia'

export const RecognizedLicensePlatesModel = {
  get_recognized_license_plates_recognized_license_plates_getQuery: t.Object({
    split_joined: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Split Joined' }),
    ),
  }),
  get_recognized_license_plates_recognized_license_plates_getResponse200: t.Unknown(),
} as const

export type RecognizedLicensePlatesModel = {
  [k in keyof typeof RecognizedLicensePlatesModel]: UnwrapSchema<
    (typeof RecognizedLicensePlatesModel)[k]
  >
}
