import { t, type UnwrapSchema } from 'elysia'
import { KeyValueWithCursorSchema } from '../../components/schemas'

export const KeyValueModel = {
  listKeyValueQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    region: t.Optional(
      t.Array(
        t.UnionEnum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'], {
          description: 'Defaults to "oregon"',
          default: 'oregon',
        }),
      ),
    ),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    ownerId: t.Optional(t.Array(t.String())),
    environmentId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listKeyValueResponse200: t.Array(KeyValueWithCursorSchema),
  retrieveKeyValueParams: t.Object({ redisId: t.String() }),
  deleteKeyValueParams: t.Object({ redisId: t.String() }),
  updateKeyValueParams: t.Object({ redisId: t.String() }),
  retrieveKeyValueConnectionInfoParams: t.Object({ redisId: t.String() }),
  suspendKeyValueParams: t.Object({ redisId: t.String() }),
  resumeKeyValueParams: t.Object({ redisId: t.String() }),
} as const

export type KeyValueModel = {
  [k in keyof typeof KeyValueModel]: UnwrapSchema<(typeof KeyValueModel)[k]>
}
