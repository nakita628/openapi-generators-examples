import { Elysia, t } from 'elysia'
import { EmailModel } from './model'

export const email = new Elysia()
  .put('/email/address-verify/:email_address_id/send', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.SendVerificationTokenParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Send Verification Token',
      operationId: 'Send Verification Token',
    },
  })
  .put('/email/address-verify/:email_address_id/verify/:activation_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.VerifyAllowedEmailAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Verify Allowed Email Address',
      operationId: 'Verify Allowed Email Address',
    },
  })
  .get('/email/addresses', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get All Allowed Email Addresses',
      operationId: 'Get All Allowed Email Addresses',
    },
  })
  .post('/email/addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailModel.CreateAllowedEmailAddressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Create Allowed Email Address',
      operationId: 'Create Allowed Email Address',
    },
  })
  .get('/email/addresses/:email_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.GetSpecificAllowedEmailAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get Specific Allowed Email Address',
      operationId: 'Get Specific Allowed Email Address',
    },
  })
  .delete('/email/addresses/:email_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.DeleteAllowedEmailAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Delete Allowed Email Address',
      operationId: 'Delete Allowed Email Address',
    },
  })
  .get('/email/history', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactional Email'],
      summary: 'Email History',
      operationId: 'Email History',
    },
  })
  .get('/email/history/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.ExportHistoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactional Email'],
      summary: 'Export History',
      operationId: 'Export History',
    },
  })
  .get('/email/master-templates', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get All Master Email Templates',
      operationId: 'Get All Master Email Templates',
    },
  })
  .get('/email/master-templates-categories', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get All Master Template Categories',
      operationId: 'Get All Master Template Categories',
    },
  })
  .get('/email/master-templates-categories/:category_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.GetSpecificEmailTemplateCategoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Template Category',
      operationId: 'Get Specific Email Template Category',
    },
  })
  .get('/email/master-templates-categories/:category_id/master-templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.GetAllTemplatesForCategoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get All Templates For Category',
      operationId: 'Get All Templates For Category',
    },
  })
  .get('/email/master-templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.GetSpecificMasterTemplateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get Specific Master Template',
      operationId: 'Get Specific Master Template',
    },
  })
  .post('/email/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailModel.EmailPriceBody,
    response: { 200: t.Void() },
    detail: { tags: ['Transactional Email'], summary: 'Email Price', operationId: 'Email Price' },
  })
  .post('/email/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailModel.postEmailReceiptsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactional Email'],
      summary: 'Add a Test Delivery Receipt',
      operationId: 'postEmailReceipts',
    },
  })
  .post('/email/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailModel.EmailSendBody,
    response: { 200: t.Void() },
    detail: { tags: ['Transactional Email'], summary: 'Email Send', operationId: 'Email Send' },
  })
  .get('/email/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get All Email Templates',
      operationId: 'Get All Email Templates',
    },
  })
  .post('/email/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailModel.CreateNewEmailTemplateFromMasterTemplateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Create New Email Template from Master Template',
      operationId: 'Create New Email Template from Master Template',
    },
  })
  .post('/email/templates-images/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailModel.UploadImageToSpecificTemplateParams,
    body: EmailModel.UploadImageToSpecificTemplateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Upload Image to Specific Template',
      operationId: 'Upload Image to Specific Template',
    },
  })
  .get('/email/templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.GetSpecificEmailTemplateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Template',
      operationId: 'Get Specific Email Template',
    },
  })
  .put('/email/templates/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailModel.UpdateAnEmailTemplateParams,
    body: EmailModel.UpdateAnEmailTemplateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Update an Email Template',
      operationId: 'Update an Email Template',
      security: [{ basic: [] }],
    },
  })
  .delete('/email/templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailModel.DeleteEmailTemplateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Delete Email Template',
      operationId: 'Delete Email Template',
    },
  })
