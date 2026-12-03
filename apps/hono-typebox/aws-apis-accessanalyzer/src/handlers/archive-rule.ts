import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const archiveRuleHandler = new Hono().put(
  '/archive-rule',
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
      analyzerArn: Type.String({
        pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
        description: 'The Amazon resource name (ARN) of the analyzer.',
      }),
      ruleName: Type.String({
        pattern: '[A-Za-z][A-Za-z0-9_.-]*',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the rule to apply.',
      }),
      clientToken: Type.Optional(Type.String({ description: 'A client token.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
