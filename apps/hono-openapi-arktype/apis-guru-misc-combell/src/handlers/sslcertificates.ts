import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SslCertificateSchema,
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
} from '../components'

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    describeRoute({
      operationId: 'GetSslCertificates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SslCertificateSchema).array()) } },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overview of SSL certificates',
      tags: ['SSL certificates'],
    }),
    validator(
      'query',
      type({
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The number of items to skip in the resultset.'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint',
    describeRoute({
      operationId: 'GetSslCertificate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificateDetailSchema) } },
          description: 'Success',
        },
      },
      summary: 'Detail of a SSL certificate',
      tags: ['SSL certificates'],
    }),
    validator('param', type({ sha1Fingerprint: 'string' })),
    validator(
      'query',
      type({
        sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint/download',
    describeRoute({
      description:
        'Returns the certifcate as binary data with the content-type and the filename information in the response headers.',
      operationId: 'DownloadCertificate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('File')) } },
          description: 'Success',
        },
        '400': { description: 'Invalid file_format or invalid password' },
      },
      summary: 'Download a SSL certificate',
      tags: ['SSL certificates'],
    }),
    validator('param', type({ sha1Fingerprint: 'string' })),
    validator(
      'query',
      type({
        sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
        file_format: SslCertificateFileFormatSchema,
        password: type('string').describe(
          'The password used to protect the certificate file.<br />',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
