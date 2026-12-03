import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FileRequestCopyRequestSchema, FileRequestUpdateRequestSchema } from '../components'

export const fileRequestsHandler = new Hono()
  .get(
    '/file_requests/:file_request_id',
    sValidator('param', v.object({ file_request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/file_requests/:file_request_id',
    sValidator('param', v.object({ file_request_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    sValidator('json', FileRequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file_requests/:file_request_id',
    sValidator('param', v.object({ file_request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_requests/:file_request_id/copy',
    sValidator('param', v.object({ file_request_id: v.string() })),
    sValidator('json', FileRequestCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
