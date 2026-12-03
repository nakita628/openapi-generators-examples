import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesHandler = new Hono()
  .get(
    '/templates/email/info',
    sValidator(
      'query',
      z.object({
        email_template_id: z
          .string()
          .meta({ examples: ['{{email_template_id}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/email/list',
    sValidator(
      'query',
      z.object({
        modified_after: z
          .string()
          .meta({ examples: ['2020-01-01T01:01:01.000000'] })
          .exactOptional(),
        modified_before: z
          .string()
          .meta({ examples: ['2020-02-01T01:01:01.000000'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
