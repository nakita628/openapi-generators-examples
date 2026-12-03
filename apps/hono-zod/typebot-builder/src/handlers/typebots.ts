import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const typebotsHandler = new Hono()
  .get(
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    sValidator(
      'param',
      z.object({
        typebotId: z.string(),
        resultId: z.string(),
        blockId: z.string(),
        fileName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/:mediaId',
    sValidator('param', z.object({ typebotId: z.string(), mediaId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    sValidator('param', z.object({ typebotId: z.string(), mediaId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
