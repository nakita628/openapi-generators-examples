import { Elysia } from 'elysia'
import { MessageTemplatesModel } from './model'

export const messageTemplates = new Elysia()
  .get('/:Version/:WABA-ID/message_templates', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MessageTemplatesModel.getTemplateByNameDefaultFieldsParams,
    query: MessageTemplatesModel.getTemplateByNameDefaultFieldsQuery,
    headers: MessageTemplatesModel.getTemplateByNameDefaultFieldsHeaders,
    response: { 200: MessageTemplatesModel.getTemplateByNameDefaultFieldsResponse200 },
    detail: {
      tags: ['Templates'],
      summary: 'Get template by name (default fields)',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
      operationId: 'getTemplateByNameDefaultFields',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:WABA-ID/message_templates', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MessageTemplatesModel.createAuthenticationTemplateWOtpCopyCodeButtonParams,
    headers: MessageTemplatesModel.createAuthenticationTemplateWOtpCopyCodeButtonHeaders,
    body: MessageTemplatesModel.createAuthenticationTemplateWOtpCopyCodeButtonBody,
    response: {
      200: MessageTemplatesModel.createAuthenticationTemplateWOtpCopyCodeButtonResponse200,
    },
    detail: {
      tags: ['Flows', 'Send Flow'],
      summary: 'Create authentication template w/ OTP copy code button',
      description:
        '- Guide: [Authentication Templates with OTP Buttons](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/authentication-templates/authentication-templates)\n- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
      operationId: 'createAuthenticationTemplateWOtpCopyCodeButton',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:WABA-ID/message_templates', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MessageTemplatesModel.deleteTemplateByNameParams,
    query: MessageTemplatesModel.deleteTemplateByNameQuery,
    headers: MessageTemplatesModel.deleteTemplateByNameHeaders,
    response: { 200: MessageTemplatesModel.deleteTemplateByNameResponse200 },
    detail: {
      tags: ['Templates'],
      summary: 'Delete template by name',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
      operationId: 'deleteTemplateByName',
      security: [{ bearerAuth: [] }],
    },
  })
