import { Hono } from 'hono'
import {
  postV2ChatHandler,
  postV2ParseHandler,
  postV2EmbedHandler,
  postV2AudioTranscriptionsHandler,
  getV2BatchesHandler,
  postV2BatchesHandler,
  getV2BatchesIdHandler,
  postV2BatchesIdCancelHandler,
  postV2RerankHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/chat',
    postV2ChatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/parse',
    postV2ParseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/embed',
    postV2EmbedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/audio/transcriptions',
    postV2AudioTranscriptionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/batches',
    getV2BatchesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/batches',
    postV2BatchesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/batches/:id',
    getV2BatchesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/batches/:id:cancel',
    postV2BatchesIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/rerank',
    postV2RerankHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
