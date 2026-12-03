import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  demoFormDataBody: t.Object({
    client_id: t.String(),
    client_secret: t.String(),
    scope: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
