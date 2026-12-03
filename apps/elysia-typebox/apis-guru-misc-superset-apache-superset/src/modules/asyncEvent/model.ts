import { t, type UnwrapSchema } from 'elysia'

export const AsyncEventModel = {
  getAsync_eventQuery: t.Object({ last_id: t.Optional(t.String()) }),
  getAsync_eventResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          channel_id: t.Optional(t.String()),
          errors: t.Optional(t.Array(t.Object({}))),
          id: t.Optional(t.String()),
          job_id: t.Optional(t.String()),
          result_url: t.Optional(t.String()),
          status: t.Optional(t.String()),
          user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
  }),
  getAsync_eventResponse401: t.Object({ message: t.Optional(t.String()) }),
  getAsync_eventResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type AsyncEventModel = {
  [k in keyof typeof AsyncEventModel]: UnwrapSchema<(typeof AsyncEventModel)[k]>
}
