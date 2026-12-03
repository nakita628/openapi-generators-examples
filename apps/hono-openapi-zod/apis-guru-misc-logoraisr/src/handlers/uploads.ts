import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileResponseSchema } from '../components'

export const uploadsHandler = new Hono().post(
  '/uploads/',
  describeRoute({
    description: 'This POST-Method uploads a new file on the server.',
    operationId: 'uploads_create',
    responses: {
      '201': {
        content: { 'application/json': { schema: resolver(FileResponseSchema) } },
        description: '',
      },
      '400': { description: 'BAD REQUEST' },
    },
    summary: 'Upload a new image',
    tags: ['uploads'],
  }),
  validator(
    'form',
    z.object({
      file: z
        .file()
        .meta({
          description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
