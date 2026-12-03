import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  putAnythingMultipartFormdataBody: t.Form({ filename: t.Optional(t.Files()) }),
  postAnythingMultipartFormdataBody: t.Form({
    orderId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    documentFile: t.Optional(t.File()),
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
