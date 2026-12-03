import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    sValidator('param', type({ taxon: 'string', object_category: 'string' })),
    sValidator(
      'query',
      type({
        'slim?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/disease/:object_category/:taxon',
    sValidator('param', type({ taxon: 'string', object_category: 'string' })),
    sValidator(
      'query',
      type({
        'slim?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/gene/:object_category/:taxon',
    sValidator('param', type({ taxon: 'string', object_category: 'string' })),
    sValidator(
      'query',
      type({
        'slim?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    sValidator('param', type({ taxon2: 'string', taxon1: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    sValidator('param', type({ taxon2: 'string', taxon1: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
