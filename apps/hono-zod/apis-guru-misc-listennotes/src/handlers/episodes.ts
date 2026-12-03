import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetEpisodesInBatchFormSchema } from '../components'

export const episodesHandler = new Hono()
  .post(
    '/episodes',
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    sValidator('form', GetEpisodesInBatchFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['6b6d65930c5a4f71b254465871fed370'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        show_transcript: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id/recommendations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
