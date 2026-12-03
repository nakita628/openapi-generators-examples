import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const holdingsHandler = new Hono()
  .get(
    '/holdings',
    sValidator(
      'query',
      type({
        'accountId?': 'string',
        'assetClassification.classificationType?': 'string',
        'classificationValue?': 'string',
        'include?': 'string',
        'providerAccountId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/holdings/assetClassificationList', (c) => { throw new Error('Not implemented') })
  .get('/holdings/holdingTypeList', (c) => { throw new Error('Not implemented') })
  .get('/holdings/securities', sValidator('query', type({ 'holdingId?': 'string' })), (c) => { throw new Error('Not implemented') })
