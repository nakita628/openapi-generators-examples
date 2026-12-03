import { t, type UnwrapSchema } from 'elysia'

export const FileoperationsRedirectModel = {
  fileOperationsRedirectBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the file operation.' }),
  }),
  fileOperationsRedirectResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type FileoperationsRedirectModel = {
  [k in keyof typeof FileoperationsRedirectModel]: UnwrapSchema<
    (typeof FileoperationsRedirectModel)[k]
  >
}
