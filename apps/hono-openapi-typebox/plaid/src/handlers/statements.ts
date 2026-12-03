import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  StatementsListRequestSchema,
  StatementsListResponseSchema,
  StatementsDownloadRequestSchema,
  StatementsDownloadResponseSchema,
  StatementsRefreshRequestSchema,
  StatementsRefreshResponseSchema,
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

export const statementsHandler = new Hono()
  .post(
    '/statements/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve a list of all statements associated with an Item.',
      externalDocs: { url: '/api/products/statements#statementslist' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatementsListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                    institution_id: 'ins_56',
                    institution_name: 'Chase',
                    accounts: [
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        account_mask: '0000',
                        account_name: 'Plaid Saving',
                        account_official_name: 'Plaid Silver Standard 0.1% Interest Saving',
                        account_subtype: 'savings',
                        account_type: 'depository',
                        statements: [
                          {
                            statement_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                            month: 5,
                            year: 2023,
                            date_posted: '2023-05-01',
                          },
                        ],
                      },
                    ],
                    request_id: 'eYupqX1mZkEuQRx',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'statementsList',
      description:
        'The `/statements/list` endpoint retrieves a list of all statements associated with an Item.',
    }),
    validator('json', toStandardSchemaV1(StatementsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/statements/download',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve a single statement.',
      externalDocs: { url: '/api/products/statements#statementsdownload' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/pdf': {
              schema: resolver(toStandardSchemaV1(StatementsDownloadResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'statementsDownload',
      description:
        'The `/statements/download` endpoint retrieves a single statement PDF in binary format.  The response will contain a `Plaid-Content-Hash` header containing a SHA 256 checksum of the statement. This can be used to verify that the file being sent by Plaid is the same file that was downloaded to your system.',
    }),
    validator('json', toStandardSchemaV1(StatementsDownloadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/statements/refresh',
    describeRoute({
      tags: ['plaid'],
      externalDocs: { url: '/api/products/statements#statementsrefresh' },
      summary: 'Refresh statements data.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatementsRefreshResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'eYupqX1mZkEuQRx' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'statementsRefresh',
      description:
        '`/statements/refresh` initiates an on-demand extraction to fetch the statements for the provided dates.',
    }),
    validator('json', toStandardSchemaV1(StatementsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
