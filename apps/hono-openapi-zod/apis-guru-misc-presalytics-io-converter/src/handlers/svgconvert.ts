import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  describeRoute({
    operationId: 'svgconvert',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                blob_name: z.string().exactOptional(),
                blob_url: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'Url of svg file',
      },
      '400': { description: 'Bad Request.' },
      '415': { description: 'Invalid file type' },
    },
    summary: 'converts pptx file to svg image',
  }),
  validator('form', z.object({ file: z.file().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
