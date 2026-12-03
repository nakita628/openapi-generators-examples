import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    sValidator(
      'query',
      type({
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/code',
    sValidator(
      'query',
      type({
        code: 'string',
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/name',
    sValidator(
      'query',
      type({
        name: 'string',
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/totals',
    sValidator(
      'query',
      type({
        'date?': 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
