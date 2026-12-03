import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          pdfdocument1: v.pipe(
            v.file(),
            v.description('Add pdf files to be concatenated into single file'),
          ),
          pdfdocument2: v.pipe(
            v.file(),
            v.description('You can add more than two files in the same request'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdftoimage',
    sValidator('json', PdfToImageRequestDtoSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          options: v.pipe(
            v.string(),
            v.description(
              'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
            ),
          ),
          pdfdocument: v.pipe(
            v.file(),
            v.description(
              'An entry named pdfdocument is required in the multipart/form-data request',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdfwritestring',
    sValidator('json', PdfWriteStringRequestDtoSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          fontfile: v.pipe(
            v.file(),
            v.description('Optional entry to attach your own TrueType font file to style string'),
          ),
          options: v.pipe(
            v.string(),
            v.description(
              'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
            ),
          ),
          pdfdocument: v.pipe(
            v.file(),
            v.description(
              'An entry named pdfdocument is required in the multipart/form-data request',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/pdf/wkhtmltopdf', sValidator('json', WkHtmlToPdfRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pdf/xslfo',
    sValidator('json', FoRequestDtoSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          fodocument: v.pipe(
            v.file(),
            v.description(
              'An entry named fodocument is required in the multipart/form-data request',
            ),
          ),
          metadata: v.pipe(
            v.nullable(v.string()),
            v.description('Add pdf document metadata like title, author, subject and keywords'),
          ),
          resources: v.pipe(
            v.file(),
            v.description(
              'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/xslfowithtransform',
    sValidator('json', FoTransformRequestDtoSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          fodocument: v.pipe(
            v.file(),
            v.description(
              'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
            ),
          ),
          resources: v.pipe(
            v.file(),
            v.description(
              'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
            ),
          ),
          xmldatadocument: v.pipe(
            v.file(),
            v.description(
              'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
