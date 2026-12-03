import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StandardNameSchema, ExpressionValueSchema } from '../components'

export const actionDefineExpressionHandler = new Hono()
  .get(
    '/#Action=DefineExpression',
    tbValidator(
      'query',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
        Expression: Type.Object(
          { ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema },
          {
            description:
              'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
          },
        ),
        Action: Type.Literal('DefineExpression'),
        Version: Type.Literal('2013-01-01'),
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
    '/#Action=DefineExpression',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DefineExpression'),
        Version: Type.Literal('2013-01-01'),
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
