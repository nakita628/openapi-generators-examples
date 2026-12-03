import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  sValidator(
    'query',
    z.object({
      org: z.string().meta({ description: 'The organization name or ID.' }),
      orgID: z.string().exactOptional(),
      bucket: z.string().meta({ description: 'The bucket name or ID.' }),
      precision: WritePrecisionSchema.exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'zap-trace-span': z.string().exactOptional(),
      'content-encoding': z
        .enum(['gzip', 'identity'])
        .default('identity')
        .meta({
          description:
            'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
        })
        .exactOptional(),
      'content-type': z
        .enum(['text/plain', 'text/plain; charset=utf-8'])
        .default('text/plain; charset=utf-8')
        .meta({
          description:
            '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
        })
        .exactOptional(),
      'content-length': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'The length in decimal number of octets.' })
        .exactOptional(),
      accept: z
        .literal('application/json')
        .default('application/json')
        .meta({ description: 'Error content type.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
