import { Hono } from 'hono'
import {
  getSignaturesIndexHandler,
  postSignaturesIndexHandler,
  postSignaturesBatchDeleteIndexHandler,
  getSignaturesIdIndexHandler,
  deleteSignaturesIdIndexHandler,
} from '../routes'

export const signaturesHandler = new Hono()
  .get(
    '/signatures/',
    getSignaturesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signatures/',
    postSignaturesIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signatures/batch_delete/',
    postSignaturesBatchDeleteIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signatures/:id/',
    getSignaturesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/signatures/:id/',
    deleteSignaturesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
