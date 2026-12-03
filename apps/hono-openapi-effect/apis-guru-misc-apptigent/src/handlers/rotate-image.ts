import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  describeRoute({
    description: 'Rotate an image by specified number of degrees',
    operationId: 'RotateImage',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) } },
        description: 'ERROR',
      },
    },
    summary: 'Files - Rotate Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        degrees: Schema.String.annotate({ description: 'Number of degrees' }),
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
