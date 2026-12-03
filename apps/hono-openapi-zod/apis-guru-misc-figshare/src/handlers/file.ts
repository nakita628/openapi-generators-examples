import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const fileHandler = new Hono().get(
  '/file/download/:file_id',
  describeRoute({
    description: 'Starts the download of a file',
    operationId: 'file_download',
    responses: { '200': { description: 'OK' }, '500': { description: 'Internal Server Error' } },
    security: [],
    summary: 'Public File Download',
    tags: ['other'],
  }),
  validator('param', z.object({ file_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  (c) => { throw new Error('Not implemented') },
)
