import { Elysia, t } from 'elysia'
import { WhatsappCampStatsSchema, VariablesItemsSchema } from '../../components/schemas'
import { WhatsappcampaignsModel } from './model'

export const whatsappcampaigns = new Elysia()
  .model({ WhatsappCampStats: WhatsappCampStatsSchema, VariablesItems: VariablesItemsSchema })
  .get('/whatsappCampaigns', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhatsappcampaignsModel.getWhatsAppCampaignsQuery,
    response: {
      200: WhatsappcampaignsModel.getWhatsAppCampaignsResponse200,
      400: WhatsappcampaignsModel.getWhatsAppCampaignsResponse400,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Return all your created WhatsApp campaigns',
      description:
        'Retrieve a paginated list of all your WhatsApp campaigns with their statistics and metadata. Results can be filtered by creation date range using startDate and endDate, with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
      operationId: 'getWhatsAppCampaigns',
    },
  })
  .post('/whatsappCampaigns', ({ body }) => { throw new Error('Not implemented') }, {
    body: WhatsappcampaignsModel.createWhatsAppCampaignBody,
    response: {
      201: WhatsappcampaignsModel.createWhatsAppCampaignResponse201,
      400: WhatsappcampaignsModel.createWhatsAppCampaignResponse400,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Create and Send a WhatsApp campaign',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      operationId: 'createWhatsAppCampaign',
    },
  })
  .get('/whatsappCampaigns/config', () => { throw new Error('Not implemented') }, {
    response: {
      200: WhatsappcampaignsModel.getWhatsAppConfigResponse200,
      400: WhatsappcampaignsModel.getWhatsAppConfigResponse400,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Get your WhatsApp API account information',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      operationId: 'getWhatsAppConfig',
    },
  })
  .post('/whatsappCampaigns/template', ({ body }) => { throw new Error('Not implemented') }, {
    body: WhatsappcampaignsModel.createWhatsAppTemplateBody,
    response: {
      201: WhatsappcampaignsModel.createWhatsAppTemplateResponse201,
      400: WhatsappcampaignsModel.createWhatsAppTemplateResponse400,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Create a WhatsApp template',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      operationId: 'createWhatsAppTemplate',
    },
  })
  .get('/whatsappCampaigns/template-list', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhatsappcampaignsModel.getWhatsAppTemplatesQuery,
    response: {
      200: WhatsappcampaignsModel.getWhatsAppTemplatesResponse200,
      400: WhatsappcampaignsModel.getWhatsAppTemplatesResponse400,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Return all your created WhatsApp templates',
      description:
        'Retrieve a paginated list of all your WhatsApp templates with their status, category, language, and metadata. Results can be filtered by creation date range and optionally by source (Automation or Conversations), with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
      operationId: 'getWhatsAppTemplates',
    },
  })
  .post('/whatsappCampaigns/template/approval/:templateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappcampaignsModel.sendWhatsAppTemplateApprovalParams,
    response: {
      200: t.Void(),
      400: WhatsappcampaignsModel.sendWhatsAppTemplateApprovalResponse400,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Send your WhatsApp template for approval',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      operationId: 'sendWhatsAppTemplateApproval',
    },
  })
  .get('/whatsappCampaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappcampaignsModel.getWhatsAppCampaignParams,
    response: {
      200: WhatsappcampaignsModel.getWhatsAppCampaignResponse200,
      400: WhatsappcampaignsModel.getWhatsAppCampaignResponse400,
      404: WhatsappcampaignsModel.getWhatsAppCampaignResponse404,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Get a WhatsApp campaign',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      operationId: 'getWhatsAppCampaign',
    },
  })
  .put('/whatsappCampaigns/:campaignId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WhatsappcampaignsModel.updateWhatsAppCampaignParams,
    body: WhatsappcampaignsModel.updateWhatsAppCampaignBody,
    response: { 204: t.Void(), 400: WhatsappcampaignsModel.updateWhatsAppCampaignResponse400 },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Update a WhatsApp campaign',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      operationId: 'updateWhatsAppCampaign',
    },
  })
  .delete('/whatsappCampaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappcampaignsModel.deleteWhatsAppCampaignParams,
    response: {
      204: t.Void(),
      400: WhatsappcampaignsModel.deleteWhatsAppCampaignResponse400,
      404: WhatsappcampaignsModel.deleteWhatsAppCampaignResponse404,
    },
    detail: {
      tags: ['WhatsApp Campaigns'],
      summary: 'Delete a WhatsApp campaign',
      description:
        'Delete a WhatsApp campaign by its campaign ID. The campaign must exist; if the campaign ID is not found, a 404 error is returned. This action is permanent and cannot be undone.',
      operationId: 'deleteWhatsAppCampaign',
    },
  })
