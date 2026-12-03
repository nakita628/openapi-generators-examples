import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const platformHandler = new Hono()
  .get('/platform/docs', (c) => { throw new Error('Not implemented') })
  .get('/platform/docs/swagger-ui', (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/autocomplete',
    sValidator('query', type({ q: 'string', 'size?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/private/besthitsearch', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .post('/platform/private/disease', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/disease/:disease',
    sValidator('param', type({ disease: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/drug/:DRUG_ID',
    sValidator('param', type({ DRUG_ID: 'string' })),
    sValidator('query', type({ drug_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/private/eco/:ECO_ID', sValidator('param', type({ ECO_ID: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/platform/private/enrichment/targets', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/quicksearch',
    sValidator('query', type({ q: 'string', 'size?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/private/relation', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/relation/disease/:disease',
    sValidator('param', type({ disease: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/target/:target',
    sValidator('param', type({ target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/private/target', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/target/expression',
    sValidator('query', type({ gene: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/private/target/expression', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/target/:target',
    sValidator('param', type({ target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/association', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/public/association/filter',
    sValidator(
      'query',
      type({
        'target?': 'string',
        'disease?': 'string',
        'therapeutic_area?': 'string',
        'datasource?': 'string',
        'datatype?': 'string',
        'pathway?': 'string',
        'target_class?': 'string',
        'uniprotkw?': 'string',
        'direct?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'datastructure?': 'string',
        'fields?': 'string',
        'facets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scorevalue_min?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'scorevalue_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'scorevalue_types?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
        'sort?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/public/association/filter', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get('/platform/public/evidence', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/platform/public/evidence', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/public/evidence/filter',
    sValidator(
      'query',
      type({
        'target?': 'string',
        'disease?': 'string',
        'data source?': 'string',
        'datatype?': 'string',
        'pathway?': 'string',
        'uniprotkw?': 'string',
        'datastructure?': 'string',
        'fields?': 'string',
        'scorevalue_min?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'scorevalue_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'sort?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/public/evidence/filter', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/public/search',
    sValidator(
      'query',
      type({ q: 'string', 'size?': 'string', 'from?': 'string', 'filter?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/utils/metrics', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/ping', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/stats', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/therapeuticareas', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/version', (c) => { throw new Error('Not implemented') })
  .get('/platform/swagger', (c) => { throw new Error('Not implemented') })
