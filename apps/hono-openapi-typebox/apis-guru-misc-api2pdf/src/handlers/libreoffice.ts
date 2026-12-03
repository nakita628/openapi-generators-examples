import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  LibreOfficeConvertRequestSchema,
} from '../components'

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

export const libreofficeHandler = new Hono().post(
  '/libreoffice/convert',
  describeRoute({
    description:
      'Convert an office document (Word, Excel, Powerpoint) or an image (jpg, gif, png) to a PDF using LibreOffice on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
    operationId: 'libreConvertPost',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSuccessSchema)) },
        },
        description: 'A JSON object containing the url to the PDF and other meta data',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseFailureSchema)) },
        },
        description: 'Failed to generate PDF',
      },
    },
    summary: 'Convert office document or image to PDF',
    tags: ['LibreOffice'],
  }),
  validator('json', toStandardSchemaV1(LibreOfficeConvertRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
