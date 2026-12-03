import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const platformHandler = new Hono()
  .get('/platform/docs', (c) => { throw new Error('Not implemented') })
  .get('/platform/docs/swagger-ui', (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/autocomplete',
    tbValidator('query', Type.Object({ q: Type.String(), size: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/private/besthitsearch', tbValidator('json', Type.String()), (c) => { throw new Error('Not implemented') })
  .post(
    '/platform/private/disease',
    tbValidator(
      'json',
      Type.String({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/disease/:disease',
    tbValidator('param', Type.Object({ disease: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/drug/:DRUG_ID',
    tbValidator('param', Type.Object({ DRUG_ID: Type.String() })),
    tbValidator('query', Type.Object({ drug_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/eco/:ECO_ID',
    tbValidator('param', Type.Object({ ECO_ID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/enrichment/targets',
    tbValidator(
      'json',
      Type.String({
        examples: [
          '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/quicksearch',
    tbValidator('query', Type.Object({ q: Type.String(), size: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/relation',
    tbValidator('json', Type.String({ examples: ['{"subject":["gene1", "gene2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/disease/:disease',
    tbValidator('param', Type.Object({ disease: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/target/:target',
    tbValidator('param', Type.Object({ target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target',
    tbValidator(
      'json',
      Type.String({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/expression',
    tbValidator('query', Type.Object({ gene: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target/expression',
    tbValidator('json', Type.String({ examples: ['{"gene":["gene1", "gene2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/:target',
    tbValidator('param', Type.Object({ target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/association',
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/association/filter',
    tbValidator(
      'query',
      Type.Object({
        target: Type.Optional(Type.String()),
        disease: Type.Optional(Type.String()),
        therapeutic_area: Type.Optional(Type.String()),
        datasource: Type.Optional(Type.String()),
        datatype: Type.Optional(Type.String()),
        pathway: Type.Optional(Type.String()),
        target_class: Type.Optional(Type.String()),
        uniprotkw: Type.Optional(Type.String()),
        direct: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        datastructure: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        facets: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scorevalue_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scorevalue_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scorevalue_types: Type.Optional(Type.String()),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/association/filter',
    tbValidator('json', Type.String({ examples: ['{"target":["target1", "target2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence',
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence',
    tbValidator('json', Type.String({ examples: ['{"id":["id1", "id2"]}\n'] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence/filter',
    tbValidator(
      'query',
      Type.Object({
        target: Type.Optional(Type.String()),
        disease: Type.Optional(Type.String()),
        'data source': Type.Optional(Type.String()),
        datatype: Type.Optional(Type.String()),
        pathway: Type.Optional(Type.String()),
        uniprotkw: Type.Optional(Type.String()),
        datastructure: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        scorevalue_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scorevalue_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence/filter',
    tbValidator(
      'json',
      Type.String({
        examples: [
          '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/search',
    tbValidator(
      'query',
      Type.Object({
        q: Type.String(),
        size: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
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
