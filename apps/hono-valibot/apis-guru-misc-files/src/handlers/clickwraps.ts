import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const clickwrapsHandler = new Hono()
  .get(
    '/clickwraps',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clickwraps',
    sValidator(
      'form',
      v.partial(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('Body text of Clickwrap (supports Markdown formatting).'),
            v.metadata({ examples: ['[Legal body text]'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            ),
            v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
          ),
          use_with_bundles: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Bundles?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_inboxes: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Inboxes?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_users: v.pipe(
            v.picklist(['none', 'require']),
            v.description(
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clickwraps/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clickwraps/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clickwraps/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('Body text of Clickwrap (supports Markdown formatting).'),
            v.metadata({ examples: ['[Legal body text]'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            ),
            v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
          ),
          use_with_bundles: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Bundles?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_inboxes: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Inboxes?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_users: v.pipe(
            v.picklist(['none', 'require']),
            v.description(
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
