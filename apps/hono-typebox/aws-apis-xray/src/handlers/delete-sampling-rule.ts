import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteSamplingRuleHandler = new Hono().post(
  '/DeleteSamplingRule',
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
      RuleName: Type.Optional(
        Type.String({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ),
      RuleARN: Type.Optional(
        Type.String({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
