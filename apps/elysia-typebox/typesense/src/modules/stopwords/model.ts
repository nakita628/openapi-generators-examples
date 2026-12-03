import { t, type UnwrapSchema } from 'elysia'

export const StopwordsModel = {
  retrieveStopwordsSetParams: t.Object({ setId: t.String() }),
  upsertStopwordsSetParams: t.Object({ setId: t.String() }),
  deleteStopwordsSetParams: t.Object({ setId: t.String() }),
  deleteStopwordsSetResponse200: t.Object({ id: t.String() }, { example: '{"id": "countries"}\n' }),
} as const

export type StopwordsModel = {
  [k in keyof typeof StopwordsModel]: UnwrapSchema<(typeof StopwordsModel)[k]>
}
