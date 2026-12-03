import { Elysia, t } from 'elysia'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
  ParentalRatingScoreSchema,
} from '../../components/schemas'
import { LocalizationModel } from './model'

export const localization = new Elysia()
  .model({
    CountryInfo: CountryInfoSchema,
    CultureDto: CultureDtoSchema,
    LocalizationOption: LocalizationOptionSchema,
    ParentalRating: ParentalRatingSchema,
    ParentalRatingScore: ParentalRatingScoreSchema,
  })
  .get('/Localization/Countries', () => { throw new Error('Not implemented') }, {
    response: {
      200: LocalizationModel.GetCountriesResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Localization'],
      summary: 'Gets known countries.',
      operationId: 'GetCountries',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    },
  })
  .get('/Localization/Cultures', () => { throw new Error('Not implemented') }, {
    response: {
      200: LocalizationModel.GetCulturesResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Localization'],
      summary: 'Gets known cultures.',
      operationId: 'GetCultures',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    },
  })
  .get('/Localization/Options', () => { throw new Error('Not implemented') }, {
    response: {
      200: LocalizationModel.GetLocalizationOptionsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Localization'],
      summary: 'Gets localization options.',
      operationId: 'GetLocalizationOptions',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    },
  })
  .get('/Localization/ParentalRatings', () => { throw new Error('Not implemented') }, {
    response: {
      200: LocalizationModel.GetParentalRatingsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Localization'],
      summary: 'Gets known parental ratings.',
      operationId: 'GetParentalRatings',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    },
  })
