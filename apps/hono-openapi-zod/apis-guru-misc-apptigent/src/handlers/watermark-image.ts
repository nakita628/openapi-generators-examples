import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const watermarkImageHandler = new Hono().post(
  '/WatermarkImage',
  describeRoute({
    description: 'Add watermark text to an image',
    operationId: 'WatermarkImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(z.file()) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Watermark Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    z.object({
      color: z.string().default('000000').meta({ description: 'Text color hex value' }),
      file: z.file().meta({ description: 'Source image file' }),
      font: z
        .enum([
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
        .default('Arial')
        .meta({ description: 'Text font' }),
      horizontal: z
        .enum(['Left', 'Center', 'Right'])
        .default('Center')
        .meta({ description: 'Horizontal alignment' }),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Font size (points)' }),
      text: z.string().meta({ description: 'Watermark text' }),
      vertical: z
        .enum(['Top', 'Center', 'Bottom'])
        .default('Center')
        .meta({ description: 'Vertical alignment' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
