import { Hono } from 'hono'
import {
  getApiPdfHandler,
  postApiPdfPdfconcatHandler,
  postApiPdfPdftoimageHandler,
  postApiPdfPdfwritestringHandler,
  postApiPdfWkhtmltopdfHandler,
  postApiPdfXslfoHandler,
  postApiPdfXslfowithtransformHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/pdf',
    getApiPdfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pdf/pdfconcat',
    postApiPdfPdfconcatHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pdf/pdftoimage',
    postApiPdfPdftoimageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pdf/pdfwritestring',
    postApiPdfPdfwritestringHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pdf/wkhtmltopdf',
    postApiPdfWkhtmltopdfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pdf/xslfo',
    postApiPdfXslfoHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pdf/xslfowithtransform',
    postApiPdfXslfowithtransformHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
