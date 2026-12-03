import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateALimitParametersSchema, UpdateALimitParametersSchema } from '../components'

export const limitsHandler = new Hono()
  .get(
    '/limits',
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        model_id: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The model to retrieve limits for.' })
          .exactOptional(),
        status: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The status to retrieve limits for.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/limits', sValidator('json', CreateALimitParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/limits/:limit_id',
    sValidator(
      'param',
      z.object({
        limit_id: z.string().meta({ description: 'The identifier of the Limit to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    sValidator(
      'param',
      z.object({ limit_id: z.string().meta({ description: 'The limit to update.' }) }),
    ),
    sValidator('json', UpdateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
