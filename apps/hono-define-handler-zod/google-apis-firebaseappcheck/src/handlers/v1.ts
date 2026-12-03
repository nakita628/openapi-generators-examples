import { Hono } from 'hono'
import {
  postV1AppExchangeAppAttestAssertionHandler,
  postV1AppExchangeAppAttestAttestationHandler,
  postV1AppExchangeCustomTokenHandler,
  postV1AppExchangeDebugTokenHandler,
  postV1AppExchangeDeviceCheckTokenHandler,
  postV1AppExchangePlayIntegrityTokenHandler,
  postV1AppExchangeRecaptchaEnterpriseTokenHandler,
  postV1AppExchangeRecaptchaV3TokenHandler,
  postV1AppExchangeSafetyNetTokenHandler,
  postV1AppGenerateAppAttestChallengeHandler,
  postV1AppGeneratePlayIntegrityChallengeHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1ParentAppsAppAttestConfigBatchGetHandler,
  getV1ParentAppsDeviceCheckConfigBatchGetHandler,
  getV1ParentAppsPlayIntegrityConfigBatchGetHandler,
  getV1ParentAppsRecaptchaEnterpriseConfigBatchGetHandler,
  getV1ParentAppsRecaptchaV3ConfigBatchGetHandler,
  getV1ParentAppsSafetyNetConfigBatchGetHandler,
  getV1ParentDebugTokensHandler,
  postV1ParentDebugTokensHandler,
  getV1ParentServicesHandler,
  postV1ParentServicesBatchUpdateHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:app:exchangeAppAttestAssertion',
    postV1AppExchangeAppAttestAssertionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangeAppAttestAttestation',
    postV1AppExchangeAppAttestAttestationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangeCustomToken',
    postV1AppExchangeCustomTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangeDebugToken',
    postV1AppExchangeDebugTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangeDeviceCheckToken',
    postV1AppExchangeDeviceCheckTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangePlayIntegrityToken',
    postV1AppExchangePlayIntegrityTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangeRecaptchaEnterpriseToken',
    postV1AppExchangeRecaptchaEnterpriseTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangeRecaptchaV3Token',
    postV1AppExchangeRecaptchaV3TokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:exchangeSafetyNetToken',
    postV1AppExchangeSafetyNetTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:generateAppAttestChallenge',
    postV1AppGenerateAppAttestChallengeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:app:generatePlayIntegrityChallenge',
    postV1AppGeneratePlayIntegrityChallengeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apps/-/appAttestConfig:batchGet',
    getV1ParentAppsAppAttestConfigBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apps/-/deviceCheckConfig:batchGet',
    getV1ParentAppsDeviceCheckConfigBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apps/-/playIntegrityConfig:batchGet',
    getV1ParentAppsPlayIntegrityConfigBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apps/-/recaptchaEnterpriseConfig:batchGet',
    getV1ParentAppsRecaptchaEnterpriseConfigBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apps/-/recaptchaV3Config:batchGet',
    getV1ParentAppsRecaptchaV3ConfigBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/apps/-/safetyNetConfig:batchGet',
    getV1ParentAppsSafetyNetConfigBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/debugTokens',
    getV1ParentDebugTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/debugTokens',
    postV1ParentDebugTokensHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/services',
    getV1ParentServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/services:batchUpdate',
    postV1ParentServicesBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
