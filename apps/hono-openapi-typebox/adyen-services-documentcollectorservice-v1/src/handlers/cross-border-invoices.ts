import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefaultErrorResponseEntitySchema,
  DocumentUploadRequestSchema,
  DocumentUploadResponseSchema,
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

export const crossBorderInvoicesHandler = new Hono().post(
  '/crossBorderInvoices',
  describeRoute({
    tags: ['Documents'],
    summary: 'Upload a document',
    description: 'Uploads a document for a merchant account.',
    operationId: 'post-crossBorderInvoices',
    responses: {
      '201': {
        description: 'Document uploaded successfully.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DocumentUploadResponseSchema)),
            examples: {
              'upload-document-201': {
                summary: 'Document uploaded successfully',
                description: 'upload-document-201',
                value: {
                  pspReference: 'QRMJC25GDZRKDM92',
                  merchantAccount: 'YourMerchantAccount',
                  context: 'paCbInvoice',
                  fileName: 'QRMJC25GDZRKDM92.pdf',
                },
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'upload-document-400': {
                summary: 'Bad request — malformed multipart request',
                description: 'upload-document-400',
                value: {
                  type: 'https://docs.adyen.com/errors/invalid-request',
                  title: 'Bad Request',
                  status: 400,
                  errorCode: '00_400',
                },
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'upload-document-401': {
                summary: 'Unauthorized — missing or invalid credentials',
                description: 'upload-document-401',
                value: {
                  type: 'https://docs.adyen.com/errors/unauthorized',
                  title: 'Unauthorized',
                  status: 401,
                  errorCode: '00_401',
                },
              },
            },
          },
        },
      },
      '403': {
        description: 'Forbidden.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'upload-document-403': {
                summary: 'Forbidden — insufficient permissions',
                description: 'upload-document-403',
                value: {
                  type: 'https://docs.adyen.com/errors/forbidden',
                  title: 'Forbidden',
                  detail: 'Caller does not have access to the requested account',
                  status: 403,
                  errorCode: '00_403',
                },
              },
            },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity. The request contains invalid fields.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'upload-document-422': {
                summary: 'Unprocessable entity — validation failed',
                description: 'upload-document-422',
                value: {
                  type: 'https://docs.adyen.com/errors/validation',
                  title: 'The request is missing required fields or contains invalid data.',
                  status: 422,
                  errorCode: '29_001',
                  invalidFields: [
                    {
                      name: 'file',
                      value: '',
                      message: 'File must be a PDF named {pspReference}.pdf',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '500': {
        description: 'Internal server error.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'upload-document-500': {
                summary: 'Internal server error',
                description: 'upload-document-500',
                value: {
                  type: 'https://docs.adyen.com/errors/internal-server-error',
                  title: 'Internal Server Error',
                  status: 500,
                  errorCode: '00_500',
                },
              },
            },
          },
        },
      },
    },
    security: [{ ApiKeyAuth: [] }, { BasicAuth: [] }],
  }),
  validator('form', toStandardSchemaV1(DocumentUploadRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
