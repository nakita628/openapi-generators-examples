import { Hono } from 'hono'
import {
  getAnalysesAnalysisIdHandler,
  getAnalysesAnalysisIdAlertsHandler,
  postAnalysesProjectIdHandler,
  getAnalysesProjectIdCommitsCommitIdHandler,
} from '../routes'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:analysis-id',
    getAnalysesAnalysisIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyses/:analysis-id/alerts',
    getAnalysesAnalysisIdAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analyses/:project-id',
    postAnalysesProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyses/:project-id/commits/:commit-id',
    getAnalysesProjectIdCommitsCommitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
