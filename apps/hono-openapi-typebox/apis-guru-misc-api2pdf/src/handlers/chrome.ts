import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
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

export const chromeHandler = new Hono()
  .post(
    '/chrome/html',
    describeRoute({
      description:
        'Convert HTML to a PDF using Headless Chrome on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'chromeFromHtmlPost',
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
      tags: ['Headless Chrome'],
    }),
    validator('json', toStandardSchemaV1(ChromeHtmlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chrome/url',
    describeRoute({
      description:
        'Convert a URL or Web Page to PDF using Headless Chrome on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/chrome/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
      operationId: 'chromeFromUrlGET',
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
      tags: ['Headless Chrome'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ url: Type.String(), output: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chrome/url',
    describeRoute({
      description:
        'Convert a URL or Web Page to PDF using Headless Chrome on AWS Lambda..\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'chromeFromUrlPost',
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
      tags: ['Headless Chrome'],
    }),
    validator('json', toStandardSchemaV1(ChromeUrlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
