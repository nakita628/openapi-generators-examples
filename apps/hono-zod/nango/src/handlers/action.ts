import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionHandler = new Hono()
  .get('/action/:actionId', sValidator('param', z.object({ actionId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/action/trigger',
    sValidator(
      'header',
      z.object({
        'connection-id': z.string(),
        'provider-config-key': z.string(),
        'x-async': z.stringbool().exactOptional(),
        'x-max-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        action_name: z.string().meta({ description: 'The name of the action to trigger.' }),
        input: z
          .object({})
          .meta({ description: "The necessary input for your action's 'exec' function." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
