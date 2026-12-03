import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FileRequestCopyRequestSchema, FileRequestUpdateRequestSchema } from '../components'

export const fileRequestsHandler = new Hono()
  .get(
    '/file_requests/:file_request_id',
    sValidator('param', z.object({ file_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/file_requests/:file_request_id',
    sValidator('param', z.object({ file_request_id: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator('json', FileRequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file_requests/:file_request_id',
    sValidator('param', z.object({ file_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_requests/:file_request_id/copy',
    sValidator('param', z.object({ file_request_id: z.string() })),
    sValidator('json', FileRequestCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
