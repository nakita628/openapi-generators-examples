import { t, type UnwrapSchema } from 'elysia'
import { ConcurrencyGroupSchema } from '../../components/schemas'

export const ConcurrencyGroupsModel = {
  listConcurrencyGroupsResponse200: t.Array(ConcurrencyGroupSchema),
  deleteConcurrencyGroupParams: t.Object({ concurrency_id: t.String() }),
  deleteConcurrencyGroupResponse200: t.Object({}),
  getConcurrencyKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getConcurrencyKeyResponse200: t.String(),
  getConcurrencyKeyStatusParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getConcurrencyKeyStatusResponse200: t.Union([
    t.Object({
      key: t.String(),
      deferred_from: t.Optional(
        t.Union([
          t.Date({
            description:
              'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
          }),
          t.Null(),
        ]),
      ),
      released_at: t.Optional(
        t.Union([
          t.Date({
            description:
              'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
          }),
          t.Null(),
        ]),
      ),
    }),
    t.Null(),
  ]),
} as const

export type ConcurrencyGroupsModel = {
  [k in keyof typeof ConcurrencyGroupsModel]: UnwrapSchema<(typeof ConcurrencyGroupsModel)[k]>
}
