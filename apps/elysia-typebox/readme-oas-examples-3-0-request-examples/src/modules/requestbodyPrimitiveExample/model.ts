import { t, type UnwrapSchema } from 'elysia'

export const RequestbodyPrimitiveExampleModel = {
  postRequestBodyPrimitiveExampleBody: t.String(),
  postRequestBodyPrimitiveExampleResponse200: t.String(),
} as const

export type RequestbodyPrimitiveExampleModel = {
  [k in keyof typeof RequestbodyPrimitiveExampleModel]: UnwrapSchema<
    (typeof RequestbodyPrimitiveExampleModel)[k]
  >
}
