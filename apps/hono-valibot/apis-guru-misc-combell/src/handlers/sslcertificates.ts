import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SslCertificateFileFormatSchema } from '../components'

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    sValidator(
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
    sValidator('param', v.object({ sha1Fingerprint: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ sha1Fingerprint: v.string() })),
    sValidator(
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
