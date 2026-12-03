import { Elysia } from 'elysia'
import { WhatsappModel } from './model'

export const whatsapp = new Elysia()
  .post('/whatsapp/sendMessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: WhatsappModel.sendWhatsappMessageBody,
    response: {
      201: WhatsappModel.sendWhatsappMessageResponse201,
      400: WhatsappModel.sendWhatsappMessageResponse400,
    },
    detail: {
      tags: ['Transactional WhatsApp'],
      summary: 'Send a WhatsApp message',
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\nThis endpoint is used to send a WhatsApp message. <br/>(**The first message you send using the API must contain a Template ID. You must create a template on WhatsApp on the Brevo platform to fetch the Template ID.**)',
      operationId: 'sendWhatsappMessage',
    },
  })
  .get('/whatsapp/statistics/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhatsappModel.getWhatsappEventReportQuery,
    response: {
      200: WhatsappModel.getWhatsappEventReportResponse200,
      400: WhatsappModel.getWhatsappEventReportResponse400,
    },
    detail: {
      tags: ['Transactional WhatsApp'],
      summary: 'Get all your WhatsApp activity (unaggregated events)',
      description:
        'This endpoint will show the unaggregated statistics for WhatsApp activity (30 days by default if `startDate` and `endDate` or `days` is not passed. The date range can not exceed 90 days)',
      operationId: 'getWhatsappEventReport',
    },
  })
