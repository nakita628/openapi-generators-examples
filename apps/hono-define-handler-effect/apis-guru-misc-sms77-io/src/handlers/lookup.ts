import { Hono } from 'hono'
import {
  postLookupHandler,
  postLookupCnamHandler,
  postLookupFormatHandler,
  postLookupHlrHandler,
  postLookupMnpHandler,
} from '../routes'

export const lookupHandler = new Hono()
  .post(
    '/lookup',
    postLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/cnam',
    postLookupCnamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/format',
    postLookupFormatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/hlr',
    postLookupHlrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/mnp',
    postLookupMnpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
