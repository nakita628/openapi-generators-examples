import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionHandler = new Hono()
  .get('/action/:actionId', sValidator('param', v.object({ actionId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/action/trigger',
    sValidator(
      'header',
      v.object({
        'connection-id': v.string(),
        'provider-config-key': v.string(),
        'x-async': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'x-max-retries': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(5),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action_name: v.pipe(v.string(), v.description('The name of the action to trigger.')),
        input: v.optional(
          v.pipe(
            v.object({}),
            v.description("The necessary input for your action's 'exec' function."),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
