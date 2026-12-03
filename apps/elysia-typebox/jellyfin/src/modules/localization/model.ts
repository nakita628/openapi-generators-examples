import { t, type UnwrapSchema } from 'elysia'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
} from '../../components/schemas'

export const LocalizationModel = {
  GetCountriesResponse200: t.Array(CountryInfoSchema),
  GetCulturesResponse200: t.Array(CultureDtoSchema),
  GetLocalizationOptionsResponse200: t.Array(LocalizationOptionSchema),
  GetParentalRatingsResponse200: t.Array(ParentalRatingSchema),
} as const

export type LocalizationModel = {
  [k in keyof typeof LocalizationModel]: UnwrapSchema<(typeof LocalizationModel)[k]>
}
