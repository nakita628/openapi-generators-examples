import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SslCertificateFileFormatSchema } from '../components'

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sha1Fingerprint: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sha1Fingerprint: Schema.String })),
    ),
    sValidator(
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
