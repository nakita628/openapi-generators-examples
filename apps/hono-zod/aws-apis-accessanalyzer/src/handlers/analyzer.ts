import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InlineArchiveRuleSchema, StringSchema, CriterionSchema } from '../components'

export const analyzerHandler = new Hono()
  .get(
    '/analyzer',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['ACCOUNT', 'ORGANIZATION']).exactOptional(),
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
  .put(
    '/analyzer',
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
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the analyzer to create.' }),
        type: z
          .enum(['ACCOUNT', 'ORGANIZATION'])
          .meta({
            description:
              'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
          }),
        archiveRules: z
          .array(InlineArchiveRuleSchema)
          .meta({
            description:
              'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The tags to apply to the analyzer.' })
          .exactOptional(),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyzer/:analyzerName/archive-rule',
    sValidator(
      'param',
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
  .put(
    '/analyzer/:analyzerName/archive-rule',
    sValidator(
      'param',
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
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
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the rule to create.' }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'The criteria for the rule.' }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyzer/:analyzerName',
    sValidator(
      'param',
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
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
  .delete(
    '/analyzer/:analyzerName',
    sValidator(
      'param',
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('query', z.object({ clientToken: z.string().exactOptional() })),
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
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    sValidator(
      'param',
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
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
  .put(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    sValidator(
      'param',
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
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
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({
            description:
              'A filter to match for the rules to update. Only rules that match the filter are updated.',
          }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analyzer/:analyzerName/archive-rule/:ruleName',
    sValidator(
      'param',
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator('query', z.object({ clientToken: z.string().exactOptional() })),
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
