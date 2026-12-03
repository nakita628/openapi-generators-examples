import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorResponseDtoSchema,
  FoRequestDtoSchema,
  FoTransformRequestDtoSchema,
  ImageResponseDtoSchema,
  PdfConcatenationRequestDtoSchema,
  PdfResponseDtoSchema,
  PdfToImageRequestDtoSchema,
  PdfWriteStringRequestDtoSchema,
  WkHtmlToPdfRequestDtoSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/pdf',
    describeRoute({
      responses: {
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseDtoSchema)),
            },
          },
          description: 'If any error occurs parsing input',
        },
        '415': {
          description:
            'If content-type of request is not set to multipart/form-data or application/json',
        },
        '429': { description: 'If you reach the monthly request limit for your subscription plan' },
      },
      summary: 'Basic method to verify api is up and running',
      tags: ['Pdf'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/pdfconcat',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\r\n  "pdfFileBase64String": "Base64 encoded pdf file content",\r\n  "errorMessage": "If any error occured, info will be provided here"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseDtoSchema)),
            },
          },
          description: 'If any error occurs parsing input',
        },
        '415': {
          description:
            'If content-type of request is not set to multipart/form-data or application/json',
        },
        '429': { description: 'If you reach the monthly request limit for your subscription plan' },
      },
      summary: 'Concatenate multiple pdf files into single pdf file..',
      tags: ['Pdf'],
    }),
    validator('json', Schema.toStandardSchemaV1(PdfConcatenationRequestDtoSchema)),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\r\n  "imageBase64String": "Image file base64 encoded. This is a complete data uri, including media type that can be used directly as src on a img-tag e.g.",\r\n  "errorMessage": "If any error occurred, information will be provided here"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ImageResponseDtoSchema)),
            },
            'image/gif': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description:
            'Generate an image of the provided pdf file. Either the image file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseDtoSchema)),
            },
          },
          description: 'If any error occurs parsing input',
        },
        '415': {
          description:
            'If content-type of request is not set to multipart/form-data or application/json',
        },
        '429': { description: 'If you reach the monthly request limit for your subscription plan' },
      },
      summary: 'Generate an image of to provided pdf file',
      tags: ['Pdf'],
    }),
    validator('json', Schema.toStandardSchemaV1(PdfToImageRequestDtoSchema)),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\r\n  "pdfFileBase64String": "Base64 encoded pdf file content",\r\n  "errorMessage": "If any error occured, info will be provided here"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseDtoSchema)),
            },
          },
          description: 'If any error occurs parsing input',
        },
        '415': {
          description:
            'If content-type of request is not set to multipart/form-data or application/json',
        },
        '429': { description: 'If you reach the monthly request limit for your subscription plan' },
      },
      summary: 'Write text on a page in a pdf document.',
      tags: ['Pdf'],
    }),
    validator('json', Schema.toStandardSchemaV1(PdfWriteStringRequestDtoSchema)),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\r\n  "pdfFileBase64String": "Base64 encoded pdf file content",\r\n  "errorMessage": "If any error occured, info will be provided here"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseDtoSchema)),
            },
          },
          description: 'If any error occurs executing request',
        },
        '415': { description: 'If content-type of request is not set to application/json' },
        '429': { description: 'If you reach the monthly request limit for your subscription plan' },
      },
      summary: 'Generate pdf file from url using the excellent tool wkhtmltopdf.',
      tags: ['Pdf'],
    }),
    validator('json', Schema.toStandardSchemaV1(WkHtmlToPdfRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pdf/xslfo',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\r\n  "pdfFileBase64String": "Base64 encoded pdf file content",\r\n  "errorMessage": "If any error occured, info will be provided here"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseDtoSchema)),
            },
          },
          description: 'If any error occurs parsing input',
        },
        '415': {
          description:
            'If content-type of request is not set to multipart/form-data or application/json',
        },
        '429': { description: 'If you reach the monthly request limit for your subscription plan' },
      },
      summary: 'Create pdf-file from complete XSL-FO document.',
      tags: ['Pdf'],
    }),
    validator('json', Schema.toStandardSchemaV1(FoRequestDtoSchema)),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\r\n  "pdfFileBase64String": "Base64 encoded pdf file content",\r\n  "errorMessage": "If any error occured, info will be provided here"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseDtoSchema)),
            },
          },
          description: 'If any error occurs parsing input',
        },
        '415': {
          description:
            'If content-type of request is not set to multipart/form-data or application/json',
        },
        '429': { description: 'If you reach the monthly request limit for your subscription plan' },
      },
      summary: 'Create pdf-file from transforming xml document with Xsl-Fo transform document.',
      tags: ['Pdf'],
    }),
    validator('json', Schema.toStandardSchemaV1(FoTransformRequestDtoSchema)),
    validator(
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
