import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/chapters',
    sValidator('query', type({ access_token: 'string', 'language?': "'hi'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number',
    sValidator(
      'param',
      type({
        chapter_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3'),
      }),
    ),
    sValidator('query', type({ access_token: 'string', 'language?': "'hi'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses',
    sValidator(
      'param',
      type({
        chapter_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3'),
      }),
    ),
    sValidator('query', type({ access_token: 'string', 'language?': "'hi'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses/:verse_number',
    sValidator(
      'param',
      type({
        chapter_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3'),
        verse_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3'),
      }),
    ),
    sValidator('query', type({ access_token: 'string', 'language?': "'hi'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verses',
    sValidator('query', type({ access_token: 'string', 'language?': "'hi'" })),
    (c) => { throw new Error('Not implemented') },
  )
