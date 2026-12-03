import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const esHandler = new Hono()
  .get(
    '/es/blog/:pageName:mediaTypeExtension',
    sValidator('param', z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    sValidator('param', z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    sValidator('param', z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    sValidator('param', z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    sValidator(
      'param',
      z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
