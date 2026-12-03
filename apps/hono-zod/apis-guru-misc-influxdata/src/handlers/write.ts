import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  sValidator(
    'query',
    z.object({
      org: z
        .string()
        .meta({ description: 'All points within batch are written to this organization.' }),
      orgID: z.string().exactOptional(),
      bucket: z
        .string()
        .meta({ description: 'All points within batch are written to this bucket.' }),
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
            'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        })
        .exactOptional(),
      'content-type': z
        .enum(['text/plain', 'text/plain; charset=utf-8', 'application/vnd.influx.arrow'])
        .default('text/plain; charset=utf-8')
        .meta({
          description:
            'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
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
        .meta({ description: 'The return format for errors.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
