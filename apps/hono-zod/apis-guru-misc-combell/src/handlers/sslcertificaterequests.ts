import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateSslCertificateRequestSchema } from '../components'

export const sslcertificaterequestsHandler = new Hono()
  .get(
    '/sslcertificaterequests',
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
  .post('/sslcertificaterequests', sValidator('json', CreateSslCertificateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sslcertificaterequests/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The id of the certificate request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sslcertificaterequests/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The id of the certificate request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
