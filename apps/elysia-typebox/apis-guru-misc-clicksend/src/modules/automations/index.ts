import { Elysia, t } from 'elysia'
import { AutomationsModel } from './model'

export const automations = new Elysia()
  .get('/automations/email/receipt', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'List Rules',
      operationId: 'getAutomationsEmailReceipt',
    },
  })
  .post('/automations/email/receipt', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationsModel.postAutomationsEmailReceiptBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Create a New Rule',
      operationId: 'postAutomationsEmailReceipt',
    },
  })
  .get('/automations/email/receipt/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.getAutomationsEmailReceiptByRule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
      operationId: 'getAutomationsEmailReceiptByRule_id',
    },
  })
  .put('/automations/email/receipt/:rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.putAutomationsEmailReceiptByRule_idParams,
    body: AutomationsModel.putAutomationsEmailReceiptByRule_idBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Update a Rule',
      operationId: 'putAutomationsEmailReceiptByRule_id',
    },
  })
  .delete('/automations/email/receipt/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.deleteAutomationsEmailReceiptByRule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Delete a Rule',
      operationId: 'deleteAutomationsEmailReceiptByRule_id',
    },
  })
  .get('/automations/fax/inbound', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'List rules',
      operationId: 'getAutomationsFaxInbound',
    },
  })
  .post('/automations/fax/inbound', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationsModel.postAutomationsFaxInboundBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
      operationId: 'postAutomationsFaxInbound',
    },
  })
  .get('/automations/fax/inbound/:inbound_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.getAutomationsFaxInboundByInbound_rule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
      operationId: 'getAutomationsFaxInboundByInbound_rule_id',
    },
  })
  .put('/automations/fax/inbound/:inbound_rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.putAutomationsFaxInboundByInbound_rule_idParams,
    body: AutomationsModel.putAutomationsFaxInboundByInbound_rule_idBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Update a rule',
      operationId: 'putAutomationsFaxInboundByInbound_rule_id',
    },
  })
  .delete('/automations/fax/inbound/:inbound_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.deleteAutomationsFaxInboundByInbound_rule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Delete a rule',
      operationId: 'deleteAutomationsFaxInboundByInbound_rule_id',
    },
  })
  .get('/automations/fax/receipts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Automation Rules'], summary: 'List Rules', operationId: 'List Rules' },
  })
  .post('/automations/fax/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationsModel.CreateANewRuleBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Create a New Rule',
      operationId: 'Create a New Rule',
    },
  })
  .get('/automations/fax/receipts/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.GetASpecificRuleParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
      operationId: 'Get a Specific Rule',
    },
  })
  .put('/automations/fax/receipts/:rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.UpdateARuleParams,
    body: AutomationsModel.UpdateARuleBody,
    response: { 200: t.Void() },
    detail: { tags: ['Automation Rules'], summary: 'Update a Rule', operationId: 'Update a Rule' },
  })
  .delete('/automations/fax/receipts/:rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.DeleteARuleParams,
    response: { 200: t.Void() },
    detail: { tags: ['Automation Rules'], summary: 'Delete a Rule', operationId: 'Delete a Rule' },
  })
  .get('/automations/sms/inbound', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Automation Rules'], summary: 'List rules', operationId: 'List rules' },
  })
  .post('/automations/sms/inbound', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationsModel.CreateANewRuleBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
      operationId: 'Create a new rule',
    },
  })
  .get('/automations/sms/inbound/:inbound_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.GetASpecificRuleParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
      operationId: 'Get a specific rule',
    },
  })
  .put('/automations/sms/inbound/:inbound_rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.UpdateARuleParams,
    body: AutomationsModel.UpdateARuleBody,
    response: { 200: t.Void() },
    detail: { tags: ['Automation Rules'], summary: 'Update a rule', operationId: 'Update a rule' },
  })
  .delete('/automations/sms/inbound/:inbound_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.DeleteARuleParams,
    response: { 200: t.Void() },
    detail: { tags: ['Automation Rules'], summary: 'Delete a rule', operationId: 'Delete a rule' },
  })
  .get('/automations/sms/receipts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'List rules',
      operationId: 'getAutomationsSmsReceipts',
    },
  })
  .post('/automations/sms/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationsModel.postAutomationsSmsReceiptsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
      operationId: 'postAutomationsSmsReceipts',
    },
  })
  .get('/automations/sms/receipts/:receipt_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.getAutomationsSmsReceiptsByReceipt_rule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
      operationId: 'getAutomationsSmsReceiptsByReceipt_rule_id',
    },
  })
  .put('/automations/sms/receipts/:receipt_rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.putAutomationsSmsReceiptsByReceipt_rule_idParams,
    body: AutomationsModel.putAutomationsSmsReceiptsByReceipt_rule_idBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Update a rule',
      operationId: 'putAutomationsSmsReceiptsByReceipt_rule_id',
    },
  })
  .delete('/automations/sms/receipts/:receipt_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.deleteAutomationsSmsReceiptsByReceipt_rule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Delete a rule',
      operationId: 'deleteAutomationsSmsReceiptsByReceipt_rule_id',
    },
  })
  .get('/automations/voice/receipts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'List rules',
      operationId: 'getAutomationsVoiceReceipts',
    },
  })
  .post('/automations/voice/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: AutomationsModel.postAutomationsVoiceReceiptsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
      operationId: 'postAutomationsVoiceReceipts',
    },
  })
  .get('/automations/voice/receipts/:receipt_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.getAutomationsVoiceReceiptsByReceipt_rule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
      operationId: 'getAutomationsVoiceReceiptsByReceipt_rule_id',
    },
  })
  .put('/automations/voice/receipts/:receipt_rule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.putAutomationsVoiceReceiptsByReceipt_rule_idParams,
    body: AutomationsModel.putAutomationsVoiceReceiptsByReceipt_rule_idBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Update a rule',
      operationId: 'putAutomationsVoiceReceiptsByReceipt_rule_id',
    },
  })
  .delete('/automations/voice/receipts/:receipt_rule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.deleteAutomationsVoiceReceiptsByReceipt_rule_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Automation Rules'],
      summary: 'Delete a rule',
      operationId: 'deleteAutomationsVoiceReceiptsByReceipt_rule_id',
    },
  })
