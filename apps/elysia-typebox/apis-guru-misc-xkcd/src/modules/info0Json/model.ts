import { t, type UnwrapSchema } from 'elysia'

export const Info0JsonModel = {
  getByComicIdInfo0JsonParams: t.Object({ comicId: t.Number() }),
} as const

export type Info0JsonModel = {
  [k in keyof typeof Info0JsonModel]: UnwrapSchema<(typeof Info0JsonModel)[k]>
}
