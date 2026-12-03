import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomationsEmailReceipt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsEmailReceipt: t.procedure
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe('Match Type. 0=All reports.'),
        rule_name: type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsEmailReceiptRuleId: t.procedure.input(type({ rule_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAutomationsEmailReceiptRuleId: t.procedure
    .input(
      type({
        rule_id: 'number',
        'action?': type('string').describe('Action.'),
        'action_address?': type('string').describe('Action Address.'),
        'enabled?': type('number').describe('Enabled.'),
        'match_type?': type('number').describe('Match Type. 0=All reports.'),
        'rule_name?': type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsEmailReceiptRuleId: t.procedure
    .input(type({ rule_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxInbound: t.procedure
    .input(
      type({
        action: type('string').describe('Action'),
        action_address: type('string').describe('Action Address'),
        dedicated_number: type('string').describe('Decicated Number'),
        enabled: type('number').describe('Enable'),
        rule_name: type('string').describe('Rule Name'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInboundInboundRuleId: t.procedure
    .input(type({ inbound_rule_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsFaxInboundInboundRuleId: t.procedure
    .input(
      type({
        inbound_rule_id: 'number',
        action: type('string').describe('Action'),
        action_address: type('string').describe('Action Address'),
        dedicated_number: type('string').describe('Decicated Number'),
        enabled: type('number').describe('Enable'),
        rule_name: type('string').describe('Rule Name'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxInboundInboundRuleId: t.procedure
    .input(type({ inbound_rule_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxReceipts: t.procedure
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe('Match Type. 0=All reports.'),
        rule_name: type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceiptsRuleId: t.procedure.input(type({ rule_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAutomationsFaxReceiptsRuleId: t.procedure
    .input(
      type({
        rule_id: 'number',
        'action?': type('string').describe('Action.'),
        'action_address?': type('string').describe('Action Address.'),
        'enabled?': type('number').describe('Enabled.'),
        'match_type?': type('number').describe('Match Type. 0=All reports.'),
        'rule_name?': type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxReceiptsRuleId: t.procedure
    .input(type({ rule_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsInbound: t.procedure
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        dedicated_number: type('number').describe('Dedicated Number.'),
        enabled: type('number').describe('Enabled.'),
        message_search_term: type('string').describe('Message Search Term.'),
        message_search_type: type('number').describe(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInboundInboundRuleId: t.procedure
    .input(type({ inbound_rule_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsInboundInboundRuleId: t.procedure
    .input(
      type({
        inbound_rule_id: 'number',
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        dedicated_number: type('string').describe('Dedicated Number'),
        enabled: type('number').describe('Enabled.'),
        message_search_term: type('string').describe('Message Search Term.'),
        message_search_type: type('number').describe(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsInboundInboundRuleId: t.procedure
    .input(type({ inbound_rule_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsReceipts: t.procedure
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(type({ receipt_rule_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(
      type({
        receipt_rule_id: 'number',
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(type({ receipt_rule_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsVoiceReceipts: t.procedure
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(type({ receipt_rule_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(
      type({
        receipt_rule_id: 'number',
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(type({ receipt_rule_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
