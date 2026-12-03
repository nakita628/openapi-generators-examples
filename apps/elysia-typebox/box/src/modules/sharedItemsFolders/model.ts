import { t, type UnwrapSchema } from 'elysia'

export const SharedItemsFoldersModel = {
  getSharedItemsFoldersQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getSharedItemsFoldersHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
    boxapi: t.String(),
  }),
} as const

export type SharedItemsFoldersModel = {
  [k in keyof typeof SharedItemsFoldersModel]: UnwrapSchema<(typeof SharedItemsFoldersModel)[k]>
}
