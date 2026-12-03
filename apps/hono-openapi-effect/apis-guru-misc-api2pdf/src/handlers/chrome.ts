import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSuccessSchema)),
            },
          },
          description: 'A JSON object containing the url to the PDF and other meta data',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseFailureSchema)),
            },
          },
          description: 'Failed to generate PDF',
        },
      },
      summary: 'Convert raw HTML to PDF',
      tags: ['Headless Chrome'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChromeHtmlToPdfRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSuccessSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A PDF file or a JSON object depending on the `output` query parameter',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseFailureSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, output: Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSuccessSchema)),
            },
          },
          description: 'A JSON object containing the url to the PDF and other meta data',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseFailureSchema)),
            },
          },
          description: 'Failed to generate PDF',
        },
      },
      summary: 'Convert URL to PDF',
      tags: ['Headless Chrome'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChromeUrlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
