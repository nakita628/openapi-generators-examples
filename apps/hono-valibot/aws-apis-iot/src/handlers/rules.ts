import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName',
    sValidator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          'x-amz-tagging': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleName',
    sValidator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rules/:ruleName',
    sValidator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/disable',
    sValidator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/enable',
    sValidator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          topic: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
          nextToken: v.string(),
          ruleDisabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
