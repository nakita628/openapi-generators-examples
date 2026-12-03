import { Hono } from 'hono'
import { getEvaluationEvalIDHandler, getEvaluationEvalIDAllocationsHandler } from '../routes'

export const evaluationHandler = new Hono()
  .get(
    '/evaluation/:evalID',
    getEvaluationEvalIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/evaluation/:evalID/allocations',
    getEvaluationEvalIDAllocationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
