import { Hono } from 'hono'
import {
  postV1JobsVoiceTranslateHandler,
  getV1JobsVoiceTranslateJobIdHandler,
  getV1QualityEvaluationsJobIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/jobs/voice/translate',
    postV1JobsVoiceTranslateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/jobs/voice/translate/:job_id',
    getV1JobsVoiceTranslateJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/quality-evaluations/:job_id',
    getV1QualityEvaluationsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
