import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getPlatformDocsHandler = defineHandler({})

export const getPlatformDocsSwaggerUiHandler = defineHandler({})

export const getPlatformPrivateAutocompleteHandler = defineHandler({
  query: { '~standard': type({ q: 'string', 'size?': 'string' })['~standard'] },
})

export const postPlatformPrivateBesthitsearchHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const postPlatformPrivateDiseaseHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPrivateDiseaseDiseaseHandler = defineHandler({
  param: { '~standard': type({ disease: 'string' })['~standard'] },
})

export const getPlatformPrivateDrugDRUGIDHandler = defineHandler({
  param: { '~standard': type({ DRUG_ID: 'string' })['~standard'] },
  query: { '~standard': type({ drug_id: 'string' })['~standard'] },
})

export const getPlatformPrivateEcoECOIDHandler = defineHandler({
  param: { '~standard': type({ ECO_ID: 'string' })['~standard'] },
})

export const postPlatformPrivateEnrichmentTargetsHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPrivateQuicksearchHandler = defineHandler({
  query: { '~standard': type({ q: 'string', 'size?': 'string' })['~standard'] },
})

export const postPlatformPrivateRelationHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPrivateRelationDiseaseDiseaseHandler = defineHandler({
  param: { '~standard': type({ disease: 'string' })['~standard'] },
})

export const getPlatformPrivateRelationTargetTargetHandler = defineHandler({
  param: { '~standard': type({ target: 'string' })['~standard'] },
})

export const postPlatformPrivateTargetHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPrivateTargetExpressionHandler = defineHandler({
  query: { '~standard': type({ gene: 'string' })['~standard'] },
})

export const postPlatformPrivateTargetExpressionHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPrivateTargetTargetHandler = defineHandler({
  param: { '~standard': type({ target: 'string' })['~standard'] },
})

export const getPlatformPublicAssociationHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getPlatformPublicAssociationFilterHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPlatformPublicAssociationFilterHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPublicEvidenceHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postPlatformPublicEvidenceHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPublicEvidenceFilterHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPlatformPublicEvidenceFilterHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const getPlatformPublicSearchHandler = defineHandler({
  query: {
    '~standard': type({ q: 'string', 'size?': 'string', 'from?': 'string', 'filter?': 'string' })[
      '~standard'
    ],
  },
})

export const getPlatformPublicUtilsMetricsHandler = defineHandler({})

export const getPlatformPublicUtilsPingHandler = defineHandler({})

export const getPlatformPublicUtilsStatsHandler = defineHandler({})

export const getPlatformPublicUtilsTherapeuticareasHandler = defineHandler({})

export const getPlatformPublicUtilsVersionHandler = defineHandler({})

export const getPlatformSwaggerHandler = defineHandler({})
