import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'pdfdocument1?': type('File').describe('Add pdf files to be concatenated into single file'),
        'pdfdocument2?': type('File').describe(
          'You can add more than two files in the same request',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdftoimage',
    sValidator('json', PdfToImageRequestDtoSchema),
    sValidator(
      'form',
      type({
        'options?': type('string').describe(
          'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
        ),
        'pdfdocument?': type('File').describe(
          'An entry named pdfdocument is required in the multipart/form-data request',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdfwritestring',
    sValidator('json', PdfWriteStringRequestDtoSchema),
    sValidator(
      'form',
      type({
        'fontfile?': type('File').describe(
          'Optional entry to attach your own TrueType font file to style string',
        ),
        'options?': type('string').describe(
          'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
        ),
        'pdfdocument?': type('File').describe(
          'An entry named pdfdocument is required in the multipart/form-data request',
        ),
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
      type({
        'fodocument?': type('File').describe(
          'An entry named fodocument is required in the multipart/form-data request',
        ),
        'metadata?': type('string | null').describe(
          'Add pdf document metadata like title, author, subject and keywords',
        ),
        'resources?': type('File').describe(
          'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/xslfowithtransform',
    sValidator('json', FoTransformRequestDtoSchema),
    sValidator(
      'form',
      type({
        'fodocument?': type('File').describe(
          'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
        ),
        'resources?': type('File').describe(
          'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
        ),
        'xmldatadocument?': type('File').describe(
          'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
