import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const watermarkImageHandler = new Hono().post(
  '/WatermarkImage',
  describeRoute({
    description: 'Add watermark text to an image',
    operationId: 'WatermarkImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(type('File')) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Watermark Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    type({
      color: type('string').describe('Text color hex value'),
      file: type('File').describe('Source image file'),
      font: type
        .enumerated(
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
        )
        .describe('Text font'),
      horizontal: type("'Left' | 'Center' | 'Right'").describe('Horizontal alignment'),
      size: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Font size (points)'),
      text: type('string').describe('Watermark text'),
      vertical: type("'Top' | 'Center' | 'Bottom'").describe('Vertical alignment'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
