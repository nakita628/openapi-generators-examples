import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const positionsHandler = new Hono()
  .post(
    '/positions',
    sValidator(
      'form',
      v.object({
        category: v.picklist(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
        end_date: v.optional(v.string()),
        organization: v.string(),
        organization_size: v.optional(
          v.picklist([
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ]),
        ),
        position: v.optional(
          v.picklist([
            'Executive Management (C-level)',
            'VP-level Executive',
            'Manager / Director / Supervisor',
            'Systems Development',
            'Software Development',
            'Web Developer',
            'IT Consultant',
            'Technical Support',
            'Sales',
            'Other technology related',
            'Other non-technology related',
            'Student',
            'Retired',
          ]),
        ),
        role: v.string(),
        start_date: v.string(),
        summary: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/positions/:ID',
    sValidator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/positions/:ID',
    sValidator(
      'param',
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        category: v.picklist(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
        end_date: v.optional(v.string()),
        organization: v.string(),
        organization_size: v.optional(
          v.picklist([
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ]),
        ),
        position: v.optional(
          v.picklist([
            'Executive Management (C-level)',
            'VP-level Executive',
            'Manager / Director / Supervisor',
            'Systems Development',
            'Software Development',
            'Web Developer',
            'IT Consultant',
            'Technical Support',
            'Sales',
            'Other technology related',
            'Other non-technology related',
            'Student',
            'Retired',
          ]),
        ),
        role: v.string(),
        start_date: v.string(),
        summary: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
