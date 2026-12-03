import { Hono } from 'hono'
import {
  getV2betaCaseClassificationsSearchHandler,
  getV2betaCasesSearchHandler,
  getV2betaNameHandler,
  patchV2betaNameHandler,
  postV2betaNameCloseHandler,
  getV2betaNameDownloadHandler,
  postV2betaNameEscalateHandler,
  getV2betaParentAttachmentsHandler,
  postV2betaParentAttachmentsHandler,
  getV2betaParentCasesHandler,
  postV2betaParentCasesHandler,
  getV2betaParentCommentsHandler,
  postV2betaParentCommentsHandler,
} from '../routes'

export const v2betaHandler = new Hono()
  .get(
    '/v2beta/caseClassifications:search',
    getV2betaCaseClassificationsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/cases:search',
    getV2betaCasesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:name',
    getV2betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2beta/:name',
    patchV2betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:close',
    postV2betaNameCloseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:name:download',
    getV2betaNameDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:escalate',
    postV2betaNameEscalateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:parent/attachments',
    getV2betaParentAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:parent/attachments',
    postV2betaParentAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:parent/cases',
    getV2betaParentCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:parent/cases',
    postV2betaParentCasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:parent/comments',
    getV2betaParentCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:parent/comments',
    postV2betaParentCommentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
