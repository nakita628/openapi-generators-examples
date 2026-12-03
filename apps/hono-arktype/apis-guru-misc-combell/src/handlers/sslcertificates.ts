import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SslCertificateFileFormatSchema } from '../components'

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    sValidator(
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
    sValidator('param', type({ sha1Fingerprint: 'string' })),
    sValidator(
      'query',
      type({
        sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint/download',
    sValidator('param', type({ sha1Fingerprint: 'string' })),
    sValidator(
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
