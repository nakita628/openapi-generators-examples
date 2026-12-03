import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { OutputStringSchema } from '../components'

export const watermarkImageHandler = new Hono().post(
  '/WatermarkImage',
  describeRoute({
    description: 'Add watermark text to an image',
    operationId: 'WatermarkImage',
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
    summary: 'Files - Watermark Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        color: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('000000')),
        ).annotate({ description: 'Text color hex value' }),
        file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
        font: Schema.Literals([
          'Arial',
          'Arial Black',
          'Arial Narrow',
          'Book Antiqua',
          'Britannic Bold',
          'Brush Script MT',
          'Calisto MT',
          'Century Gothic',
          'Century Schoolbook',
          'Colonna MT',
          'Comic Sans MS',
          'Cooper Black',
          'Copperplate Gothic Bold',
          'Copperplate Gothic Light',
          'Courier New',
          'Edwardian Script ITC',
          'Engravers MT',
          'Franklin Gothic Demi',
          'Franklin Gothic Heavy',
          'Franklin Gothic Medium',
          'Garamond',
          'Georgia',
          'Gill Sans MT',
          'Gill Sans MT Condensed',
          'Gill Sans Ultra Bold',
          'Gill Sans Ultra Bold Condensed',
          'Goudy Old Style',
          'Haettenschweiler',
          'Holidays MT',
          'Impact',
          'Lucida Calligraphy',
          'Lucida Console',
          'Lucida Handwriting',
          'Lucida Sans Typewriter',
          'Lucida Sans Unicode',
          'Marlett',
          'Microsoft Sans Serif',
          'MS Outlook',
          'Palace Script MT',
          'Palatino Linotype',
          'Papyrus',
          'Playbill',
          'Rockwell',
          'Rockwell Condensed',
          'Rockwell Extra Bold',
          'Script MT Bold',
          'Stencil',
          'Symbol',
          'Tahoma',
          'Times New Roman',
          'Trebuchet MS',
          'Verdana',
          'Vivaldi',
          'Webdings',
          'Wingdings 1',
          'Wingdings 2',
          'Wingdings 3',
        ])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('Arial')))
          .annotate({ description: 'Text font' }),
        horizontal: Schema.Literals(['Left', 'Center', 'Right'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('Center')))
          .annotate({ description: 'Horizontal alignment' }),
        size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Font size (points)' }),
        text: Schema.String.annotate({ description: 'Watermark text' }),
        vertical: Schema.Literals(['Top', 'Center', 'Bottom'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('Center')))
          .annotate({ description: 'Vertical alignment' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
