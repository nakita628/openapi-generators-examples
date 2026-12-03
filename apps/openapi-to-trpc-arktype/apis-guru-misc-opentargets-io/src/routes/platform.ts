import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatformDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformDocsSwaggerUi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateAutocomplete: t.procedure
    .input(type({ q: 'string', 'size?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateBesthitsearch: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPrivateDisease: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateDiseaseDisease: t.procedure.input(type({ disease: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateDrugDRUGID: t.procedure
    .input(type({ drug_id: 'string', DRUG_ID: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateEcoECOID: t.procedure.input(type({ ECO_ID: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPrivateEnrichmentTargets: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateQuicksearch: t.procedure
    .input(type({ q: 'string', 'size?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateRelation: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateRelationDiseaseDisease: t.procedure
    .input(type({ disease: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPrivateRelationTargetTarget: t.procedure
    .input(type({ target: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPrivateTarget: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateTargetExpression: t.procedure.input(type({ gene: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPrivateTargetExpression: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPrivateTargetTarget: t.procedure.input(type({ target: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicAssociation: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicAssociationFilter: t.procedure
    .input(
      type({
        'target?': 'string',
        'disease?': 'string',
        'therapeutic_area?': 'string',
        'datasource?': 'string',
        'datatype?': 'string',
        'pathway?': 'string',
        'target_class?': 'string',
        'uniprotkw?': 'string',
        'direct?': 'boolean',
        'datastructure?': 'string',
        'fields?': 'string',
        'facets?': 'boolean',
        'scorevalue_min?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'scorevalue_max?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'scorevalue_types?': 'string',
        'size?': 'number',
        'from?': 'number',
        'format?': 'string',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicAssociationFilter: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicEvidence: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPlatformPublicEvidence: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicEvidenceFilter: t.procedure
    .input(
      type({
        'target?': 'string',
        'disease?': 'string',
        'data source?': 'string',
        'datatype?': 'string',
        'pathway?': 'string',
        'uniprotkw?': 'string',
        'datastructure?': 'string',
        'fields?': 'string',
        'scorevalue_min?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'scorevalue_max?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'sort?': 'string',
        'size?': 'number',
        'from?': 'number',
        'format?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformPublicEvidenceFilter: t.procedure.input(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicSearch: t.procedure
    .input(type({ q: 'string', 'size?': 'string', 'from?': 'string', 'filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPublicUtilsMetrics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsStats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsTherapeuticareas: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformPublicUtilsVersion: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlatformSwagger: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
