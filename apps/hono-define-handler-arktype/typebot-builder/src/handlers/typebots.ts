import { Hono } from 'hono'
import {
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameHandler,
  getTypebotsTypebotIdWhatsappMediaMediaIdHandler,
  getTypebotsTypebotIdWhatsappMediaPreviewMediaIdHandler,
} from '../routes'

export const typebotsHandler = new Hono()
  .get(
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/:mediaId',
    getTypebotsTypebotIdWhatsappMediaMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    getTypebotsTypebotIdWhatsappMediaPreviewMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
