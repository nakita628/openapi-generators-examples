import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SslCertificateSchema))),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The number of items to skip in the resultset.' }),
          ),
          take: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of items to return in the resultset. The returned count can be equal or less than this number.',
              }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SslCertificateDetailSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Detail of a SSL certificate',
      tags: ['SSL certificates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sha1Fingerprint: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sha1_fingerprint: Schema.String.annotate({
            description: 'The SHA-1 fingerprint of the certificate.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Invalid file_format or invalid password' },
      },
      summary: 'Download a SSL certificate',
      tags: ['SSL certificates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sha1Fingerprint: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sha1_fingerprint: Schema.String.annotate({
            description: 'The SHA-1 fingerprint of the certificate.',
          }),
          file_format: SslCertificateFileFormatSchema,
          password: Schema.String.annotate({
            description: 'The password used to protect the certificate file.<br />',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
