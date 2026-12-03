import { Elysia, t } from 'elysia'
import { CountriesModel } from './model'

export const countries = new Elysia().get('/countries', () => { throw new Error('Not implemented') }, {
  response: { default: t.Void() },
  detail: {
    tags: ['countries'],
    summary: 'Retrieve a list of country codes with corresponding subregions',
    description: 'Retrieve a list of country codes with corresponding subregions',
    operationId: 'getCountries',
  },
})
