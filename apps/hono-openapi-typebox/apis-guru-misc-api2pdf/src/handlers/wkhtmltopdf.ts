import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  WkHtmlToPdfHtmlToPdfRequestSchema,
  WkHtmlToPdfUrlToPdfRequestSchema,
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

export const wkhtmltopdfHandler = new Hono()
  .post(
    '/wkhtmltopdf/html',
    describeRoute({
      description:
        'Convert HTML to a PDF using WkHtmlToPdf on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'wkhtmltopdfFromHtmlPost',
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
      summary: 'Convert raw HTML to PDF',
      tags: ['wkhtmltopdf'],
    }),
    validator('json', toStandardSchemaV1(WkHtmlToPdfHtmlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wkhtmltopdf/url',
    describeRoute({
      description:
        'Convert a URL or Web Page to PDF using WkHtmlToPdf on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/wkhtmltopdf/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
      operationId: 'wkhtmltopdfFromUrlGET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSuccessSchema)) },
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'A PDF file or a JSON object depending on the `output` query parameter',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseFailureSchema)) },
          },
          description: 'Failed to generate PDF',
        },
      },
      security: [{ QueryApiKey: [] }],
      summary: 'Convert URL to PDF',
      tags: ['wkhtmltopdf'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ url: Type.String(), output: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wkhtmltopdf/url',
    describeRoute({
      description:
        'Convert a URL or Web Page to PDF using WkHtmlToPdf on AWS Lambda..\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'wkhtmltopdfFromUrlPost',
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
      summary: 'Convert URL to PDF',
      tags: ['wkhtmltopdf'],
    }),
    validator('json', toStandardSchemaV1(WkHtmlToPdfUrlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
