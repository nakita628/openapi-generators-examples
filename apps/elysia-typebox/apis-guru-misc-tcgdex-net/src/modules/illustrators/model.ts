import { t, type UnwrapSchema } from 'elysia'

export const IllustratorsModel = {
  getIllustratorsResponse200: t.Array(t.String()),
  getIllustratorsByIllustratorParams: t.Object({ illustrator: t.String() }),
} as const

export type IllustratorsModel = {
  [k in keyof typeof IllustratorsModel]: UnwrapSchema<(typeof IllustratorsModel)[k]>
}
