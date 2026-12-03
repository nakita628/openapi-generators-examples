import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CollectionTypeSchema } from '../components'

export const userViewsHandler = new Hono()
  .get(
    '/UserViews',
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        includeExternalContent: z.stringbool().exactOptional(),
        presetViews: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CollectionTypeSchema),
          )
          .exactOptional(),
        includeHidden: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/UserViews/GroupingOptions',
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
