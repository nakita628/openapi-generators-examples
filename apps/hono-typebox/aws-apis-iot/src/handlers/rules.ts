import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SQLSchema,
  DescriptionSchema,
  ActionListSchema,
  IsDisabledSchema,
  AwsIotSqlVersionSchema,
  ActionSchema,
} from '../components'

export const rulesHandler = new Hono()
  .get(
    '/rules/:ruleName',
    tbValidator(
      'param',
      Type.Object({
        ruleName: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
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
    '/rules/:ruleName',
    tbValidator(
      'param',
      Type.Object({
        ruleName: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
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
        'x-amz-tagging': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        topicRulePayload: Type.Object(
          {
            sql: Type.Optional(
              Type.Intersect([
                SQLSchema,
                Type.Any({
                  description:
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                }),
              ]),
            ),
            description: Type.Optional(
              Type.Intersect([
                DescriptionSchema,
                Type.Any({ description: 'The description of the rule.' }),
              ]),
            ),
            actions: Type.Optional(
              Type.Intersect([
                ActionListSchema,
                Type.Any({ description: 'The actions associated with the rule.' }),
              ]),
            ),
            ruleDisabled: Type.Optional(
              Type.Intersect([
                IsDisabledSchema,
                Type.Any({ description: 'Specifies whether the rule is disabled.' }),
              ]),
            ),
            awsIotSqlVersion: Type.Optional(
              Type.Intersect([
                AwsIotSqlVersionSchema,
                Type.Any({
                  description:
                    'The version of the SQL rules engine to use when evaluating the rule.',
                }),
              ]),
            ),
            errorAction: Type.Optional(
              Type.Intersect([
                ActionSchema,
                Type.Any({ description: 'The action to take when an error occurs.' }),
              ]),
            ),
          },
          { description: 'Describes a rule.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleName',
    tbValidator(
      'param',
      Type.Object({
        ruleName: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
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
  .patch(
    '/rules/:ruleName',
    tbValidator(
      'param',
      Type.Object({
        ruleName: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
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
        topicRulePayload: Type.Object(
          {
            sql: Type.Optional(
              Type.Intersect([
                SQLSchema,
                Type.Any({
                  description:
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                }),
              ]),
            ),
            description: Type.Optional(
              Type.Intersect([
                DescriptionSchema,
                Type.Any({ description: 'The description of the rule.' }),
              ]),
            ),
            actions: Type.Optional(
              Type.Intersect([
                ActionListSchema,
                Type.Any({ description: 'The actions associated with the rule.' }),
              ]),
            ),
            ruleDisabled: Type.Optional(
              Type.Intersect([
                IsDisabledSchema,
                Type.Any({ description: 'Specifies whether the rule is disabled.' }),
              ]),
            ),
            awsIotSqlVersion: Type.Optional(
              Type.Intersect([
                AwsIotSqlVersionSchema,
                Type.Any({
                  description:
                    'The version of the SQL rules engine to use when evaluating the rule.',
                }),
              ]),
            ),
            errorAction: Type.Optional(
              Type.Intersect([
                ActionSchema,
                Type.Any({ description: 'The action to take when an error occurs.' }),
              ]),
            ),
          },
          { description: 'Describes a rule.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/disable',
    tbValidator(
      'param',
      Type.Object({
        ruleName: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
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
    '/rules/:ruleName/enable',
    tbValidator(
      'param',
      Type.Object({
        ruleName: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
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
  .get(
    '/rules',
    tbValidator(
      'query',
      Type.Object({
        topic: Type.Optional(Type.String()),
        maxResults: Type.Optional(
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
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        ruleDisabled: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
