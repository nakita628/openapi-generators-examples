import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ErrorResponseDtoSchema)),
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
              schema: resolver(toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(toStandardSchemaV1(ErrorResponseDtoSchema)),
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
    validator('json', toStandardSchemaV1(PdfConcatenationRequestDtoSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          pdfdocument1: Type.Optional(
            Type.String({ description: 'Add pdf files to be concatenated into single file' }),
          ),
          pdfdocument2: Type.Optional(
            Type.String({ description: 'You can add more than two files in the same request' }),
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
              schema: resolver(toStandardSchemaV1(ImageResponseDtoSchema)),
            },
            'image/gif': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description:
            'Generate an image of the provided pdf file. Either the image file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(toStandardSchemaV1(ErrorResponseDtoSchema)),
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
    validator('json', toStandardSchemaV1(PdfToImageRequestDtoSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(toStandardSchemaV1(ErrorResponseDtoSchema)),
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
    validator('json', toStandardSchemaV1(PdfWriteStringRequestDtoSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(toStandardSchemaV1(ErrorResponseDtoSchema)),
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
    validator('json', toStandardSchemaV1(WkHtmlToPdfRequestDtoSchema)),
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
              schema: resolver(toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(toStandardSchemaV1(ErrorResponseDtoSchema)),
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
    validator('json', toStandardSchemaV1(FoRequestDtoSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          fodocument: Type.Optional(
            Type.String({
              description:
                'An entry named fodocument is required in the multipart/form-data request',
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
              schema: resolver(toStandardSchemaV1(PdfResponseDtoSchema)),
            },
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description:
            'Returns the newly created pdf file. Either the file directly or serialized as Json if Accept-header is set to application/json',
        },
        '400': {
          content: {
            'application/json': {
              example:
                '{\r\n  "description": "Always empty in the public response, used for internal error transport to logs",\r\n  "statusCode": 400,\r\n  "errorMessage": "The error message provided to client"\r\n}',
              schema: resolver(toStandardSchemaV1(ErrorResponseDtoSchema)),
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
    validator('json', toStandardSchemaV1(FoTransformRequestDtoSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
