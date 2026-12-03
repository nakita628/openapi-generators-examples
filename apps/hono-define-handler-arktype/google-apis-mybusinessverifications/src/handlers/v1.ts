import { Hono } from 'hono'
import {
  postV1VerificationTokensGenerateHandler,
  postV1LocationFetchVerificationOptionsHandler,
  getV1NameVoiceOfMerchantStateHandler,
  postV1NameCompleteHandler,
  postV1NameVerifyHandler,
  getV1ParentVerificationsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/verificationTokens:generate',
    postV1VerificationTokensGenerateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:location:fetchVerificationOptions',
    postV1LocationFetchVerificationOptionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/VoiceOfMerchantState',
    getV1NameVoiceOfMerchantStateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:complete',
    postV1NameCompleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:verify',
    postV1NameVerifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/verifications',
    getV1ParentVerificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
