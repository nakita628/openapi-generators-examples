import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    sValidator(
      'query',
      type({
        'rules?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'directives?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'techniques?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'groups?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all (default)' | 'none' | 'directives' | 'techniques' | 'groups'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives/import',
    sValidator(
      'form',
      type({
        'archive?': type('File').describe(
          'The ZIP archive file containing policies in a conventional layout and serialization format',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
