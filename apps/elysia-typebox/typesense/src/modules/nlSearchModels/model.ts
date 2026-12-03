import { t, type UnwrapSchema } from 'elysia'
import { NLSearchModelSchemaSchema } from '../../components/schemas'

export const NlSearchModelsModel = {
  retrieveAllNLSearchModelsResponse200: t.Array(NLSearchModelSchemaSchema),
  retrieveNLSearchModelParams: t.Object({ modelId: t.String() }),
  updateNLSearchModelParams: t.Object({ modelId: t.String() }),
  deleteNLSearchModelParams: t.Object({ modelId: t.String() }),
} as const

export type NlSearchModelsModel = {
  [k in keyof typeof NlSearchModelsModel]: UnwrapSchema<(typeof NlSearchModelsModel)[k]>
}
