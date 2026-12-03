import { t, type UnwrapSchema } from 'elysia'
import { APIRequestSchema } from '../../components/schemas'

export const ActivityModel = {
  GetApiActivityQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, example: 50, default: 0 })),
  }),
  GetApiActivityResponse200: t.Array(APIRequestSchema),
} as const

export type ActivityModel = {
  [k in keyof typeof ActivityModel]: UnwrapSchema<(typeof ActivityModel)[k]>
}
