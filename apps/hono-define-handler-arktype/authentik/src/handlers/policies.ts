import { Hono } from 'hono'
import {
  getPoliciesAllIndexHandler,
  getPoliciesAllPolicyUuidIndexHandler,
  deletePoliciesAllPolicyUuidIndexHandler,
  postPoliciesAllPolicyUuidTestIndexHandler,
  getPoliciesAllPolicyUuidUsedByIndexHandler,
  postPoliciesAllCacheClearIndexHandler,
  getPoliciesAllCacheInfoIndexHandler,
  getPoliciesAllTypesIndexHandler,
  getPoliciesBindingsIndexHandler,
  postPoliciesBindingsIndexHandler,
  getPoliciesBindingsPolicyBindingUuidIndexHandler,
  putPoliciesBindingsPolicyBindingUuidIndexHandler,
  deletePoliciesBindingsPolicyBindingUuidIndexHandler,
  patchPoliciesBindingsPolicyBindingUuidIndexHandler,
  getPoliciesBindingsPolicyBindingUuidUsedByIndexHandler,
  getPoliciesDummyIndexHandler,
  postPoliciesDummyIndexHandler,
  getPoliciesDummyPolicyUuidIndexHandler,
  putPoliciesDummyPolicyUuidIndexHandler,
  deletePoliciesDummyPolicyUuidIndexHandler,
  patchPoliciesDummyPolicyUuidIndexHandler,
  getPoliciesDummyPolicyUuidUsedByIndexHandler,
  getPoliciesEventMatcherIndexHandler,
  postPoliciesEventMatcherIndexHandler,
  getPoliciesEventMatcherPolicyUuidIndexHandler,
  putPoliciesEventMatcherPolicyUuidIndexHandler,
  deletePoliciesEventMatcherPolicyUuidIndexHandler,
  patchPoliciesEventMatcherPolicyUuidIndexHandler,
  getPoliciesEventMatcherPolicyUuidUsedByIndexHandler,
  getPoliciesExpressionIndexHandler,
  postPoliciesExpressionIndexHandler,
  getPoliciesExpressionPolicyUuidIndexHandler,
  putPoliciesExpressionPolicyUuidIndexHandler,
  deletePoliciesExpressionPolicyUuidIndexHandler,
  patchPoliciesExpressionPolicyUuidIndexHandler,
  getPoliciesExpressionPolicyUuidUsedByIndexHandler,
  getPoliciesGeoipIndexHandler,
  postPoliciesGeoipIndexHandler,
  getPoliciesGeoipPolicyUuidIndexHandler,
  putPoliciesGeoipPolicyUuidIndexHandler,
  deletePoliciesGeoipPolicyUuidIndexHandler,
  patchPoliciesGeoipPolicyUuidIndexHandler,
  getPoliciesGeoipPolicyUuidUsedByIndexHandler,
  getPoliciesGeoipIso3166IndexHandler,
  getPoliciesPasswordIndexHandler,
  postPoliciesPasswordIndexHandler,
  getPoliciesPasswordPolicyUuidIndexHandler,
  putPoliciesPasswordPolicyUuidIndexHandler,
  deletePoliciesPasswordPolicyUuidIndexHandler,
  patchPoliciesPasswordPolicyUuidIndexHandler,
  getPoliciesPasswordPolicyUuidUsedByIndexHandler,
  getPoliciesPasswordExpiryIndexHandler,
  postPoliciesPasswordExpiryIndexHandler,
  getPoliciesPasswordExpiryPolicyUuidIndexHandler,
  putPoliciesPasswordExpiryPolicyUuidIndexHandler,
  deletePoliciesPasswordExpiryPolicyUuidIndexHandler,
  patchPoliciesPasswordExpiryPolicyUuidIndexHandler,
  getPoliciesPasswordExpiryPolicyUuidUsedByIndexHandler,
  getPoliciesReputationIndexHandler,
  postPoliciesReputationIndexHandler,
  getPoliciesReputationPolicyUuidIndexHandler,
  putPoliciesReputationPolicyUuidIndexHandler,
  deletePoliciesReputationPolicyUuidIndexHandler,
  patchPoliciesReputationPolicyUuidIndexHandler,
  getPoliciesReputationPolicyUuidUsedByIndexHandler,
  getPoliciesReputationScoresIndexHandler,
  getPoliciesReputationScoresReputationUuidIndexHandler,
  deletePoliciesReputationScoresReputationUuidIndexHandler,
  getPoliciesReputationScoresReputationUuidUsedByIndexHandler,
  getPoliciesUniquePasswordIndexHandler,
  postPoliciesUniquePasswordIndexHandler,
  getPoliciesUniquePasswordPolicyUuidIndexHandler,
  putPoliciesUniquePasswordPolicyUuidIndexHandler,
  deletePoliciesUniquePasswordPolicyUuidIndexHandler,
  patchPoliciesUniquePasswordPolicyUuidIndexHandler,
  getPoliciesUniquePasswordPolicyUuidUsedByIndexHandler,
} from '../routes'

export const policiesHandler = new Hono()
  .get(
    '/policies/all/',
    getPoliciesAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/all/:policy_uuid/',
    getPoliciesAllPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/all/:policy_uuid/',
    deletePoliciesAllPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/all/:policy_uuid/test/',
    postPoliciesAllPolicyUuidTestIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/all/:policy_uuid/used_by/',
    getPoliciesAllPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/all/cache_clear/',
    postPoliciesAllCacheClearIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/all/cache_info/',
    getPoliciesAllCacheInfoIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/all/types/',
    getPoliciesAllTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/bindings/',
    getPoliciesBindingsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/bindings/',
    postPoliciesBindingsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/bindings/:policy_binding_uuid/',
    getPoliciesBindingsPolicyBindingUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/bindings/:policy_binding_uuid/',
    putPoliciesBindingsPolicyBindingUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/bindings/:policy_binding_uuid/',
    deletePoliciesBindingsPolicyBindingUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/bindings/:policy_binding_uuid/',
    patchPoliciesBindingsPolicyBindingUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/bindings/:policy_binding_uuid/used_by/',
    getPoliciesBindingsPolicyBindingUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/dummy/',
    getPoliciesDummyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/dummy/',
    postPoliciesDummyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/dummy/:policy_uuid/',
    getPoliciesDummyPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/dummy/:policy_uuid/',
    putPoliciesDummyPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/dummy/:policy_uuid/',
    deletePoliciesDummyPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/dummy/:policy_uuid/',
    patchPoliciesDummyPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/dummy/:policy_uuid/used_by/',
    getPoliciesDummyPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/event_matcher/',
    getPoliciesEventMatcherIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/event_matcher/',
    postPoliciesEventMatcherIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/event_matcher/:policy_uuid/',
    getPoliciesEventMatcherPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/event_matcher/:policy_uuid/',
    putPoliciesEventMatcherPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/event_matcher/:policy_uuid/',
    deletePoliciesEventMatcherPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/event_matcher/:policy_uuid/',
    patchPoliciesEventMatcherPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/event_matcher/:policy_uuid/used_by/',
    getPoliciesEventMatcherPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/expression/',
    getPoliciesExpressionIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/expression/',
    postPoliciesExpressionIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/expression/:policy_uuid/',
    getPoliciesExpressionPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/expression/:policy_uuid/',
    putPoliciesExpressionPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/expression/:policy_uuid/',
    deletePoliciesExpressionPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/expression/:policy_uuid/',
    patchPoliciesExpressionPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/expression/:policy_uuid/used_by/',
    getPoliciesExpressionPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/geoip/',
    getPoliciesGeoipIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/geoip/',
    postPoliciesGeoipIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/geoip/:policy_uuid/',
    getPoliciesGeoipPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/geoip/:policy_uuid/',
    putPoliciesGeoipPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/geoip/:policy_uuid/',
    deletePoliciesGeoipPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/geoip/:policy_uuid/',
    patchPoliciesGeoipPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/geoip/:policy_uuid/used_by/',
    getPoliciesGeoipPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/geoip_iso3166/',
    getPoliciesGeoipIso3166IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/password/',
    getPoliciesPasswordIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/password/',
    postPoliciesPasswordIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/password/:policy_uuid/',
    getPoliciesPasswordPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/password/:policy_uuid/',
    putPoliciesPasswordPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/password/:policy_uuid/',
    deletePoliciesPasswordPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/password/:policy_uuid/',
    patchPoliciesPasswordPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/password/:policy_uuid/used_by/',
    getPoliciesPasswordPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/password_expiry/',
    getPoliciesPasswordExpiryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/password_expiry/',
    postPoliciesPasswordExpiryIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/password_expiry/:policy_uuid/',
    getPoliciesPasswordExpiryPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/password_expiry/:policy_uuid/',
    putPoliciesPasswordExpiryPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/password_expiry/:policy_uuid/',
    deletePoliciesPasswordExpiryPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/password_expiry/:policy_uuid/',
    patchPoliciesPasswordExpiryPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/password_expiry/:policy_uuid/used_by/',
    getPoliciesPasswordExpiryPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/reputation/',
    getPoliciesReputationIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/reputation/',
    postPoliciesReputationIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/reputation/:policy_uuid/',
    getPoliciesReputationPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/reputation/:policy_uuid/',
    putPoliciesReputationPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/reputation/:policy_uuid/',
    deletePoliciesReputationPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/reputation/:policy_uuid/',
    patchPoliciesReputationPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/reputation/:policy_uuid/used_by/',
    getPoliciesReputationPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/reputation/scores/',
    getPoliciesReputationScoresIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/reputation/scores/:reputation_uuid/',
    getPoliciesReputationScoresReputationUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/reputation/scores/:reputation_uuid/',
    deletePoliciesReputationScoresReputationUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/reputation/scores/:reputation_uuid/used_by/',
    getPoliciesReputationScoresReputationUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/unique_password/',
    getPoliciesUniquePasswordIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/unique_password/',
    postPoliciesUniquePasswordIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/unique_password/:policy_uuid/',
    getPoliciesUniquePasswordPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/unique_password/:policy_uuid/',
    putPoliciesUniquePasswordPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/unique_password/:policy_uuid/',
    deletePoliciesUniquePasswordPolicyUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/unique_password/:policy_uuid/',
    patchPoliciesUniquePasswordPolicyUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies/unique_password/:policy_uuid/used_by/',
    getPoliciesUniquePasswordPolicyUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
