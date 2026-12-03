import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const machinesHandler = new Hono()
  .get(
    '/machines',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        query: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the machine'),
        ),
        scoped_machines: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(150)),
            v.description(
              'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
            ),
          ),
        ),
        default_token_ttl: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)), 3600),
          v.description(
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id',
    sValidator('param', v.object({ machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id',
    sValidator('param', v.object({ machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/machines/:machine_id',
    sValidator('param', v.object({ machine_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the machine'),
          ),
          default_token_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)),
            v.description(
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id/secret_key',
    sValidator('param', v.object({ machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/secret_key/rotate',
    sValidator('param', v.object({ machine_id: v.string() })),
    sValidator(
      'json',
      v.object({
        previous_token_ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(28800)),
          v.description(
            'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/scopes',
    sValidator('param', v.object({ machine_id: v.string() })),
    sValidator(
      'json',
      v.object({
        to_machine_id: v.pipe(
          v.string(),
          v.description('The ID of the machine that will be scoped to the current machine'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id/scopes/:other_machine_id',
    sValidator('param', v.object({ machine_id: v.string(), other_machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
