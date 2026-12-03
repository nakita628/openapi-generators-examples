import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SslCertificateFileFormatSchema } from '../components'

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    sValidator(
      'query',
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint',
    sValidator('param', z.object({ sha1Fingerprint: z.string() })),
    sValidator(
      'query',
      z.object({
        sha1_fingerprint: z
          .string()
          .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint/download',
    sValidator('param', z.object({ sha1Fingerprint: z.string() })),
    sValidator(
      'query',
      z.object({
        sha1_fingerprint: z
          .string()
          .meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
        file_format: SslCertificateFileFormatSchema,
        password: z
          .string()
          .meta({ description: 'The password used to protect the certificate file.<br />' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
