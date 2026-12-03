import { Hono } from 'hono'
import {
  postV1CreateCorpusHandler,
  postV1DeleteCorpusHandler,
  postV1DeleteDocHandler,
  postV1IndexHandler,
  postV1ListCorporaHandler,
  postV1QueryHandler,
  postV1ResetCorpusHandler,
  postV1StreamQueryHandler,
  postV1UploadHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/create-corpus',
    postV1CreateCorpusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/delete-corpus',
    postV1DeleteCorpusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/delete-doc',
    postV1DeleteDocHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/index',
    postV1IndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/list-corpora',
    postV1ListCorporaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/query',
    postV1QueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reset-corpus',
    postV1ResetCorpusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stream-query',
    postV1StreamQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/upload',
    postV1UploadHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
