import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  LibreOfficeConvertRequestSchema,
} from '../components'

export const libreofficeHandler = new Hono().post(
  '/libreoffice/convert',
  describeRoute({
    description:
      'Convert an office document (Word, Excel, Powerpoint) or an image (jpg, gif, png) to a PDF using LibreOffice on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
    operationId: 'libreConvertPost',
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
    summary: 'Convert office document or image to PDF',
    tags: ['LibreOffice'],
  }),
  validator('json', Schema.toStandardSchemaV1(LibreOfficeConvertRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
