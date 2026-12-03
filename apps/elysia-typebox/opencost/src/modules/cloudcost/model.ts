import { t, type UnwrapSchema } from 'elysia'

export const CloudcostModel = { getCloudCostQuery: t.Object({ window: t.String() }) } as const

export type CloudcostModel = {
  [k in keyof typeof CloudcostModel]: UnwrapSchema<(typeof CloudcostModel)[k]>
}
