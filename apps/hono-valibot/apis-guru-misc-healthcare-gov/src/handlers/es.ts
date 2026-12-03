import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const esHandler = new Hono()
  .get(
    '/es/blog/:pageName:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    sValidator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    sValidator(
      'param',
      v.object({ mediaTypeExtension: v.literal('.json'), stateName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
