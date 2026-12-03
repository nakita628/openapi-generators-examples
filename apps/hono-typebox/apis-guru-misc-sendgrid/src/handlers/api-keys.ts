import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name you will use to describe this API Key.' }),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The individual permissions that you are giving to this API Key.',
            }),
          ),
        },
        {
          examples: [{ name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:api_key_id',
    tbValidator('param', Type.Object({ api_key_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_keys/:api_key_id',
    tbValidator('param', Type.Object({ api_key_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String(), scopes: Type.Optional(Type.Array(Type.String())) },
        {
          examples: [
            { name: 'Profiles key', scopes: ['user.profile.read', 'user.profile.update'] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:api_key_id',
    tbValidator('param', Type.Object({ api_key_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:api_key_id',
    tbValidator('param', Type.Object({ api_key_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'The new name of the API Key.' }) },
        { examples: [{ name: 'A New Hope' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
