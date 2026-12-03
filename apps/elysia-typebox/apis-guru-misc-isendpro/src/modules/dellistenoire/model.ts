import { t, type UnwrapSchema } from 'elysia'

export const DellistenoireModel = {
  delListeNoireQuery: t.Object({
    keyid: t.String(),
    delListeNoire: t.Literal('1'),
    num: t.String(),
  }),
} as const

export type DellistenoireModel = {
  [k in keyof typeof DellistenoireModel]: UnwrapSchema<(typeof DellistenoireModel)[k]>
}
