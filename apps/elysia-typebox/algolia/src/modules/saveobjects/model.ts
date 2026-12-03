import { t, type UnwrapSchema } from 'elysia'
import { BatchResponseSchema } from '../../components/schemas'

export const SaveobjectsModel = {
  saveObjectsQuery: t.Object({
    indexName: t.String(),
    objects: t.Array(t.Object({})),
    waitForTasks: t.Optional(t.Boolean({ default: false })),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1000 })),
    requestOptions: t.Optional(t.ObjectString({})),
  }),
  saveObjectsResponse200: t.Array(BatchResponseSchema),
} as const

export type SaveobjectsModel = {
  [k in keyof typeof SaveobjectsModel]: UnwrapSchema<(typeof SaveobjectsModel)[k]>
}
