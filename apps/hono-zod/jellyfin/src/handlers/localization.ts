import { Hono } from 'hono'

export const localizationHandler = new Hono()
  .get('/Localization/Countries', (c) => { throw new Error('Not implemented') })
  .get('/Localization/Cultures', (c) => { throw new Error('Not implemented') })
  .get('/Localization/Options', (c) => { throw new Error('Not implemented') })
  .get('/Localization/ParentalRatings', (c) => { throw new Error('Not implemented') })
