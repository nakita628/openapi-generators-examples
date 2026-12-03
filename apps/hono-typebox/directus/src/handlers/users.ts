import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -1,
              () => 'must be >= -1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        groupBy: Type.Optional(Type.Array(Type.String())),
        export: Type.Optional(
          Type.Union([
            Type.Literal('csv'),
            Type.Literal('csv_utf8'),
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('yaml'),
          ]),
        ),
        backlink: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        meta: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users', tbValidator('json', UsersSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users', (c) => { throw new Error('Not implemented') })
  .patch(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -1,
              () => 'must be >= -1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Optional(UsersSchema),
        keys: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/tfa/disable',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invite',
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(
          Type.String({
            description: 'Email address or array of email addresses of the to-be-invited user(s).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invite/accept',
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.String({ description: 'Accept invite token.', examples: ['eyJh...KmUk'] }),
        ),
        password: Type.Optional(
          Type.String({ description: 'Password of the user.', examples: ['d1r3ctu5'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/users/me', (c) => { throw new Error('Not implemented') })
  .post('/users/me/tfa/disable', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/tfa/enable',
    tbValidator(
      'json',
      Type.Object({
        secret: Type.String({
          description: 'The secret from the tfa/generate endpoint.',
          examples: ['JBSWY3DPEHPK3PXP'],
        }),
        otp: Type.String({
          description: "One-time-password from the user's authenticator app.",
          examples: ['123456'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/tfa/generate',
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(
          Type.String({
            description:
              "The user's current password. Required when using the default authentication provider.",
            examples: ['password'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/track/page',
    tbValidator(
      'json',
      Type.Object({
        last_page: Type.Optional(Type.String({ description: 'Path of the page you used last.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/register',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          format: 'email',
          description: 'Email address of the new user.',
          examples: ['user@example.com'],
        }),
        password: Type.String({
          description: 'Password for the new user.',
          examples: ['password'],
        }),
        first_name: Type.Optional(
          Type.String({ description: 'First name of the new user.', examples: ['Jane'] }),
        ),
        last_name: Type.Optional(
          Type.String({ description: 'Last name of the new user.', examples: ['Doe'] }),
        ),
        verification_url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'Custom URL for the email verification link.',
            examples: ['https://example.com/verify'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/register/verify-email',
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
