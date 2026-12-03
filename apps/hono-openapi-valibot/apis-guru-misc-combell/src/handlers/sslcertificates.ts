import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(SslCertificateSchema)) } },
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
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ sha1Fingerprint: v.string() })),
    validator(
      'query',
      v.object({
        sha1_fingerprint: v.pipe(
          v.string(),
          v.description('The SHA-1 fingerprint of the certificate.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.file()) } },
          description: 'Success',
        },
        '400': { description: 'Invalid file_format or invalid password' },
      },
      summary: 'Download a SSL certificate',
      tags: ['SSL certificates'],
    }),
    validator('param', v.object({ sha1Fingerprint: v.string() })),
    validator(
      'query',
      v.object({
        sha1_fingerprint: v.pipe(
          v.string(),
          v.description('The SHA-1 fingerprint of the certificate.'),
        ),
        file_format: SslCertificateFileFormatSchema,
        password: v.pipe(
          v.string(),
          v.description('The password used to protect the certificate file.<br />'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
