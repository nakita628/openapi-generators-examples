import { t, type UnwrapSchema } from 'elysia'

export const EnginesModel = {
  retrieveEngineParams: t.Object({ engine_id: t.String({ example: 'davinci' }) }),
  createSearchParams: t.Object({ engine_id: t.String({ example: 'davinci' }) }),
} as const

export type EnginesModel = {
  [k in keyof typeof EnginesModel]: UnwrapSchema<(typeof EnginesModel)[k]>
}
