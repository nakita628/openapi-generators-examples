import { t, type UnwrapSchema } from 'elysia'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../../components/schemas'

export const ApiModel = {
  postApi10CalculateBody: t.Union([
    t.Array(ItinerarySchema, {
      description:
        'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
    }),
    t.Null(),
  ]),
  postApi10CalculateResponse200: t.Array(CalculateResultSchema),
  getApi10ProgramsResponse200: t.Array(ProgramSchema),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
