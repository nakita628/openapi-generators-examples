import { Hono } from 'hono'

export const localeHandler = new Hono()
  .get('/locale', (c) => { throw new Error('Not implemented') })
  .get('/locale/codes', (c) => { throw new Error('Not implemented') })
  .get('/locale/continents', (c) => { throw new Error('Not implemented') })
  .get('/locale/countries', (c) => { throw new Error('Not implemented') })
  .get('/locale/countries/eu', (c) => { throw new Error('Not implemented') })
  .get('/locale/countries/phones', (c) => { throw new Error('Not implemented') })
  .get('/locale/currencies', (c) => { throw new Error('Not implemented') })
  .get('/locale/languages', (c) => { throw new Error('Not implemented') })
