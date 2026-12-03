import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const machinesHandler = new Hono()
  .get(
    '/machines',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String({ default: '-created_at' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 255, description: 'The name of the machine' }),
        scoped_machines: Type.Optional(
          Type.Array(Type.String(), {
            maxItems: 150,
            description:
              'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
          }),
        ),
        default_token_ttl: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 315360000,
            description:
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            default: 3600,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id',
    tbValidator('param', Type.Object({ machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id',
    tbValidator('param', Type.Object({ machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/machines/:machine_id',
    tbValidator('param', Type.Object({ machine_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'The name of the machine' }),
        ),
        default_token_ttl: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 315360000,
            description:
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id/secret_key',
    tbValidator('param', Type.Object({ machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/secret_key/rotate',
    tbValidator('param', Type.Object({ machine_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        previous_token_ttl: Type.Integer({
          minimum: 0,
          maximum: 28800,
          description:
            'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/scopes',
    tbValidator('param', Type.Object({ machine_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        to_machine_id: Type.String({
          description: 'The ID of the machine that will be scoped to the current machine',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id/scopes/:other_machine_id',
    tbValidator(
      'param',
      Type.Object({ machine_id: Type.String(), other_machine_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
