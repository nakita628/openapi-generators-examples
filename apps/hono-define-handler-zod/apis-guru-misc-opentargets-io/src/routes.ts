import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getPlatformDocsHandler = defineHandler({})

export const getPlatformDocsSwaggerUiHandler = defineHandler({})

export const getPlatformPrivateAutocompleteHandler = defineHandler({
  query: z.object({ q: z.string(), size: z.string().exactOptional() }),
})

export const postPlatformPrivateBesthitsearchHandler = defineHandler({ json: z.string() })

export const postPlatformPrivateDiseaseHandler = defineHandler({
  json: z
    .string()
    .meta({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
})

export const getPlatformPrivateDiseaseDiseaseHandler = defineHandler({
  param: z.object({ disease: z.string() }),
})

export const getPlatformPrivateDrugDRUGIDHandler = defineHandler({
  param: z.object({ DRUG_ID: z.string() }),
  query: z.object({ drug_id: z.string() }),
})

export const getPlatformPrivateEcoECOIDHandler = defineHandler({
  param: z.object({ ECO_ID: z.string() }),
})

export const postPlatformPrivateEnrichmentTargetsHandler = defineHandler({
  json: z
    .string()
    .meta({
      examples: [
        '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
      ],
    }),
})

export const getPlatformPrivateQuicksearchHandler = defineHandler({
  query: z.object({ q: z.string(), size: z.string().exactOptional() }),
})

export const postPlatformPrivateRelationHandler = defineHandler({
  json: z.string().meta({ examples: ['{"subject":["gene1", "gene2"]}\n'] }),
})

export const getPlatformPrivateRelationDiseaseDiseaseHandler = defineHandler({
  param: z.object({ disease: z.string() }),
})

export const getPlatformPrivateRelationTargetTargetHandler = defineHandler({
  param: z.object({ target: z.string() }),
})

export const postPlatformPrivateTargetHandler = defineHandler({
  json: z.string().meta({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
})

export const getPlatformPrivateTargetExpressionHandler = defineHandler({
  query: z.object({ gene: z.string() }),
})

export const postPlatformPrivateTargetExpressionHandler = defineHandler({
  json: z.string().meta({ examples: ['{"gene":["gene1", "gene2"]}\n'] }),
})

export const getPlatformPrivateTargetTargetHandler = defineHandler({
  param: z.object({ target: z.string() }),
})

export const getPlatformPublicAssociationHandler = defineHandler({
  query: z.object({ id: z.string() }),
})

export const getPlatformPublicAssociationFilterHandler = defineHandler({
  query: z.object({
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
})

export const postPlatformPublicAssociationFilterHandler = defineHandler({
  json: z.string().meta({ examples: ['{"target":["target1", "target2"]}\n'] }),
})

export const getPlatformPublicEvidenceHandler = defineHandler({
  query: z.object({ id: z.string() }),
})

export const postPlatformPublicEvidenceHandler = defineHandler({
  json: z.string().meta({ examples: ['{"id":["id1", "id2"]}\n'] }),
})

export const getPlatformPublicEvidenceFilterHandler = defineHandler({
  query: z.object({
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
})

export const postPlatformPublicEvidenceFilterHandler = defineHandler({
  json: z
    .string()
    .meta({
      examples: ['{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n'],
    }),
})

export const getPlatformPublicSearchHandler = defineHandler({
  query: z.object({
    q: z.string(),
    size: z.string().exactOptional(),
    from: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
})

export const getPlatformPublicUtilsMetricsHandler = defineHandler({})

export const getPlatformPublicUtilsPingHandler = defineHandler({})

export const getPlatformPublicUtilsStatsHandler = defineHandler({})

export const getPlatformPublicUtilsTherapeuticareasHandler = defineHandler({})

export const getPlatformPublicUtilsVersionHandler = defineHandler({})

export const getPlatformSwaggerHandler = defineHandler({})
