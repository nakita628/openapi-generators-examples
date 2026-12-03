import { t, type UnwrapSchema } from 'elysia'

export const RecognizetextModel = {
  RecognizeTextQuery: t.Object({
    mode: t.UnionEnum(['Handwritten', 'Printed'], { default: undefined }),
  }),
} as const

export type RecognizetextModel = {
  [k in keyof typeof RecognizetextModel]: UnwrapSchema<(typeof RecognizetextModel)[k]>
}
