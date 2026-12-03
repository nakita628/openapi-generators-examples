import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        q: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['new'] }))),
        seller: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['accepted'] }))),
        hasmapping: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
        matcherid: v.optional(v.string(), 'vtex-matcher'),
        _from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        _to: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration',
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration',
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SaveaccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/autoapproval/toggle',
    sValidator(
      'query',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        accountName: v.optional(v.string(), 'apiexamples'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle',
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SaveautoapproveforaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle/seller/:sellerId',
    sValidator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SaveautoapproveforaccountsellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/seller/:sellerId',
    sValidator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/seller/:sellerId',
    sValidator('param', v.object({ sellerId: v.optional(v.string(), 'seller123') })),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', PutselleraccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/matches/action/:actionName',
    sValidator('param', v.object({ actionName: v.optional(v.string(), 'newprodcut') })),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        sellerSkuId: v.optional(v.string(), '1234'),
      }),
    ),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        sellerSkuId: v.optional(v.string(), '1234'),
      }),
    ),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(
          v.optional(v.string(), 'application/json'),
          v.metadata({ examples: ['application/vnd.vtex.suggestion.v0+json'] }),
        ),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SaveSuggestionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        sellerSkuId: v.optional(v.string(), '1234'),
      }),
    ),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        sellerskuid: v.optional(v.string(), '1234'),
      }),
    ),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions/:version',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        sellerskuid: v.optional(v.string(), '1234'),
        version: v.optional(v.string(), '09072021142808277'),
      }),
    ),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerskuid/versions/:version/matches/:matchid',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        sellerskuid: v.optional(v.string(), '1234'),
        version: v.optional(v.string(), '09072021142808277'),
        matchid: v.string(),
      }),
    ),
    sValidator('query', v.object({ accountName: v.optional(v.string(), 'apiexamples') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', MatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
