import { t, type UnwrapSchema } from 'elysia'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../../components/schemas'

export const ModeModel = {
  Mode_GetActiveServiceTypesResponse200: t.Array(TflApiPresentationEntitiesActiveServiceTypeSchema),
  Mode_ArrivalsParams: t.Object({ mode: t.String() }),
  Mode_ArrivalsQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Mode_ArrivalsResponse200: t.Array(TflApiPresentationEntitiesPredictionSchema),
} as const

export type ModeModel = { [k in keyof typeof ModeModel]: UnwrapSchema<(typeof ModeModel)[k]> }
