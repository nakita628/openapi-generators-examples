import { t, type UnwrapSchema } from 'elysia'

export const SetlistenoireModel = {
  setListeNoireQuery: t.Object({
    keyid: t.String(),
    setlisteNoire: t.Literal('1'),
    num: t.String(),
  }),
} as const

export type SetlistenoireModel = {
  [k in keyof typeof SetlistenoireModel]: UnwrapSchema<(typeof SetlistenoireModel)[k]>
}
