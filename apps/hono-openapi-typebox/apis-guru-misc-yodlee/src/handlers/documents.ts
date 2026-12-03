import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentDownloadResponseSchema,
  DocumentResponseSchema,
  YodleeErrorSchema,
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

export const documentsHandler = new Hono()
  .get(
    '/documents',
    describeRoute({
      deprecated: false,
      description:
        'The get documents service allows customers to search or retrieve metadata related to documents. <br>The API returns the document as per the input parameters passed. If no date range is provided then all downloaded documents will be retrieved. Details of deleted documents or documents associated to closed providerAccount will not be returned. <br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
      operationId: 'getDocuments',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y800 : Invalid value for accountId<br>Y800 : Invalid value for fromDate<br>Y800 : Invalid value for toDate<br>Y800 : Invalid value for docType',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Documents',
      tags: ['Documents'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Keyword: Type.Optional(Type.String()),
          accountId: Type.Optional(Type.String()),
          docType: Type.Optional(Type.String()),
          fromDate: Type.Optional(Type.String()),
          toDate: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:documentId',
    describeRoute({
      deprecated: false,
      description:
        'The get document details service allows consumers to download a document. The document is provided in base64.<br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
      operationId: 'downloadDocument',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(DocumentDownloadResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description: 'Y800 : Invalid value for documentId',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Download a Document',
      tags: ['Documents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ documentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:documentId',
    describeRoute({
      deprecated: false,
      description:
        'The delete document service allows the consumer to delete a document. The deleted document will not be returned in the get documents API. The HTTP response code is 204 (success without content).<br>Documents can be deleted only if the document related dataset attributes are subscribed.<br>',
      operationId: 'deleteDocument',
      responses: {
        '204': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y800 : Invalid value for documentId<br>Y868 : No action is allowed, as the data is being migrated to the Open Banking provider<br>',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Delete Document',
      tags: ['Documents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ documentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
