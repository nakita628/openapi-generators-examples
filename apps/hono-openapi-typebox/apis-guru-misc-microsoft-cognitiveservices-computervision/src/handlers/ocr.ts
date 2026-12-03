import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComputerVisionErrorSchema, ImageUrlSchema, OcrResultSchema } from '../components'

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

export const ocrHandler = new Hono().post(
  '/ocr',
  describeRoute({
    description:
      'Optical Character Recognition (OCR) detects text in an image and extracts the recognized characters into a machine-usable character stream.\r\nUpon success, the OCR results will be returned.\r\nUpon failure, the error code together with an error message will be returned. The error code can be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, NotSupportedImage, NotSupportedLanguage, or InternalServerError.',
    operationId: 'RecognizePrintedText',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful RecognizePrintedText request': {
                $ref: '#/components/examples/Successful_RecognizePrintedText_request',
              },
            },
            schema: resolver(toStandardSchemaV1(OcrResultSchema)),
          },
        },
        description:
          'The OCR results in the hierarchy of region/line/word. The results include text, bounding box for regions, lines and words. The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
        },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        detectOrientation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        language: Type.Optional(
          Type.Union(
            [
              Type.Literal('unk'),
              Type.Literal('zh-Hans'),
              Type.Literal('zh-Hant'),
              Type.Literal('cs'),
              Type.Literal('da'),
              Type.Literal('nl'),
              Type.Literal('en'),
              Type.Literal('fi'),
              Type.Literal('fr'),
              Type.Literal('de'),
              Type.Literal('el'),
              Type.Literal('hu'),
              Type.Literal('it'),
              Type.Literal('ja'),
              Type.Literal('ko'),
              Type.Literal('nb'),
              Type.Literal('pl'),
              Type.Literal('pt'),
              Type.Literal('ru'),
              Type.Literal('es'),
              Type.Literal('sv'),
              Type.Literal('tr'),
              Type.Literal('ar'),
              Type.Literal('ro'),
              Type.Literal('sr-Cyrl'),
              Type.Literal('sr-Latn'),
              Type.Literal('sk'),
            ],
            { default: 'unk' },
          ),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
