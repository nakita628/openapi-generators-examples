import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ThumbprintTypeSchema } from '../components'

export const actionUpdateOpenIdConnectProviderThumbprintHandler = new Hono()
  .get(
    '/#Action=UpdateOpenIDConnectProviderThumbprint',
    tbValidator(
      'query',
      Type.Object({
        OpenIDConnectProviderArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description:
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        }),
        ThumbprintList: Type.Array(ThumbprintTypeSchema, {
          description: 'Contains a list of thumbprints of identity provider server certificates.',
        }),
        Action: Type.Literal('UpdateOpenIDConnectProviderThumbprint'),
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
    '/#Action=UpdateOpenIDConnectProviderThumbprint',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdateOpenIDConnectProviderThumbprint'),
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
