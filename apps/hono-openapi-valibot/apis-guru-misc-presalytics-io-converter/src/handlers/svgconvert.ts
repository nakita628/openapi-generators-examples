import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  describeRoute({
    operationId: 'svgconvert',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ blob_name: v.string(), blob_url: v.string() }))),
          },
        },
        description: 'Url of svg file',
      },
      '400': { description: 'Bad Request.' },
      '415': { description: 'Invalid file type' },
    },
    summary: 'converts pptx file to svg image',
  }),
  validator('form', v.partial(v.object({ file: v.file() }))),
  (c) => { throw new Error('Not implemented') },
)
