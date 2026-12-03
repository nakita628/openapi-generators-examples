import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SslCertificateFileFormatSchema } from '../components'

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    tbValidator(
      'query',
      Type.Object({
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint',
    tbValidator('param', Type.Object({ sha1Fingerprint: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sha1_fingerprint: Type.String({ description: 'The SHA-1 fingerprint of the certificate.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint/download',
    tbValidator('param', Type.Object({ sha1Fingerprint: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sha1_fingerprint: Type.String({ description: 'The SHA-1 fingerprint of the certificate.' }),
        file_format: SslCertificateFileFormatSchema,
        password: Type.String({
          description: 'The password used to protect the certificate file.<br />',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
