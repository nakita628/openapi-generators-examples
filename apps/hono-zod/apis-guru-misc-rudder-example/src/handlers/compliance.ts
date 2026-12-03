import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const complianceHandler = new Hono()
  .get(
    '/compliance',
    sValidator(
      'query',
      z.object({
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/nodes',
    sValidator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/nodes/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/rules',
    sValidator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/compliance/rules/:ruleId',
    sValidator(
      'param',
      z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
