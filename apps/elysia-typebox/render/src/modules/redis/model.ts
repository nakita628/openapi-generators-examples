import { t, type UnwrapSchema } from 'elysia'
import { RedisWithCursorSchema } from '../../components/schemas'

export const RedisModel = {
  listRedisQuery: t.Object({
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
  listRedisResponse200: t.Array(RedisWithCursorSchema),
  retrieveRedisParams: t.Object({ redisId: t.String() }),
  deleteRedisParams: t.Object({ redisId: t.String() }),
  updateRedisParams: t.Object({ redisId: t.String() }),
  retrieveRedisConnectionInfoParams: t.Object({ redisId: t.String() }),
  suspendRedisParams: t.Object({ redisId: t.String() }),
  resumeRedisParams: t.Object({ redisId: t.String() }),
} as const

export type RedisModel = { [k in keyof typeof RedisModel]: UnwrapSchema<(typeof RedisModel)[k]> }
