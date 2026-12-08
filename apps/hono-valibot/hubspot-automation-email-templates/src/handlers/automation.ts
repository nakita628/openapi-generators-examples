import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PublicTemplateInputSchema, PublicTemplateUpdateSchema } from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/email-templates/2026-09',
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ examples: [null], default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/email-templates/2026-09',
    sValidator('json', PublicTemplateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/email-templates/2026-09/folders',
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ examples: [null], default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/email-templates/2026-09/:templateId',
    sValidator(
      'param',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automation/email-templates/2026-09/:templateId',
    sValidator(
      'param',
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', PublicTemplateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
