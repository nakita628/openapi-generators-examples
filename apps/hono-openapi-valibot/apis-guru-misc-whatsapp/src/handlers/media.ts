import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UploadMediaResponseSchema } from '../components'

export const mediaHandler = new Hono()
  .post(
    '/media',
    describeRoute({
      deprecated: false,
      operationId: 'UploadMedia',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UploadMediaResponseSchema) } },
          description: '',
        },
      },
      summary: 'Upload-Media',
      tags: ['Media'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:MediaId',
    describeRoute({
      deprecated: false,
      operationId: 'DownloadMedia',
      responses: { '200': { content: { 'application/json': {} }, description: '' } },
      summary: 'Download-Media',
      tags: ['Media'],
    }),
    validator('param', v.object({ MediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:MediaId',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteMedia',
      responses: { '200': { description: '' } },
      summary: 'Delete-Media',
      tags: ['Media'],
    }),
    validator('param', v.object({ MediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
