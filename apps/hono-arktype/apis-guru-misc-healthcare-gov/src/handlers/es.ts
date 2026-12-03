import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const esHandler = new Hono()
  .get(
    '/es/blog/:pageName:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'", pageName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'", pageName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'", pageName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'", pageName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    sValidator('param', type({ mediaTypeExtension: "'.json'", stateName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
