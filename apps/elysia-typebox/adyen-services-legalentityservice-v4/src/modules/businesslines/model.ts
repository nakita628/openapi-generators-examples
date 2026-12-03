import { t, type UnwrapSchema } from 'elysia'

export const BusinesslinesModel = {
  getBusinessLinesIdParams: t.Object({ id: t.String() }),
  deleteBusinessLinesIdParams: t.Object({ id: t.String() }),
  patchBusinessLinesIdParams: t.Object({ id: t.String() }),
} as const

export type BusinesslinesModel = {
  [k in keyof typeof BusinesslinesModel]: UnwrapSchema<(typeof BusinesslinesModel)[k]>
}
