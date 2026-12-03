import { Hono } from 'hono'
import {
  getLocalizationCountriesHandler,
  getLocalizationCulturesHandler,
  getLocalizationOptionsHandler,
  getLocalizationParentalRatingsHandler,
} from '../routes'

export const localizationHandler = new Hono()
  .get(
    '/Localization/Countries',
    getLocalizationCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Localization/Cultures',
    getLocalizationCulturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Localization/Options',
    getLocalizationOptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Localization/ParentalRatings',
    getLocalizationParentalRatingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
