import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const typebotsHandler = new Hono()
  .get(
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    tbValidator(
      'param',
      Type.Object({
        typebotId: Type.String(),
        resultId: Type.String(),
        blockId: Type.String(),
        fileName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/:mediaId',
    tbValidator('param', Type.Object({ typebotId: Type.String(), mediaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    tbValidator('param', Type.Object({ typebotId: Type.String(), mediaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
