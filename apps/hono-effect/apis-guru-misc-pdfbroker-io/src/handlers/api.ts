import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(PdfConcatenationRequestDtoSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pdfdocument1: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Add pdf files to be concatenated into single file',
            }),
          ),
          pdfdocument2: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'You can add more than two files in the same request',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdftoimage',
    sValidator('json', Schema.toStandardSchemaV1(PdfToImageRequestDtoSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          options: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'After pdfdocument is added, add an entry named options with your PdfToImageOptions object serialized as JSON.',
            }),
          ),
          pdfdocument: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An entry named pdfdocument is required in the multipart/form-data request',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdfwritestring',
    sValidator('json', Schema.toStandardSchemaV1(PdfWriteStringRequestDtoSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fontfile: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Optional entry to attach your own TrueType font file to style string',
            }),
          ),
          options: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'After pdfdocument is added, add an entry named options with your PdfWriteStringOptions object serialized as JSON.',
            }),
          ),
          pdfdocument: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An entry named pdfdocument is required in the multipart/form-data request',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/wkhtmltopdf',
    sValidator('json', Schema.toStandardSchemaV1(WkHtmlToPdfRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/xslfo',
    sValidator('json', Schema.toStandardSchemaV1(FoRequestDtoSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fodocument: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An entry named fodocument is required in the multipart/form-data request',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Add pdf document metadata like title, author, subject and keywords',
            }),
          ),
          resources: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'After fodocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/xslfowithtransform',
    sValidator('json', Schema.toStandardSchemaV1(FoTransformRequestDtoSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fodocument: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An entry named fodocument with your XSL-FO transform is required in the multipart/form-data request',
            }),
          ),
          resources: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'After fodocument and xmldatadocument is added, add all digital resources one by one to your multipart/form-data request, using the filename as name in the form.',
            }),
          ),
          xmldatadocument: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An entry named xmldatadocument, on which the XSL-FO transform is applied, is required in the multipart/form-data request',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
