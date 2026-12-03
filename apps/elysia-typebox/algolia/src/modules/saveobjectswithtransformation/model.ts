import { t, type UnwrapSchema } from 'elysia'
import { WatchResponseSchema } from '../../components/schemas'

export const SaveobjectswithtransformationModel = {
  saveObjectsWithTransformationQuery: t.Object({
    indexName: t.String(),
    objects: t.Array(t.Object({})),
    waitForTasks: t.Optional(t.Boolean({ default: false })),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1000 })),
    requestOptions: t.Optional(t.ObjectString({})),
  }),
  saveObjectsWithTransformationResponse200: t.Array(WatchResponseSchema),
} as const

export type SaveobjectswithtransformationModel = {
  [k in keyof typeof SaveobjectswithtransformationModel]: UnwrapSchema<
    (typeof SaveobjectswithtransformationModel)[k]
  >
}
