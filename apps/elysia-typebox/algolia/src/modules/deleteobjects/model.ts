import { t, type UnwrapSchema } from 'elysia'
import { BatchResponseSchema } from '../../components/schemas'

export const DeleteobjectsModel = {
  deleteObjectsQuery: t.Object({
    indexName: t.String(),
    objectIDs: t.Array(t.String()),
    waitForTasks: t.Optional(t.Boolean()),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    requestOptions: t.Optional(t.ObjectString({})),
  }),
  deleteObjectsResponse200: t.Array(BatchResponseSchema),
} as const

export type DeleteobjectsModel = {
  [k in keyof typeof DeleteobjectsModel]: UnwrapSchema<(typeof DeleteobjectsModel)[k]>
}
