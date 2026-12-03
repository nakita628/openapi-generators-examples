import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const platformHandler = new Hono()
  .get('/platform/docs', (c) => { throw new Error('Not implemented') })
  .get('/platform/docs/swagger-ui', (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/autocomplete',
    sValidator('query', z.object({ q: z.string(), size: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/private/besthitsearch', sValidator('json', z.string()), (c) => { throw new Error('Not implemented') })
  .post(
    '/platform/private/disease',
    sValidator(
      'json',
      z.string().meta({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/disease/:disease',
    sValidator('param', z.object({ disease: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/drug/:DRUG_ID',
    sValidator('param', z.object({ DRUG_ID: z.string() })),
    sValidator('query', z.object({ drug_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/eco/:ECO_ID',
    sValidator('param', z.object({ ECO_ID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/enrichment/targets',
    sValidator(
      'json',
      z
        .string()
        .meta({
          examples: [
            '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/quicksearch',
    sValidator('query', z.object({ q: z.string(), size: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/relation',
    sValidator('json', z.string().meta({ examples: ['{"subject":["gene1", "gene2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/disease/:disease',
    sValidator('param', z.object({ disease: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/target/:target',
    sValidator('param', z.object({ target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target',
    sValidator(
      'json',
      z.string().meta({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/expression',
    sValidator('query', z.object({ gene: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target/expression',
    sValidator('json', z.string().meta({ examples: ['{"gene":["gene1", "gene2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/:target',
    sValidator('param', z.object({ target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/association', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/public/association/filter',
    sValidator(
      'query',
      z.object({
        target: z.string().exactOptional(),
        disease: z.string().exactOptional(),
        therapeutic_area: z.string().exactOptional(),
        datasource: z.string().exactOptional(),
        datatype: z.string().exactOptional(),
        pathway: z.string().exactOptional(),
        target_class: z.string().exactOptional(),
        uniprotkw: z.string().exactOptional(),
        direct: z.stringbool().exactOptional(),
        datastructure: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        facets: z.stringbool().default(false).exactOptional(),
        scorevalue_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        scorevalue_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        scorevalue_types: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/association/filter',
    sValidator('json', z.string().meta({ examples: ['{"target":["target1", "target2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/evidence', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/platform/public/evidence',
    sValidator('json', z.string().meta({ examples: ['{"id":["id1", "id2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence/filter',
    sValidator(
      'query',
      z.object({
        target: z.string().exactOptional(),
        disease: z.string().exactOptional(),
        'data source': z.string().exactOptional(),
        datatype: z.string().exactOptional(),
        pathway: z.string().exactOptional(),
        uniprotkw: z.string().exactOptional(),
        datastructure: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        scorevalue_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        scorevalue_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence/filter',
    sValidator(
      'json',
      z
        .string()
        .meta({
          examples: [
            '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/search',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        size: z.string().exactOptional(),
        from: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/utils/metrics', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/ping', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/stats', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/therapeuticareas', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/version', (c) => { throw new Error('Not implemented') })
  .get('/platform/swagger', (c) => { throw new Error('Not implemented') })
