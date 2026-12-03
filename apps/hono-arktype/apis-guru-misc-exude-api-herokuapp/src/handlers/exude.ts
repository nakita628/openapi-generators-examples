import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    sValidator('param', type({ type: 'string' })),
    sValidator(
      'form',
      type({
        'data?': 'string',
        'links?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exude/:type/file',
    sValidator('param', type({ type: 'string' })),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
