import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, PolicySchema, UserSchema } from '../../components/schemas'

export const DocumentsUsersModel = {
  documentsUsersBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    query: t.Optional(t.String({ description: 'If set, will filter the results by user name.' })),
    userId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'If set, will filter the results to a specific user.',
      }),
    ),
  }),
  documentsUsersResponse200: t.Object({
    data: t.Optional(t.Array(UserSchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsUsersResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsUsersModel = {
  [k in keyof typeof DocumentsUsersModel]: UnwrapSchema<(typeof DocumentsUsersModel)[k]>
}
