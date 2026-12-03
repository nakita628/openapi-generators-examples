import { t, type UnwrapSchema } from 'elysia'
import { PetSchema } from '../../components/schemas'

export const AnythingModel = {
  postAnythingQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
    filterLegacy: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
    status: t.Array(
      t.UnionEnum(['available', 'pending', 'sold'], { default: 'available', deprecated: true }),
    ),
  }),
  postAnythingResponse200: t.Array(PetSchema),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
