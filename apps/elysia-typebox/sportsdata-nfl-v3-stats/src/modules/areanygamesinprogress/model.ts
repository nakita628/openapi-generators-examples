import { t, type UnwrapSchema } from 'elysia'

export const AreanygamesinprogressModel = {
  AreGamesInProgressParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  AreGamesInProgressResponse200: t.Boolean(),
} as const

export type AreanygamesinprogressModel = {
  [k in keyof typeof AreanygamesinprogressModel]: UnwrapSchema<
    (typeof AreanygamesinprogressModel)[k]
  >
}
