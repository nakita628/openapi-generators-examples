import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PreviewResponseSchema } from '../components'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  describeRoute({
    description:
      'This GET-Method returns the URL where the preview image of uploaded file can downloaded from.',
    operationId: 'previews_read',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PreviewResponseSchema)),
          },
        },
        description: '',
      },
      '400': { description: 'BAD REQUEST' },
      '403': { description: 'FORBIDDEN' },
    },
    summary: 'Get preview image of uploaded file',
    tags: ['previews'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
