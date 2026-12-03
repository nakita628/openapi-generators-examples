import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  describeRoute({
    operationId: 'svgconvert',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  blob_name: Schema.optionalKey(Schema.String),
                  blob_url: Schema.optionalKey(Schema.String),
                }),
              ),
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
  validator(
    'form',
    Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
