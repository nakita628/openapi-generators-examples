import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FileRequestCopyRequestSchema, FileRequestUpdateRequestSchema } from '../components'

export const fileRequestsHandler = new Hono()
  .get(
    '/file_requests/:file_request_id',
    sValidator('param', type({ file_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/file_requests/:file_request_id',
    sValidator('param', type({ file_request_id: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    sValidator('json', FileRequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file_requests/:file_request_id',
    sValidator('param', type({ file_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_requests/:file_request_id/copy',
    sValidator('param', type({ file_request_id: 'string' })),
    sValidator('json', FileRequestCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
