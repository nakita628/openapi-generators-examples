import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        accountName: z.string().default('apiexamples'),
        q: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['new'] })
          .exactOptional(),
        seller: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['accepted'] })
          .exactOptional(),
        hasmapping: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        matcherid: z.string().default('vtex-matcher').exactOptional(),
        _from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration',
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration',
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', SaveaccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/autoapproval/toggle',
    sValidator(
      'query',
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle',
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', SaveautoapproveforaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle/seller/:sellerId',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', SaveautoapproveforaccountsellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/seller/:sellerId',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/seller/:sellerId',
    sValidator('param', z.object({ sellerId: z.string().default('seller123') })),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', PutselleraccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/matches/action/:actionName',
    sValidator('param', z.object({ actionName: z.string().default('newprodcut') })),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().default('seller123'),
        sellerSkuId: z.string().default('1234'),
      }),
    ),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().default('seller123'),
        sellerSkuId: z.string().default('1234'),
      }),
    ),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z
          .string()
          .default('application/json')
          .meta({ examples: ['application/vnd.vtex.suggestion.v0+json'] }),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', SaveSuggestionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suggestions/:sellerId/:sellerSkuId',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().default('seller123'),
        sellerSkuId: z.string().default('1234'),
      }),
    ),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().default('seller123'),
        sellerskuid: z.string().default('1234'),
      }),
    ),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions/:version',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().default('seller123'),
        sellerskuid: z.string().default('1234'),
        version: z.string().default('09072021142808277'),
      }),
    ),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerskuid/versions/:version/matches/:matchid',
    sValidator(
      'param',
      z.object({
        sellerId: z.string().default('seller123'),
        sellerskuid: z.string().default('1234'),
        version: z.string().default('09072021142808277'),
        matchid: z.string(),
      }),
    ),
    sValidator('query', z.object({ accountName: z.string().default('apiexamples') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', MatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
