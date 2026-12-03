import { t, type UnwrapSchema } from 'elysia'

export const FileVersionLegalHoldsModel = {
  get_file_version_legal_holdsQuery: t.Object({
    policy_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_file_version_legal_holds_idParams: t.Object({ file_version_legal_hold_id: t.String() }),
} as const

export type FileVersionLegalHoldsModel = {
  [k in keyof typeof FileVersionLegalHoldsModel]: UnwrapSchema<
    (typeof FileVersionLegalHoldsModel)[k]
  >
}
