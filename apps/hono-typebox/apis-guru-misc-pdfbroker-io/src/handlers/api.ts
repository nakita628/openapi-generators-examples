import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  FoRequestDtoSchema,
  FoTransformRequestDtoSchema,
  PdfConcatenationRequestDtoSchema,
  PdfToImageRequestDtoSchema,
  PdfWriteStringRequestDtoSchema,
  WkHtmlToPdfRequestDtoSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/pdf', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pdf/pdfconcat',
    tbValidator('json', PdfConcatenationRequestDtoSchema),
    tbValidator(
      'form',
      Type.Object({
        pdfdocument1: Type.Optional(
          Type.String({ description: 'Add pdf files to be concatenated into single file' }),
        ),
        pdfdocument2: Type.Optional(
          Type.String({ description: 'You can add more than two files in the same request' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdftoimage',
    tbValidator('json', PdfToImageRequestDtoSchema),
    tbValidator(
      'form',
      Type.Object({
        options: Type.Optional(
          Type.String({
            description:
              'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
          }),
        ),
        pdfdocument: Type.Optional(
          Type.String({
            description:
              'An entry named pdfdocument is required in the multipart/form-data request',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdfwritestring',
    tbValidator('json', PdfWriteStringRequestDtoSchema),
    tbValidator(
      'form',
      Type.Object({
        fontfile: Type.Optional(
          Type.String({
            description: 'Optional entry to attach your own TrueType font file to style string',
          }),
        ),
        options: Type.Optional(
          Type.String({
            description:
              'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
          }),
        ),
        pdfdocument: Type.Optional(
          Type.String({
            description:
              'An entry named pdfdocument is required in the multipart/form-data request',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/pdf/wkhtmltopdf', tbValidator('json', WkHtmlToPdfRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pdf/xslfo',
    tbValidator('json', FoRequestDtoSchema),
    tbValidator(
      'form',
      Type.Object({
        fodocument: Type.Optional(
          Type.String({
            description: 'An entry named fodocument is required in the multipart/form-data request',
          }),
        ),
        metadata: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Add pdf document metadata like title, author, subject and keywords',
            }),
            Type.Null(),
          ]),
        ),
        resources: Type.Optional(
          Type.String({
            description:
              'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/xslfowithtransform',
    tbValidator('json', FoTransformRequestDtoSchema),
    tbValidator(
      'form',
      Type.Object({
        fodocument: Type.Optional(
          Type.String({
            description:
              'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
          }),
        ),
        resources: Type.Optional(
          Type.String({
            description:
              'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
          }),
        ),
        xmldatadocument: Type.Optional(
          Type.String({
            description:
              'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
