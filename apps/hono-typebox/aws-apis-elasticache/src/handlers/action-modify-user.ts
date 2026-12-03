import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, InputAuthenticationTypeSchema, PasswordListInputSchema } from '../components'

export const actionModifyUserHandler = new Hono()
  .get(
    '/#Action=ModifyUser',
    tbValidator(
      'query',
      Type.Object({
        UserId: Type.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }),
        AccessString: Type.Optional(Type.String({ pattern: '.*\\S.*' })),
        AppendAccessString: Type.Optional(Type.String({ pattern: '.*\\S.*' })),
        Passwords: Type.Optional(Type.Array(StringSchema, { minItems: 1 })),
        NoPasswordRequired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        AuthenticationMode: Type.Optional(
          Type.Object(
            {
              Type: Type.Optional(
                Type.Intersect([
                  InputAuthenticationTypeSchema,
                  Type.Any({
                    description:
                      'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                  }),
                ]),
              ),
              Passwords: Type.Optional(
                Type.Intersect([
                  PasswordListInputSchema,
                  Type.Any({
                    description:
                      'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies the authentication mode to use.' },
          ),
        ),
        Action: Type.Literal('ModifyUser'),
        Version: Type.Literal('2015-02-02'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyUser',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('ModifyUser'), Version: Type.Literal('2015-02-02') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
