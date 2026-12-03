import { Hono } from 'hono'
import {
  getPlatformDocsHandler,
  getPlatformDocsSwaggerUiHandler,
  getPlatformPrivateAutocompleteHandler,
  postPlatformPrivateBesthitsearchHandler,
  postPlatformPrivateDiseaseHandler,
  getPlatformPrivateDiseaseDiseaseHandler,
  getPlatformPrivateDrugDRUGIDHandler,
  getPlatformPrivateEcoECOIDHandler,
  postPlatformPrivateEnrichmentTargetsHandler,
  getPlatformPrivateQuicksearchHandler,
  postPlatformPrivateRelationHandler,
  getPlatformPrivateRelationDiseaseDiseaseHandler,
  getPlatformPrivateRelationTargetTargetHandler,
  postPlatformPrivateTargetHandler,
  getPlatformPrivateTargetExpressionHandler,
  postPlatformPrivateTargetExpressionHandler,
  getPlatformPrivateTargetTargetHandler,
  getPlatformPublicAssociationHandler,
  getPlatformPublicAssociationFilterHandler,
  postPlatformPublicAssociationFilterHandler,
  getPlatformPublicEvidenceHandler,
  postPlatformPublicEvidenceHandler,
  getPlatformPublicEvidenceFilterHandler,
  postPlatformPublicEvidenceFilterHandler,
  getPlatformPublicSearchHandler,
  getPlatformPublicUtilsMetricsHandler,
  getPlatformPublicUtilsPingHandler,
  getPlatformPublicUtilsStatsHandler,
  getPlatformPublicUtilsTherapeuticareasHandler,
  getPlatformPublicUtilsVersionHandler,
  getPlatformSwaggerHandler,
} from '../routes'

export const platformHandler = new Hono()
  .get(
    '/platform/docs',
    getPlatformDocsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/docs/swagger-ui',
    getPlatformDocsSwaggerUiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/autocomplete',
    getPlatformPrivateAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/private/besthitsearch',
    postPlatformPrivateBesthitsearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/private/disease',
    postPlatformPrivateDiseaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/disease/:disease',
    getPlatformPrivateDiseaseDiseaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/drug/:DRUG_ID',
    getPlatformPrivateDrugDRUGIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/eco/:ECO_ID',
    getPlatformPrivateEcoECOIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/private/enrichment/targets',
    postPlatformPrivateEnrichmentTargetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/quicksearch',
    getPlatformPrivateQuicksearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/private/relation',
    postPlatformPrivateRelationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/relation/disease/:disease',
    getPlatformPrivateRelationDiseaseDiseaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/relation/target/:target',
    getPlatformPrivateRelationTargetTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/private/target',
    postPlatformPrivateTargetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/target/expression',
    getPlatformPrivateTargetExpressionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/private/target/expression',
    postPlatformPrivateTargetExpressionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/private/target/:target',
    getPlatformPrivateTargetTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/association',
    getPlatformPublicAssociationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/association/filter',
    getPlatformPublicAssociationFilterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/public/association/filter',
    postPlatformPublicAssociationFilterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/evidence',
    getPlatformPublicEvidenceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/public/evidence',
    postPlatformPublicEvidenceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/evidence/filter',
    getPlatformPublicEvidenceFilterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/public/evidence/filter',
    postPlatformPublicEvidenceFilterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/search',
    getPlatformPublicSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/utils/metrics',
    getPlatformPublicUtilsMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/utils/ping',
    getPlatformPublicUtilsPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/utils/stats',
    getPlatformPublicUtilsStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/utils/therapeuticareas',
    getPlatformPublicUtilsTherapeuticareasHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/public/utils/version',
    getPlatformPublicUtilsVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/swagger',
    getPlatformSwaggerHandler(async (c) => { throw new Error('Not implemented') }),
  )
