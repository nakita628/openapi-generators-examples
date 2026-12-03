import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getPlatformDocsHandler = defineHandler({})

export const getPlatformDocsSwaggerUiHandler = defineHandler({})

export const getPlatformPrivateAutocompleteHandler = defineHandler({
  query: v.object({ q: v.string(), size: v.optional(v.string()) }),
})

export const postPlatformPrivateBesthitsearchHandler = defineHandler({ json: v.string() })

export const postPlatformPrivateDiseaseHandler = defineHandler({
  json: v.pipe(
    v.string(),
    v.metadata({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
  ),
})

export const getPlatformPrivateDiseaseDiseaseHandler = defineHandler({
  param: v.object({ disease: v.string() }),
})

export const getPlatformPrivateDrugDRUGIDHandler = defineHandler({
  param: v.object({ DRUG_ID: v.string() }),
  query: v.object({ drug_id: v.string() }),
})

export const getPlatformPrivateEcoECOIDHandler = defineHandler({
  param: v.object({ ECO_ID: v.string() }),
})

export const postPlatformPrivateEnrichmentTargetsHandler = defineHandler({
  json: v.pipe(
    v.string(),
    v.metadata({
      examples: [
        '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
      ],
    }),
  ),
})

export const getPlatformPrivateQuicksearchHandler = defineHandler({
  query: v.object({ q: v.string(), size: v.optional(v.string()) }),
})

export const postPlatformPrivateRelationHandler = defineHandler({
  json: v.pipe(v.string(), v.metadata({ examples: ['{"subject":["gene1", "gene2"]}\n'] })),
})

export const getPlatformPrivateRelationDiseaseDiseaseHandler = defineHandler({
  param: v.object({ disease: v.string() }),
})

export const getPlatformPrivateRelationTargetTargetHandler = defineHandler({
  param: v.object({ target: v.string() }),
})

export const postPlatformPrivateTargetHandler = defineHandler({
  json: v.pipe(
    v.string(),
    v.metadata({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
  ),
})

export const getPlatformPrivateTargetExpressionHandler = defineHandler({
  query: v.object({ gene: v.string() }),
})

export const postPlatformPrivateTargetExpressionHandler = defineHandler({
  json: v.pipe(v.string(), v.metadata({ examples: ['{"gene":["gene1", "gene2"]}\n'] })),
})

export const getPlatformPrivateTargetTargetHandler = defineHandler({
  param: v.object({ target: v.string() }),
})

export const getPlatformPublicAssociationHandler = defineHandler({
  query: v.object({ id: v.string() }),
})

export const getPlatformPublicAssociationFilterHandler = defineHandler({
  query: v.object({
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
})

export const postPlatformPublicAssociationFilterHandler = defineHandler({
  json: v.pipe(v.string(), v.metadata({ examples: ['{"target":["target1", "target2"]}\n'] })),
})

export const getPlatformPublicEvidenceHandler = defineHandler({
  query: v.object({ id: v.string() }),
})

export const postPlatformPublicEvidenceHandler = defineHandler({
  json: v.pipe(v.string(), v.metadata({ examples: ['{"id":["id1", "id2"]}\n'] })),
})

export const getPlatformPublicEvidenceFilterHandler = defineHandler({
  query: v.object({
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
})

export const postPlatformPublicEvidenceFilterHandler = defineHandler({
  json: v.pipe(
    v.string(),
    v.metadata({
      examples: ['{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n'],
    }),
  ),
})

export const getPlatformPublicSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    size: v.optional(v.string()),
    from: v.optional(v.string()),
    filter: v.optional(v.string()),
  }),
})

export const getPlatformPublicUtilsMetricsHandler = defineHandler({})

export const getPlatformPublicUtilsPingHandler = defineHandler({})

export const getPlatformPublicUtilsStatsHandler = defineHandler({})

export const getPlatformPublicUtilsTherapeuticareasHandler = defineHandler({})

export const getPlatformPublicUtilsVersionHandler = defineHandler({})

export const getPlatformSwaggerHandler = defineHandler({})
