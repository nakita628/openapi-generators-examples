import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryExemplarsPostInputBodySchema } from '../components'

export const queryExemplarsHandler = new Hono()
  .get(
    '/query_exemplars',
    sValidator(
      'query',
      z.object({
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        query: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/query_exemplars', sValidator('form', QueryExemplarsPostInputBodySchema), (c) => { throw new Error('Not implemented') })
