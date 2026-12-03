import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FileRequestCopyRequestSchema, FileRequestUpdateRequestSchema } from '../components'

export const fileRequestsHandler = new Hono()
  .get(
    '/file_requests/:file_request_id',
    tbValidator('param', Type.Object({ file_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/file_requests/:file_request_id',
    tbValidator('param', Type.Object({ file_request_id: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator('json', FileRequestUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file_requests/:file_request_id',
    tbValidator('param', Type.Object({ file_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_requests/:file_request_id/copy',
    tbValidator('param', Type.Object({ file_request_id: Type.String() })),
    tbValidator('json', FileRequestCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
