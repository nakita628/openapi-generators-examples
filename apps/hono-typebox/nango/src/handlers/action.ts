import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionHandler = new Hono()
  .get(
    '/action/:actionId',
    tbValidator('param', Type.Object({ actionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/trigger',
    tbValidator(
      'header',
      Type.Object({
        'connection-id': Type.String(),
        'provider-config-key': Type.String(),
        'x-async': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-max-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action_name: Type.String({ description: 'The name of the action to trigger.' }),
        input: Type.Optional(
          Type.Object(
            {},
            { description: "The necessary input for your action's 'exec' function." },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
