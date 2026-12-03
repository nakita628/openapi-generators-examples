import { Hono } from 'hono'
import {
  getPolicyGenerationJobIdHandler,
  putPolicyGenerationJobIdHandler,
  getPolicyGenerationHandler,
  putPolicyGenerationHandler,
  postPolicyValidationHandler,
} from '../routes'

export const policyHandler = new Hono()
  .get(
    '/policy/generation/:jobId',
    getPolicyGenerationJobIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policy/generation/:jobId',
    putPolicyGenerationJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policy/generation',
    getPolicyGenerationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policy/generation',
    putPolicyGenerationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policy/validation',
    postPolicyValidationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
