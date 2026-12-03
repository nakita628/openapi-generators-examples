import { Hono } from 'hono'
import {
  postFactorsHandler,
  postFactorsFactorIdChallengeHandler,
  postFactorsFactorIdVerifyHandler,
  deleteFactorsFactorIdHandler,
  getFactorsRecoveryCodesHandler,
  postFactorsRecoveryCodesHandler,
  deleteFactorsRecoveryCodesHandler,
  postFactorsRecoveryCodesVerifyHandler,
  postFactorsRecoveryCodesRegenerateHandler,
} from '../routes'

export const factorsHandler = new Hono()
  .post(
    '/factors',
    postFactorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/factors/:factorId/challenge',
    postFactorsFactorIdChallengeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/factors/:factorId/verify',
    postFactorsFactorIdVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/factors/:factorId',
    deleteFactorsFactorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/factors/recovery-codes',
    getFactorsRecoveryCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/factors/recovery-codes',
    postFactorsRecoveryCodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/factors/recovery-codes',
    deleteFactorsRecoveryCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/factors/recovery-codes/verify',
    postFactorsRecoveryCodesVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/factors/recovery-codes/regenerate',
    postFactorsRecoveryCodesRegenerateHandler(async (c) => { throw new Error('Not implemented') }),
  )
