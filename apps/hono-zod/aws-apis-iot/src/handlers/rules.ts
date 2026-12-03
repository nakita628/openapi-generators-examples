import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName',
    sValidator(
      'param',
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-tagging': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        topicRulePayload: z
          .object({
            sql: z
              .intersection(
                SQLSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
            description: z
              .intersection(
                DescriptionSchema,
                z.any().meta({ description: 'The description of the rule.' }),
              )
              .exactOptional(),
            actions: z
              .intersection(
                ActionListSchema,
                z.any().meta({ description: 'The actions associated with the rule.' }),
              )
              .exactOptional(),
            ruleDisabled: z
              .intersection(
                IsDisabledSchema,
                z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
              )
              .exactOptional(),
            awsIotSqlVersion: z
              .intersection(
                AwsIotSqlVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the SQL rules engine to use when evaluating the rule.',
                  }),
              )
              .exactOptional(),
            errorAction: z
              .intersection(
                ActionSchema,
                z.any().meta({ description: 'The action to take when an error occurs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a rule.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleName',
    sValidator(
      'param',
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rules/:ruleName',
    sValidator(
      'param',
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        topicRulePayload: z
          .object({
            sql: z
              .intersection(
                SQLSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
            description: z
              .intersection(
                DescriptionSchema,
                z.any().meta({ description: 'The description of the rule.' }),
              )
              .exactOptional(),
            actions: z
              .intersection(
                ActionListSchema,
                z.any().meta({ description: 'The actions associated with the rule.' }),
              )
              .exactOptional(),
            ruleDisabled: z
              .intersection(
                IsDisabledSchema,
                z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
              )
              .exactOptional(),
            awsIotSqlVersion: z
              .intersection(
                AwsIotSqlVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the SQL rules engine to use when evaluating the rule.',
                  }),
              )
              .exactOptional(),
            errorAction: z
              .intersection(
                ActionSchema,
                z.any().meta({ description: 'The action to take when an error occurs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a rule.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/disable',
    sValidator(
      'param',
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/enable',
    sValidator(
      'param',
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules',
    sValidator(
      'query',
      z.object({
        topic: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        ruleDisabled: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
