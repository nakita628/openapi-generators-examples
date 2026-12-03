import { Elysia } from 'elysia'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  ChromeAdvancedOptionsSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
} from '../../components/schemas'
import { ChromeModel } from './model'

export const chrome = new Elysia()
  .model({
    ApiResponseFailure: ApiResponseFailureSchema,
    ApiResponseSuccess: ApiResponseSuccessSchema,
    ChromeAdvancedOptions: ChromeAdvancedOptionsSchema,
    ChromeHtmlToPdfRequest: ChromeHtmlToPdfRequestSchema,
    ChromeUrlToPdfRequest: ChromeUrlToPdfRequestSchema,
  })
  .post('/chrome/html', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChromeHtmlToPdfRequest',
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['Headless Chrome'],
      summary: 'Convert raw HTML to PDF',
      description:
        'Convert HTML to a PDF using Headless Chrome on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'chromeFromHtmlPost',
    },
  })
  .get('/chrome/url', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChromeModel.chromeFromUrlGETQuery,
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['Headless Chrome'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using Headless Chrome on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/chrome/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
      operationId: 'chromeFromUrlGET',
      security: [{ QueryApiKey: [] }],
    },
  })
  .post('/chrome/url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChromeUrlToPdfRequest',
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['Headless Chrome'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using Headless Chrome on AWS Lambda..\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'chromeFromUrlPost',
    },
  })
