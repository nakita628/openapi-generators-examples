import { t, type UnwrapSchema } from 'elysia'
import { WatchResponseSchema } from '../../components/schemas'

export const PartialupdateobjectswithtransformationModel = {
  partialUpdateObjectsWithTransformationQuery: t.Object({
    indexName: t.String(),
    objects: t.Array(t.Object({})),
    createIfNotExists: t.Optional(t.Boolean({ default: false })),
    waitForTasks: t.Optional(t.Boolean({ default: false })),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1000 })),
    requestOptions: t.Optional(t.ObjectString({})),
  }),
  partialUpdateObjectsWithTransformationResponse200: t.Array(WatchResponseSchema),
} as const

export type PartialupdateobjectswithtransformationModel = {
  [k in keyof typeof PartialupdateobjectswithtransformationModel]: UnwrapSchema<
    (typeof PartialupdateobjectswithtransformationModel)[k]
  >
}
