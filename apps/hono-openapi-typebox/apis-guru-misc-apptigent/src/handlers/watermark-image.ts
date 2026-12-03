import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OutputStringSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const watermarkImageHandler = new Hono().post(
  '/WatermarkImage',
  describeRoute({
    description: 'Add watermark text to an image',
    operationId: 'WatermarkImage',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) } },
        description: 'ERROR',
      },
    },
    summary: 'Files - Watermark Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        color: Type.Optional(
          Type.String({ description: 'Text color hex value', default: '000000' }),
        ),
        file: Type.String({ description: 'Source image file' }),
        font: Type.Optional(
          Type.Union(
            [
              Type.Literal('Arial'),
              Type.Literal('Arial Black'),
              Type.Literal('Arial Narrow'),
              Type.Literal('Book Antiqua'),
              Type.Literal('Britannic Bold'),
              Type.Literal('Brush Script MT'),
              Type.Literal('Calisto MT'),
              Type.Literal('Century Gothic'),
              Type.Literal('Century Schoolbook'),
              Type.Literal('Colonna MT'),
              Type.Literal('Comic Sans MS'),
              Type.Literal('Cooper Black'),
              Type.Literal('Copperplate Gothic Bold'),
              Type.Literal('Copperplate Gothic Light'),
              Type.Literal('Courier New'),
              Type.Literal('Edwardian Script ITC'),
              Type.Literal('Engravers MT'),
              Type.Literal('Franklin Gothic Demi'),
              Type.Literal('Franklin Gothic Heavy'),
              Type.Literal('Franklin Gothic Medium'),
              Type.Literal('Garamond'),
              Type.Literal('Georgia'),
              Type.Literal('Gill Sans MT'),
              Type.Literal('Gill Sans MT Condensed'),
              Type.Literal('Gill Sans Ultra Bold'),
              Type.Literal('Gill Sans Ultra Bold Condensed'),
              Type.Literal('Goudy Old Style'),
              Type.Literal('Haettenschweiler'),
              Type.Literal('Holidays MT'),
              Type.Literal('Impact'),
              Type.Literal('Lucida Calligraphy'),
              Type.Literal('Lucida Console'),
              Type.Literal('Lucida Handwriting'),
              Type.Literal('Lucida Sans Typewriter'),
              Type.Literal('Lucida Sans Unicode'),
              Type.Literal('Marlett'),
              Type.Literal('Microsoft Sans Serif'),
              Type.Literal('MS Outlook'),
              Type.Literal('Palace Script MT'),
              Type.Literal('Palatino Linotype'),
              Type.Literal('Papyrus'),
              Type.Literal('Playbill'),
              Type.Literal('Rockwell'),
              Type.Literal('Rockwell Condensed'),
              Type.Literal('Rockwell Extra Bold'),
              Type.Literal('Script MT Bold'),
              Type.Literal('Stencil'),
              Type.Literal('Symbol'),
              Type.Literal('Tahoma'),
              Type.Literal('Times New Roman'),
              Type.Literal('Trebuchet MS'),
              Type.Literal('Verdana'),
              Type.Literal('Vivaldi'),
              Type.Literal('Webdings'),
              Type.Literal('Wingdings 1'),
              Type.Literal('Wingdings 2'),
              Type.Literal('Wingdings 3'),
            ],
            { description: 'Text font', default: 'Arial' },
          ),
        ),
        horizontal: Type.Optional(
          Type.Union([Type.Literal('Left'), Type.Literal('Center'), Type.Literal('Right')], {
            description: 'Horizontal alignment',
            default: 'Center',
          }),
        ),
        size: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        text: Type.String({ description: 'Watermark text' }),
        vertical: Type.Optional(
          Type.Union([Type.Literal('Top'), Type.Literal('Center'), Type.Literal('Bottom')], {
            description: 'Vertical alignment',
            default: 'Center',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
