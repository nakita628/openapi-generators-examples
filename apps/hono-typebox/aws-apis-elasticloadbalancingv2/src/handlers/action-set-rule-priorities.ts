import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RuleArnSchema } from '../components'

export const actionSetRulePrioritiesHandler = new Hono()
  .get(
    '/#Action=SetRulePriorities',
    tbValidator(
      'query',
      Type.Object({
        RulePriorities: Type.Array(
          Type.Object(
            {
              RuleArn: Type.Optional(
                Type.Intersect([
                  RuleArnSchema,
                  Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
                ]),
              ),
              Priority: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 50000,
                      () => 'must be <= 50000',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({ description: 'The rule priority.' }),
                ]),
              ),
            },
            { description: 'Information about the priorities for the rules for a listener.' },
          ),
        ),
        Action: Type.Literal('SetRulePriorities'),
        Version: Type.Literal('2015-12-01'),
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
    '/#Action=SetRulePriorities',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('SetRulePriorities'),
        Version: Type.Literal('2015-12-01'),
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
