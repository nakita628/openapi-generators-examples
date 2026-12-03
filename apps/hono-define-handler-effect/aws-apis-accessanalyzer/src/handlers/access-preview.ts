import { Hono } from 'hono'
import {
  putAccessPreviewHandler,
  getAccessPreviewAccessPreviewIdAnalyzerArnHandler,
  postAccessPreviewAccessPreviewIdHandler,
} from '../routes'

export const accessPreviewHandler = new Hono()
  .put(
    '/access-preview',
    putAccessPreviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/access-preview/:accessPreviewId#analyzerArn',
    getAccessPreviewAccessPreviewIdAnalyzerArnHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/access-preview/:accessPreviewId',
    postAccessPreviewAccessPreviewIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
