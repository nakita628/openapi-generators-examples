import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const certificateHandler = new Hono()
  .post(
    '/certificate/register',
    tbValidator(
      'query',
      Type.Object({
        setAsActive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
    tbValidator(
      'json',
      Type.Object({
        certificatePem: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 1,
          maxLength: 65536,
          description: 'The PEM of a certificate.',
        }),
        caCertificatePem: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 1,
            maxLength: 65536,
            description: 'The PEM of a certificate.',
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACTIVE'),
              Type.Literal('INACTIVE'),
              Type.Literal('REVOKED'),
              Type.Literal('PENDING_TRANSFER'),
              Type.Literal('REGISTER_INACTIVE'),
              Type.Literal('PENDING_ACTIVATION'),
            ],
            {
              description:
                'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/certificate/register-no-ca',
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
    tbValidator(
      'json',
      Type.Object({
        certificatePem: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 1,
          maxLength: 65536,
          description: 'The PEM of a certificate.',
        }),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACTIVE'),
              Type.Literal('INACTIVE'),
              Type.Literal('REVOKED'),
              Type.Literal('PENDING_TRANSFER'),
              Type.Literal('REGISTER_INACTIVE'),
              Type.Literal('PENDING_ACTIVATION'),
            ],
            { description: 'The status of the register certificate request.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
