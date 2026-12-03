import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getBulkLookupHandler = defineHandler({
  query: {
    '~standard': type({
      key: 'string',
      ips: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    })['~standard'],
  },
})

export const getCountryHandler = defineHandler({
  query: {
    '~standard': type({
      key: 'string',
      CountryCode: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    })['~standard'],
  },
})

export const getGeoIPHandler = defineHandler({
  query: {
    '~standard': type({
      key: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    })['~standard'],
  },
})

export const getIPLookupHandler = defineHandler({
  query: {
    '~standard': type({
      key: 'string',
      ip: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    })['~standard'],
  },
})

export const getBadWordsHandler = defineHandler({
  query: {
    '~standard': type({
      key: 'string',
      text: 'string',
      'listBadWords?': 'string',
      'scoreOnly?': 'string',
      'format?': 'string',
    })['~standard'],
  },
})
