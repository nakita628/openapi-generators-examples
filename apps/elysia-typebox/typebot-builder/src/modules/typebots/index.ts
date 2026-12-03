import { Elysia, t } from 'elysia'
import { TypebotsModel } from './model'

export const typebots = new Elysia()
  .get('/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TypebotsModel.resultsGetResultBlockFileParams,
    response: {
      302: t.Void(),
      400: TypebotsModel.resultsGetResultBlockFileResponse400,
      401: TypebotsModel.resultsGetResultBlockFileResponse401,
      403: TypebotsModel.resultsGetResultBlockFileResponse403,
      404: TypebotsModel.resultsGetResultBlockFileResponse404,
      500: TypebotsModel.resultsGetResultBlockFileResponse500,
    },
    detail: {
      tags: [],
      operationId: 'results.getResultBlockFile',
      security: [{ Authorization: [] }],
    },
  })
  .get('/typebots/:typebotId/whatsapp/media/:mediaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TypebotsModel.whatsAppGetWhatsAppMediaParams,
    response: {
      200: t.Void(),
      400: TypebotsModel.whatsAppGetWhatsAppMediaResponse400,
      401: TypebotsModel.whatsAppGetWhatsAppMediaResponse401,
      403: TypebotsModel.whatsAppGetWhatsAppMediaResponse403,
      404: TypebotsModel.whatsAppGetWhatsAppMediaResponse404,
      500: TypebotsModel.whatsAppGetWhatsAppMediaResponse500,
    },
    detail: {
      tags: [],
      operationId: 'whatsApp.getWhatsAppMedia',
      security: [{ Authorization: [] }],
    },
  })
  .get('/typebots/:typebotId/whatsapp/media/preview/:mediaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TypebotsModel.whatsAppGetWhatsAppMediaPreviewParams,
    response: {
      200: t.Void(),
      400: TypebotsModel.whatsAppGetWhatsAppMediaPreviewResponse400,
      401: TypebotsModel.whatsAppGetWhatsAppMediaPreviewResponse401,
      403: TypebotsModel.whatsAppGetWhatsAppMediaPreviewResponse403,
      404: TypebotsModel.whatsAppGetWhatsAppMediaPreviewResponse404,
      500: TypebotsModel.whatsAppGetWhatsAppMediaPreviewResponse500,
    },
    detail: {
      tags: [],
      operationId: 'whatsApp.getWhatsAppMediaPreview',
      security: [{ Authorization: [] }],
    },
  })
