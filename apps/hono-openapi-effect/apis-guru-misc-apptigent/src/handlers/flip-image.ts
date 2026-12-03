import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  describeRoute({
    description: 'Flip an image (horizontal or vertical)',
    operationId: 'FlipImage',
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
    summary: 'Files - Flip Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
        orientation: Schema.Literals(['Horizontal', 'Vertical'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('Horizontal')))
          .annotate({ description: 'Horizontal or Vertical' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
