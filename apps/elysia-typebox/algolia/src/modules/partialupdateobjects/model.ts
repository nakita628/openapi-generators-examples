import { t, type UnwrapSchema } from 'elysia'
import { BatchResponseSchema } from '../../components/schemas'

export const PartialupdateobjectsModel = {
  partialUpdateObjectsQuery: t.Object({
    indexName: t.String(),
    objects: t.Array(t.Object({})),
    createIfNotExists: t.Optional(t.Boolean({ default: false })),
    waitForTasks: t.Optional(t.Boolean({ default: false })),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1000 })),
    requestOptions: t.Optional(t.ObjectString({})),
  }),
  partialUpdateObjectsResponse200: t.Array(BatchResponseSchema),
} as const

export type PartialupdateobjectsModel = {
  [k in keyof typeof PartialupdateobjectsModel]: UnwrapSchema<(typeof PartialupdateobjectsModel)[k]>
}
