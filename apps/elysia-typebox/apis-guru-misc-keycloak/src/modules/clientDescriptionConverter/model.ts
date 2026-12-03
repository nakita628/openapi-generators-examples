import { t, type UnwrapSchema } from 'elysia'

export const ClientDescriptionConverterModel = {
  postByRealmClientDescriptionConverterParams: t.Object({ realm: t.String() }),
} as const

export type ClientDescriptionConverterModel = {
  [k in keyof typeof ClientDescriptionConverterModel]: UnwrapSchema<
    (typeof ClientDescriptionConverterModel)[k]
  >
}
