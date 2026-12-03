import { Elysia, t } from 'elysia'
import { SmsModel } from './model'

export const sms = new Elysia()
  .put('/sms/cancel-all', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Cancel all Scheduled Messages',
      operationId: 'Cancel all Scheduled Messages',
    },
  })
  .get('/sms/email-sms', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'List of Email-to-SMS Allowed Address',
      description: 'Get list of allowed email addresses.',
      operationId: 'List of Email-to-SMS Allowed Address',
    },
  })
  .post('/sms/email-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.CreateEmailToSMSAllowedAddressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Create Email to SMS Allowed Address',
      description: 'Create an allowed email address.',
      operationId: 'Create Email to SMS Allowed Address',
      security: [{ basic: [] }],
    },
  })
  .get('/sms/email-sms-stripped-strings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'List Stripped Strings',
      operationId: 'List Stripped Strings',
    },
  })
  .post('/sms/email-sms-stripped-strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.CreateStrippedStringBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Create Stripped String',
      operationId: 'Create Stripped String',
    },
  })
  .get('/sms/email-sms-stripped-strings/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.FindSpecificStrippedStringParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Find Specific Stripped String',
      operationId: 'Find Specific Stripped String',
    },
  })
  .put('/sms/email-sms-stripped-strings/:rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmsModel.UpdateStrippedStringParams,
    body: SmsModel.UpdateStrippedStringBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Update Stripped String',
      operationId: 'Update Stripped String',
    },
  })
  .delete('/sms/email-sms-stripped-strings/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.DeleteStrippedStringParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Delete Stripped String',
      operationId: 'Delete Stripped String',
    },
  })
  .get('/sms/email-sms/:email_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.GetSpecificEmailToSMSAllowedAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Get specific Email-to-SMS Allowed Address',
      description: 'Get a specific allowed email address.',
      operationId: 'Get specific Email-to-SMS Allowed Address',
    },
  })
  .put('/sms/email-sms/:email_address_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmsModel.UpdateEmailToSMSAllowedAddressParams,
    body: SmsModel.UpdateEmailToSMSAllowedAddressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Update Email-to-SMS Allowed Address',
      description: 'Update a specific allowed email address.',
      operationId: 'Update Email-to-SMS Allowed Address',
      security: [{ basic: [] }],
    },
  })
  .delete('/sms/email-sms/:email_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.DeleteEmailToSMSAllowedAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Delete Email-to-SMS Allowed Address',
      description: 'Delete a specific allowed email address.',
      operationId: 'Delete Email-to-SMS Allowed Address',
    },
  })
  .get('/sms/history/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.ExportSMSHistoryParams,
    response: { 200: t.Void() },
    detail: { tags: ['SMS'], summary: 'Export SMS History', operationId: 'Export SMS History' },
  })
  .get('/sms/inbound', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Get all Inbound SMS - Pull',
      operationId: 'Get all Inbound SMS - Pull',
    },
  })
  .post('/sms/inbound', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.AddATestInboundSMSBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Add a Test Inbound SMS',
      operationId: 'Add a Test Inbound SMS',
    },
  })
  .put('/sms/inbound-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.MarkAllInboundSMSAsReadBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Mark all Inbound SMS as read',
      operationId: 'Mark all Inbound SMS as read',
    },
  })
  .put('/sms/inbound-read/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.MarkASpecificInboundSMSAsReadParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Mark a specific Inbound SMS as read',
      operationId: 'Mark a specific Inbound SMS as read',
    },
  })
  .get('/sms/inbound/:outbound_message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.GetSpecificInboundPullParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Get Specific Inbound - Pull',
      operationId: 'Get Specific Inbound - Pull',
    },
  })
  .post('/sms/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.postSmsPriceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Calculate Price',
      operationId: 'postSmsPrice',
      security: [{ basic: [] }],
    },
  })
  .get('/sms/receipts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['SMS'], summary: 'Get all Delivery Receipts', operationId: 'getSmsReceipts' },
  })
  .post('/sms/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.postSmsReceiptsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Add a Test Delivery Receipt',
      operationId: 'postSmsReceipts',
    },
  })
  .put('/sms/receipts-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.MarkDeliveryReceiptsAsReadBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Mark Delivery Receipts as read',
      operationId: 'Mark Delivery Receipts as read',
    },
  })
  .get('/sms/receipts/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.GetASpecificDeliveryReceiptParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Get a Specific Delivery Receipt',
      operationId: 'Get a Specific Delivery Receipt',
    },
  })
  .post('/sms/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.SendAnSMSBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Send an SMS',
      description: 'You can post **up to 1000 messages** with each API call.',
      operationId: 'Send an SMS',
      security: [{ basic: [] }],
    },
  })
  .get('/sms/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Templates'],
      summary: 'List of Templates',
      description: 'Get list of templates.',
      operationId: 'List of Templates',
    },
  })
  .post('/sms/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsModel.CreateATemplateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Templates'],
      summary: 'Create a Template',
      description: 'Create new template.',
      operationId: 'Create a Template',
      security: [{ basic: [] }],
    },
  })
  .put('/sms/templates/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmsModel.UpdateATemplateParams,
    body: SmsModel.UpdateATemplateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Templates'],
      summary: 'Update a Template',
      operationId: 'Update a Template',
      security: [{ basic: [] }],
    },
  })
  .delete('/sms/templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.DeleteATemplateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Templates'],
      summary: 'Delete a Template',
      operationId: 'Delete a Template',
    },
  })
  .put('/sms/:message_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsModel.CancelAScheduledMessageParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS'],
      summary: 'Cancel a Scheduled Message',
      operationId: 'Cancel a Scheduled Message',
    },
  })
