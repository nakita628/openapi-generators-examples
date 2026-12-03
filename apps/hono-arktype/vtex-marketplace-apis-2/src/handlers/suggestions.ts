import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MatchRequestSchema,
  PutselleraccountconfigRequestSchema,
  SaveSuggestionRequestSchema,
  SaveaccountconfigRequestSchema,
  SaveautoapproveforaccountRequestSchema,
  SaveautoapproveforaccountsellerRequestSchema,
} from '../components'

export const suggestionsHandler = new Hono()
  .get(
    '/suggestions',
    sValidator(
      'query',
      type({
        accountName: 'string',
        'q?': 'string',
        'type?': 'string',
        'seller?': 'string',
        'status?': 'string',
        'hasmapping?': 'string',
        'matcherid?': 'string',
        '_from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration',
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration',
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', SaveaccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/autoapproval/toggle',
    sValidator('query', type({ sellerId: 'string', accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle',
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', SaveautoapproveforaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle/seller/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', SaveautoapproveforaccountsellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/seller/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/seller/:sellerId',
    sValidator('param', type({ sellerId: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', PutselleraccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/matches/action/:actionName',
    sValidator('param', type({ actionName: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', SaveSuggestionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions',
    sValidator('param', type({ sellerId: 'string', sellerskuid: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions/:version',
    sValidator('param', type({ sellerId: 'string', sellerskuid: 'string', version: 'string' })),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerskuid/versions/:version/matches/:matchid',
    sValidator(
      'param',
      type({ sellerId: 'string', sellerskuid: 'string', version: 'string', matchid: 'string' }),
    ),
    sValidator('query', type({ accountName: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', MatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
