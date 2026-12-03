import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PreviewResponseSchema } from '../components'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  describeRoute({
    description:
      'This GET-Method returns the URL where the preview image of uploaded file can downloaded from.',
    operationId: 'previews_read',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PreviewResponseSchema) } },
        description: '',
      },
      '400': { description: 'BAD REQUEST' },
      '403': { description: 'FORBIDDEN' },
    },
    summary: 'Get preview image of uploaded file',
    tags: ['previews'],
  }),
  validator('param', z.object({ file_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
