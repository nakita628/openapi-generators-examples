import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const positionsHandler = new Hono()
  .post(
    '/positions',
    sValidator(
      'form',
      type({
        category: "'Experience' | 'Education' | 'Awards' | 'Affiliations' | 'Portfolio'",
        'end_date?': 'string',
        organization: 'string',
        'organization_size?': type.enumerated(
          'Self-employed',
          '2 - 9 Employees',
          '10 - 49 Employees',
          '50 - 99 Employees',
          '100 - 499 Employees',
          '500 - 999 Employees',
          '1000 - 4999 Employees',
          '5000+ Employees',
          "Don't Know",
        ),
        'position?':
          "'Executive Management (C-level)' | 'VP-level Executive' | 'Manager / Director / Supervisor' | 'Systems Development' | 'Software Development' | 'Web Developer' | 'IT Consultant' | 'Technical Support' | 'Sales' | 'Other technology related' | 'Other non-technology related' | 'Student' | 'Retired'",
        role: 'string',
        start_date: 'string',
        'summary?': 'string',
        'url?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/positions/:ID',
    sValidator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/positions/:ID',
    sValidator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    sValidator(
      'form',
      type({
        category: "'Experience' | 'Education' | 'Awards' | 'Affiliations' | 'Portfolio'",
        'end_date?': 'string',
        organization: 'string',
        'organization_size?': type.enumerated(
          'Self-employed',
          '2 - 9 Employees',
          '10 - 49 Employees',
          '50 - 99 Employees',
          '100 - 499 Employees',
          '500 - 999 Employees',
          '1000 - 4999 Employees',
          '5000+ Employees',
          "Don't Know",
        ),
        'position?':
          "'Executive Management (C-level)' | 'VP-level Executive' | 'Manager / Director / Supervisor' | 'Systems Development' | 'Software Development' | 'Web Developer' | 'IT Consultant' | 'Technical Support' | 'Sales' | 'Other technology related' | 'Other non-technology related' | 'Student' | 'Retired'",
        role: 'string',
        start_date: 'string',
        'summary?': 'string',
        'url?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
