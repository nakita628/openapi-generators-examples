import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const typebotsHandler = new Hono()
  .get(
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    sValidator(
      'param',
      v.object({
        typebotId: v.string(),
        resultId: v.string(),
        blockId: v.string(),
        fileName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/:mediaId',
    sValidator('param', v.object({ typebotId: v.string(), mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    sValidator('param', v.object({ typebotId: v.string(), mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
