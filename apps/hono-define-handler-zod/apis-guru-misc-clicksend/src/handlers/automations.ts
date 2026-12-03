import { Hono } from 'hono'
import {
  getAutomationsEmailReceiptHandler,
  postAutomationsEmailReceiptHandler,
  getAutomationsEmailReceiptRuleIdHandler,
  putAutomationsEmailReceiptRuleIdHandler,
  deleteAutomationsEmailReceiptRuleIdHandler,
  getAutomationsFaxInboundHandler,
  postAutomationsFaxInboundHandler,
  getAutomationsFaxInboundInboundRuleIdHandler,
  putAutomationsFaxInboundInboundRuleIdHandler,
  deleteAutomationsFaxInboundInboundRuleIdHandler,
  getAutomationsFaxReceiptsHandler,
  postAutomationsFaxReceiptsHandler,
  getAutomationsFaxReceiptsRuleIdHandler,
  putAutomationsFaxReceiptsRuleIdHandler,
  deleteAutomationsFaxReceiptsRuleIdHandler,
  getAutomationsSmsInboundHandler,
  postAutomationsSmsInboundIndexHandler,
  getAutomationsSmsInboundInboundRuleIdHandler,
  putAutomationsSmsInboundInboundRuleIdHandler,
  deleteAutomationsSmsInboundInboundRuleIdHandler,
  getAutomationsSmsReceiptsHandler,
  postAutomationsSmsReceiptsHandler,
  getAutomationsSmsReceiptsReceiptRuleIdHandler,
  putAutomationsSmsReceiptsReceiptRuleIdHandler,
  deleteAutomationsSmsReceiptsReceiptRuleIdHandler,
  getAutomationsVoiceReceiptsHandler,
  postAutomationsVoiceReceiptsHandler,
  getAutomationsVoiceReceiptsReceiptRuleIdHandler,
  putAutomationsVoiceReceiptsReceiptRuleIdHandler,
  deleteAutomationsVoiceReceiptsReceiptRuleIdHandler,
} from '../routes'

export const automationsHandler = new Hono()
  .get(
    '/automations/email/receipt',
    getAutomationsEmailReceiptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/email/receipt',
    postAutomationsEmailReceiptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/email/receipt/:rule_id',
    getAutomationsEmailReceiptRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automations/email/receipt/:rule_id',
    putAutomationsEmailReceiptRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/email/receipt/:rule_id',
    deleteAutomationsEmailReceiptRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/fax/inbound',
    getAutomationsFaxInboundHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/fax/inbound',
    postAutomationsFaxInboundHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/fax/inbound/:inbound_rule_id',
    getAutomationsFaxInboundInboundRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automations/fax/inbound/:inbound_rule_id',
    putAutomationsFaxInboundInboundRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/fax/inbound/:inbound_rule_id',
    deleteAutomationsFaxInboundInboundRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/fax/receipts',
    getAutomationsFaxReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/fax/receipts',
    postAutomationsFaxReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/fax/receipts/:rule_id',
    getAutomationsFaxReceiptsRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automations/fax/receipts/:rule_id',
    putAutomationsFaxReceiptsRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/fax/receipts/:rule_id',
    deleteAutomationsFaxReceiptsRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/sms/inbound',
    getAutomationsSmsInboundHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/sms/inbound/',
    postAutomationsSmsInboundIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/sms/inbound/:inbound_rule_id',
    getAutomationsSmsInboundInboundRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automations/sms/inbound/:inbound_rule_id',
    putAutomationsSmsInboundInboundRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/sms/inbound/:inbound_rule_id',
    deleteAutomationsSmsInboundInboundRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/sms/receipts',
    getAutomationsSmsReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/sms/receipts',
    postAutomationsSmsReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/sms/receipts/:receipt_rule_id',
    getAutomationsSmsReceiptsReceiptRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automations/sms/receipts/:receipt_rule_id',
    putAutomationsSmsReceiptsReceiptRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/sms/receipts/:receipt_rule_id',
    deleteAutomationsSmsReceiptsReceiptRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/voice/receipts',
    getAutomationsVoiceReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/voice/receipts',
    postAutomationsVoiceReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/voice/receipts/:receipt_rule_id',
    getAutomationsVoiceReceiptsReceiptRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automations/voice/receipts/:receipt_rule_id',
    putAutomationsVoiceReceiptsReceiptRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/voice/receipts/:receipt_rule_id',
    deleteAutomationsVoiceReceiptsReceiptRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
