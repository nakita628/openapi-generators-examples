import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomationsEmailReceipt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsEmailReceipt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsEmailReceiptRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsEmailReceiptRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.Number,
          action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
          action_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action Address.' }),
          ),
          enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
          match_type: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          ),
          rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsEmailReceiptRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxInbound: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action' }),
          action_address: Schema.String.annotate({ description: 'Action Address' }),
          dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enable' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInboundInboundRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbound_rule_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsFaxInboundInboundRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.Number,
          action: Schema.String.annotate({ description: 'Action' }),
          action_address: Schema.String.annotate({ description: 'Action Address' }),
          dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enable' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxInboundInboundRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbound_rule_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 2,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceiptsRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsFaxReceiptsRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.Number,
          action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
          action_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action Address.' }),
          ),
          enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
          match_type: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          ),
          rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxReceiptsRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsInbound: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          dedicated_number: Schema.Number.annotate({ description: 'Dedicated Number.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
          message_search_type: Schema.Number.annotate({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              message_search_term: 'My Search Term',
              message_search_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInboundInboundRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbound_rule_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsInboundInboundRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.Number,
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          dedicated_number: Schema.String.annotate({ description: 'Dedicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
          message_search_type: Schema.Number.annotate({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsInboundInboundRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbound_rule_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ receipt_rule_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.Number,
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ receipt_rule_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsVoiceReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ receipt_rule_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.Number,
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ receipt_rule_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
