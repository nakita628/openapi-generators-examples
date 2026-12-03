import { Elysia } from 'elysia'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  WkHtmlToPdfAdvancedOptionsSchema,
  WkHtmlToPdfHtmlToPdfRequestSchema,
  WkHtmlToPdfUrlToPdfRequestSchema,
} from '../../components/schemas'
import { WkhtmltopdfModel } from './model'

export const wkhtmltopdf = new Elysia()
  .model({
    ApiResponseFailure: ApiResponseFailureSchema,
    ApiResponseSuccess: ApiResponseSuccessSchema,
    WkHtmlToPdfAdvancedOptions: WkHtmlToPdfAdvancedOptionsSchema,
    WkHtmlToPdfHtmlToPdfRequest: WkHtmlToPdfHtmlToPdfRequestSchema,
    WkHtmlToPdfUrlToPdfRequest: WkHtmlToPdfUrlToPdfRequestSchema,
  })
  .post('/wkhtmltopdf/html', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WkHtmlToPdfHtmlToPdfRequest',
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['wkhtmltopdf'],
      summary: 'Convert raw HTML to PDF',
      description:
        'Convert HTML to a PDF using WkHtmlToPdf on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'wkhtmltopdfFromHtmlPost',
    },
  })
  .get('/wkhtmltopdf/url', ({ query }) => { throw new Error('Not implemented') }, {
    query: WkhtmltopdfModel.wkhtmltopdfFromUrlGETQuery,
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['wkhtmltopdf'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using WkHtmlToPdf on AWS Lambda. This GET request is for convenience and does not support advanced options. Use the POST request for more flexibility.\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/wkhtmltopdf/url?url={UrlToConvert}&apikey={YourApiKey} ``` ',
      operationId: 'wkhtmltopdfFromUrlGET',
      security: [{ QueryApiKey: [] }],
    },
  })
  .post('/wkhtmltopdf/url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WkHtmlToPdfUrlToPdfRequest',
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['wkhtmltopdf'],
      summary: 'Convert URL to PDF',
      description:
        'Convert a URL or Web Page to PDF using WkHtmlToPdf on AWS Lambda..\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'wkhtmltopdfFromUrlPost',
    },
  })
