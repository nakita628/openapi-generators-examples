import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const typebotsHandler = new Hono()
  .get(
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String,
          resultId: Schema.String,
          blockId: Schema.String,
          fileName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/:mediaId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, mediaId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, mediaId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
