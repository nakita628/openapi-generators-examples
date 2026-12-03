import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  describeRoute({
    operationId: 'svgconvert',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'blob_name?': 'string', 'blob_url?': 'string' })),
          },
        },
        description: 'Url of svg file',
      },
      '400': { description: 'Bad Request.' },
      '415': { description: 'Invalid file type' },
    },
    summary: 'converts pptx file to svg image',
  }),
  validator('form', type({ 'file?': 'File' })),
  (c) => { throw new Error('Not implemented') },
)
