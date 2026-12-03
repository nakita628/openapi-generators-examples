import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema, ClientIDTypeSchema, ThumbprintTypeSchema } from '../components'

export const actionCreateOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=CreateOpenIDConnectProvider',
    tbValidator(
      'query',
      Type.Object({
        Url: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
        }),
        ClientIDList: Type.Optional(Type.Array(ClientIDTypeSchema)),
        ThumbprintList: Type.Array(ThumbprintTypeSchema, {
          description: 'Contains a list of thumbprints of identity provider server certificates.',
        }),
        Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
        Action: Type.Literal('CreateOpenIDConnectProvider'),
        Version: Type.Literal('2010-05-08'),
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
    '/#Action=CreateOpenIDConnectProvider',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateOpenIDConnectProvider'),
        Version: Type.Literal('2010-05-08'),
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
