import { t, type UnwrapSchema } from 'elysia'
import { SalesLineSchema, OffsetSchema } from '../../components/schemas'

export const AnythingModel = {
  getAnythingResponse200: t.Object({
    dateTime: t.Optional(t.Date()),
    offsetAfter: t.Optional(OffsetSchema),
    offsetBefore: t.Optional(OffsetSchema),
  }),
  putAnythingHeaders: t.Object({ content: t.Optional(t.ArrayQuery(SalesLineSchema)) }),
  putAnythingResponse200: t.Array(SalesLineSchema),
  postAnythingBody: t.Object({ circular: t.Optional(OffsetSchema) }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
