import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notesHandler = new Hono()
  .get(
    '/notes',
    sValidator(
      'query',
      type({
        'target.id': type('string').describe('ID of the order.'),
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of notes per page. Maximum: 30.'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of the page to be retrieved.'),
        'reason?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notes',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        description: type('string').describe(
          'Note description. Maximum number of characters: 2000.',
        ),
        domain: type('string').describe('Note domain.'),
        target: type({
          'id?': type('string').describe('Target ID.'),
          'type?': type('string').describe('Target type.'),
          'url?': type('string').describe('Target URL.'),
        }).describe('Target.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notes/:noteId',
    sValidator('param', type({ noteId: type('string').describe("Note's ID.") })),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
