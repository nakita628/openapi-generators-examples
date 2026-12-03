import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const typebotsHandler = new Hono()
  .get(
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    sValidator(
      'param',
      type({ typebotId: 'string', resultId: 'string', blockId: 'string', fileName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/:mediaId',
    sValidator('param', type({ typebotId: 'string', mediaId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    sValidator('param', type({ typebotId: 'string', mediaId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
