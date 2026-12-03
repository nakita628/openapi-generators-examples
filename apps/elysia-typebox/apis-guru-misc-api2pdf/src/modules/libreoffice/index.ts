import { Elysia } from 'elysia'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  LibreOfficeConvertRequestSchema,
} from '../../components/schemas'
import { LibreofficeModel } from './model'

export const libreoffice = new Elysia()
  .model({
    ApiResponseFailure: ApiResponseFailureSchema,
    ApiResponseSuccess: ApiResponseSuccessSchema,
    LibreOfficeConvertRequest: LibreOfficeConvertRequestSchema,
  })
  .post('/libreoffice/convert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LibreOfficeConvertRequest',
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['LibreOffice'],
      summary: 'Convert office document or image to PDF',
      description:
        'Convert an office document (Word, Excel, Powerpoint) or an image (jpg, gif, png) to a PDF using LibreOffice on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'libreConvertPost',
    },
  })
