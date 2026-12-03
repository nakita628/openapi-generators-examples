import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const platformHandler = new Hono()
  .get('/platform/docs', (c) => { throw new Error('Not implemented') })
  .get('/platform/docs/swagger-ui', (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/autocomplete',
    sValidator('query', v.object({ q: v.string(), size: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/private/besthitsearch', sValidator('json', v.string()), (c) => { throw new Error('Not implemented') })
  .post(
    '/platform/private/disease',
    sValidator(
      'json',
      v.pipe(
        v.string(),
        v.metadata({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/disease/:disease',
    sValidator('param', v.object({ disease: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/drug/:DRUG_ID',
    sValidator('param', v.object({ DRUG_ID: v.string() })),
    sValidator('query', v.object({ drug_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/eco/:ECO_ID',
    sValidator('param', v.object({ ECO_ID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/enrichment/targets',
    sValidator(
      'json',
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/quicksearch',
    sValidator('query', v.object({ q: v.string(), size: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/relation',
    sValidator(
      'json',
      v.pipe(v.string(), v.metadata({ examples: ['{"subject":["gene1", "gene2"]}\n'] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/disease/:disease',
    sValidator('param', v.object({ disease: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/target/:target',
    sValidator('param', v.object({ target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target',
    sValidator(
      'json',
      v.pipe(
        v.string(),
        v.metadata({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/expression',
    sValidator('query', v.object({ gene: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target/expression',
    sValidator(
      'json',
      v.pipe(v.string(), v.metadata({ examples: ['{"gene":["gene1", "gene2"]}\n'] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/:target',
    sValidator('param', v.object({ target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/association', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/public/association/filter',
    sValidator(
      'query',
      v.object({
        target: v.optional(v.string()),
        disease: v.optional(v.string()),
        therapeutic_area: v.optional(v.string()),
        datasource: v.optional(v.string()),
        datatype: v.optional(v.string()),
        pathway: v.optional(v.string()),
        target_class: v.optional(v.string()),
        uniprotkw: v.optional(v.string()),
        direct: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        datastructure: v.optional(v.string()),
        fields: v.optional(v.string()),
        facets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        scorevalue_min: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        scorevalue_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        scorevalue_types: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        format: v.optional(v.string()),
        sort: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/association/filter',
    sValidator(
      'json',
      v.pipe(v.string(), v.metadata({ examples: ['{"target":["target1", "target2"]}\n'] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/evidence', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/platform/public/evidence',
    sValidator('json', v.pipe(v.string(), v.metadata({ examples: ['{"id":["id1", "id2"]}\n'] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence/filter',
    sValidator(
      'query',
      v.object({
        target: v.optional(v.string()),
        disease: v.optional(v.string()),
        'data source': v.optional(v.string()),
        datatype: v.optional(v.string()),
        pathway: v.optional(v.string()),
        uniprotkw: v.optional(v.string()),
        datastructure: v.optional(v.string()),
        fields: v.optional(v.string()),
        scorevalue_min: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        scorevalue_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        sort: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        format: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence/filter',
    sValidator(
      'json',
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/search',
    sValidator(
      'query',
      v.object({
        q: v.string(),
        size: v.optional(v.string()),
        from: v.optional(v.string()),
        filter: v.optional(v.string()),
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
