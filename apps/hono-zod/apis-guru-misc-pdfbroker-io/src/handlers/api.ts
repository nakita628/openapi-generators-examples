import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('json', PdfConcatenationRequestDtoSchema),
    sValidator(
      'form',
      z.object({
        pdfdocument1: z
          .file()
          .meta({ description: 'Add pdf files to be concatenated into single file' })
          .exactOptional(),
        pdfdocument2: z
          .file()
          .meta({ description: 'You can add more than two files in the same request' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdftoimage',
    sValidator('json', PdfToImageRequestDtoSchema),
    sValidator(
      'form',
      z.object({
        options: z
          .string()
          .meta({
            description:
              'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
          })
          .exactOptional(),
        pdfdocument: z
          .file()
          .meta({
            description:
              'An entry named pdfdocument is required in the multipart/form-data request',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdfwritestring',
    sValidator('json', PdfWriteStringRequestDtoSchema),
    sValidator(
      'form',
      z.object({
        fontfile: z
          .file()
          .meta({
            description: 'Optional entry to attach your own TrueType font file to style string',
          })
          .exactOptional(),
        options: z
          .string()
          .meta({
            description:
              'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
          })
          .exactOptional(),
        pdfdocument: z
          .file()
          .meta({
            description:
              'An entry named pdfdocument is required in the multipart/form-data request',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/pdf/wkhtmltopdf', sValidator('json', WkHtmlToPdfRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pdf/xslfo',
    sValidator('json', FoRequestDtoSchema),
    sValidator(
      'form',
      z.object({
        fodocument: z
          .file()
          .meta({
            description: 'An entry named fodocument is required in the multipart/form-data request',
          })
          .exactOptional(),
        metadata: z
          .string()
          .nullable()
          .meta({
            description: 'Add pdf document metadata like title, author, subject and keywords',
          })
          .exactOptional(),
        resources: z
          .file()
          .meta({
            description:
              'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/xslfowithtransform',
    sValidator('json', FoTransformRequestDtoSchema),
    sValidator(
      'form',
      z.object({
        fodocument: z
          .file()
          .meta({
            description:
              'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
          })
          .exactOptional(),
        resources: z
          .file()
          .meta({
            description:
              'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
          })
          .exactOptional(),
        xmldatadocument: z
          .file()
          .meta({
            description:
              'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
