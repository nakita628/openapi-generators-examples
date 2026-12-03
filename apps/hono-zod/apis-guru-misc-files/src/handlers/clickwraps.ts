import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clickwrapsHandler = new Hono()
  .get(
    '/clickwraps',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clickwraps',
    sValidator(
      'form',
      z.object({
        body: z
          .string()
          .meta({
            description: 'Body text of Clickwrap (supports Markdown formatting).',
            examples: ['[Legal body text]'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            examples: ['Example Site NDA for Files.com Use'],
          })
          .exactOptional(),
        use_with_bundles: z
          .enum(['none', 'available', 'require'])
          .meta({ description: 'Use this Clickwrap for Bundles?', examples: ['example'] })
          .exactOptional(),
        use_with_inboxes: z
          .enum(['none', 'available', 'require'])
          .meta({ description: 'Use this Clickwrap for Inboxes?', examples: ['example'] })
          .exactOptional(),
        use_with_users: z
          .enum(['none', 'require'])
          .meta({
            description:
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            examples: ['example'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clickwraps/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clickwraps/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clickwraps/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        body: z
          .string()
          .meta({
            description: 'Body text of Clickwrap (supports Markdown formatting).',
            examples: ['[Legal body text]'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            examples: ['Example Site NDA for Files.com Use'],
          })
          .exactOptional(),
        use_with_bundles: z
          .enum(['none', 'available', 'require'])
          .meta({ description: 'Use this Clickwrap for Bundles?', examples: ['example'] })
          .exactOptional(),
        use_with_inboxes: z
          .enum(['none', 'available', 'require'])
          .meta({ description: 'Use this Clickwrap for Inboxes?', examples: ['example'] })
          .exactOptional(),
        use_with_users: z
          .enum(['none', 'require'])
          .meta({
            description:
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            examples: ['example'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
