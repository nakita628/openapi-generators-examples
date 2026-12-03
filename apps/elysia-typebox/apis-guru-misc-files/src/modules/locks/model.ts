import { t, type UnwrapSchema } from 'elysia'
import { LockEntitySchema } from '../../components/schemas'

export const LocksModel = {
  LockListForPathParams: t.Object({ path: t.String() }),
  LockListForPathQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    include_children: t.Optional(t.Boolean()),
  }),
  LockListForPathResponse200: t.Array(LockEntitySchema),
  PostLocksPathParams: t.Object({ path: t.String() }),
  PostLocksPathBody: t.Form({
    allow_access_by_any_user: t.Optional(
      t.BooleanString({ description: 'Allow lock to be updated by any user?' }),
    ),
    exclusive: t.Optional(t.BooleanString({ description: 'Is lock exclusive?' })),
    recursive: t.Optional(t.String({ description: 'Does lock apply to subfolders?' })),
    timeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Lock timeout length',
      }),
    ),
  }),
  DeleteLocksPathParams: t.Object({ path: t.String() }),
  DeleteLocksPathQuery: t.Object({ token: t.String() }),
} as const

export type LocksModel = { [k in keyof typeof LocksModel]: UnwrapSchema<(typeof LocksModel)[k]> }
