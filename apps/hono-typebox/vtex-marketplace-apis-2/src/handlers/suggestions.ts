import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
        q: Type.Optional(Type.String({ examples: [''] })),
        type: Type.Optional(Type.String({ examples: ['new'] })),
        seller: Type.Optional(Type.String({ examples: [''] })),
        status: Type.Optional(Type.String({ examples: ['accepted'] })),
        hasmapping: Type.Optional(Type.String({ examples: ['true'] })),
        matcherid: Type.Optional(Type.String({ default: 'vtex-matcher' })),
        _from: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _to: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration',
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration',
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SaveaccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/autoapproval/toggle',
    tbValidator(
      'query',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle',
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SaveautoapproveforaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle/seller/:sellerId',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SaveautoapproveforaccountsellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/seller/:sellerId',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/seller/:sellerId',
    tbValidator(
      'param',
      Type.Object({ sellerId: Type.Optional(Type.String({ default: 'seller123' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', PutselleraccountconfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/matches/action/:actionName',
    tbValidator(
      'param',
      Type.Object({ actionName: Type.Optional(Type.String({ default: 'newprodcut' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerSkuId',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        sellerSkuId: Type.Optional(Type.String({ default: '1234' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerSkuId',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        sellerSkuId: Type.Optional(Type.String({ default: '1234' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(
          Type.String({
            examples: ['application/vnd.vtex.suggestion.v0+json'],
            default: 'application/json',
          }),
        ),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SaveSuggestionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suggestions/:sellerId/:sellerSkuId',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        sellerSkuId: Type.Optional(Type.String({ default: '1234' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        sellerskuid: Type.Optional(Type.String({ default: '1234' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions/:version',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        sellerskuid: Type.Optional(Type.String({ default: '1234' })),
        version: Type.Optional(Type.String({ default: '09072021142808277' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerskuid/versions/:version/matches/:matchid',
    tbValidator(
      'param',
      Type.Object({
        sellerId: Type.Optional(Type.String({ default: 'seller123' })),
        sellerskuid: Type.Optional(Type.String({ default: '1234' })),
        version: Type.Optional(Type.String({ default: '09072021142808277' })),
        matchid: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', MatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
