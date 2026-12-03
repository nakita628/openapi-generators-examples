import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateOrganizationTailnetRequestSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organization/tailnets',
    sValidator(
      'param',
      v.object({ organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization/tailnets',
    sValidator(
      'param',
      v.object({ organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })) }),
    ),
    sValidator('json', CreateOrganizationTailnetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
