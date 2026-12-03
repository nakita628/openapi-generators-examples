import { Elysia, t } from 'elysia'
import {
  ColorDtoSchema,
  ErrorResponseDtoSchema,
  FoRequestDtoSchema,
  FoTransformRequestDtoSchema,
  FontDtoSchema,
  FontStyleSchema,
  ImageResponseDtoSchema,
  PdfConcatenationRequestDtoSchema,
  PdfMetadataDtoSchema,
  PdfResponseDtoSchema,
  PdfToImageOptionsSchema,
  PdfToImageRequestDtoSchema,
  PdfWriteStringOptionsSchema,
  PdfWriteStringRequestDtoSchema,
  WkHtmlToPdfRequestDtoSchema,
  XOriginPointSchema,
  YOriginPointSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ColorDto: ColorDtoSchema,
    ErrorResponseDto: ErrorResponseDtoSchema,
    FoRequestDto: FoRequestDtoSchema,
    FoTransformRequestDto: FoTransformRequestDtoSchema,
    FontDto: FontDtoSchema,
    FontStyle: FontStyleSchema,
    ImageResponseDto: ImageResponseDtoSchema,
    PdfConcatenationRequestDto: PdfConcatenationRequestDtoSchema,
    PdfMetadataDto: PdfMetadataDtoSchema,
    PdfResponseDto: PdfResponseDtoSchema,
    PdfToImageOptions: PdfToImageOptionsSchema,
    PdfToImageRequestDto: PdfToImageRequestDtoSchema,
    PdfWriteStringOptions: PdfWriteStringOptionsSchema,
    PdfWriteStringRequestDto: PdfWriteStringRequestDtoSchema,
    WkHtmlToPdfRequestDto: WkHtmlToPdfRequestDtoSchema,
    XOriginPoint: XOriginPointSchema,
    YOriginPoint: YOriginPointSchema,
  })
  .get('/api/pdf', () => { throw new Error('Not implemented') }, {
    response: { 400: 'ErrorResponseDto', 415: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Pdf'],
      summary: 'Basic method to verify api is up and running',
      operationId: 'getApiPdf',
    },
  })
  .post('/api/pdf/pdfconcat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PdfConcatenationRequestDto',
    response: { 200: 'PdfResponseDto', 400: 'ErrorResponseDto', 415: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Pdf'],
      summary: 'Concatenate multiple pdf files into single pdf file..',
      operationId: 'postApiPdfPdfconcat',
    },
  })
  .post('/api/pdf/pdftoimage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PdfToImageRequestDto',
    response: { 200: 'ImageResponseDto', 400: 'ErrorResponseDto', 415: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Pdf'],
      summary: 'Generate an image of to provided pdf file',
      operationId: 'postApiPdfPdftoimage',
    },
  })
  .post('/api/pdf/pdfwritestring', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PdfWriteStringRequestDto',
    response: { 200: 'PdfResponseDto', 400: 'ErrorResponseDto', 415: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Pdf'],
      summary: 'Write text on a page in a pdf document.',
      operationId: 'postApiPdfPdfwritestring',
    },
  })
  .post('/api/pdf/wkhtmltopdf', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WkHtmlToPdfRequestDto',
    response: { 200: 'PdfResponseDto', 400: 'ErrorResponseDto', 415: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Pdf'],
      summary: 'Generate pdf file from url using the excellent tool wkhtmltopdf.',
      operationId: 'postApiPdfWkhtmltopdf',
    },
  })
  .post('/api/pdf/xslfo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FoRequestDto',
    response: { 200: 'PdfResponseDto', 400: 'ErrorResponseDto', 415: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Pdf'],
      summary: 'Create pdf-file from complete XSL-FO document.',
      operationId: 'postApiPdfXslfo',
    },
  })
  .post('/api/pdf/xslfowithtransform', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FoTransformRequestDto',
    response: { 200: 'PdfResponseDto', 400: 'ErrorResponseDto', 415: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Pdf'],
      summary: 'Create pdf-file from transforming xml document with Xsl-Fo transform document.',
      operationId: 'postApiPdfXslfowithtransform',
    },
  })
