import { t, type UnwrapSchema } from 'elysia'

export const RequestbodyFormDataExampleModel = {
  demoFormDataBody: t.Object({
    client_id: t.String(),
    client_secret: t.String(),
    scope: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type RequestbodyFormDataExampleModel = {
  [k in keyof typeof RequestbodyFormDataExampleModel]: UnwrapSchema<
    (typeof RequestbodyFormDataExampleModel)[k]
  >
}
