import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const actionPutInsightRuleHandler = new Hono()
  .get(
    '/#Action=PutInsightRule',
    tbValidator(
      'query',
      Type.Object({
        RuleName: Type.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 128 }),
        RuleState: Type.Optional(
          Type.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 32 }),
        ),
        RuleDefinition: Type.String({ pattern: '[\\x00-\\x7F]+', minLength: 1, maxLength: 8192 }),
        Tags: Type.Optional(Type.Array(TagSchema)),
        Action: Type.Literal('PutInsightRule'),
        Version: Type.Literal('2010-08-01'),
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
    '/#Action=PutInsightRule',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('PutInsightRule'), Version: Type.Literal('2010-08-01') }),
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
