import { t, type UnwrapSchema } from 'elysia'

export const ReferenceDataModel = {
  getRecommendedLocationQuery: t.Object({
    cityCodes: t.String(),
    travelerCountryCode: t.Optional(t.String({ minLength: 2, maxLength: 2, default: 'FR' })),
    destinationCountryCodes: t.Optional(t.String()),
  }),
} as const

export type ReferenceDataModel = {
  [k in keyof typeof ReferenceDataModel]: UnwrapSchema<(typeof ReferenceDataModel)[k]>
}
