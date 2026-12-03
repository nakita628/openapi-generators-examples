import { t, type UnwrapSchema } from 'elysia'

export const AutomationsModel = {
  postAutomationsEmailReceiptBody: t.Object(
    {
      action: t.String({ description: 'Action.' }),
      action_address: t.String({ description: 'Action Address.' }),
      enabled: t.Number({ description: 'Enabled.' }),
      match_type: t.Number({ description: 'Match Type. 0=All reports.' }),
      rule_name: t.String({ description: 'Rule Name.' }),
    },
    {
      example: {
        action: 'URL',
        action_address: 'http://yourdomain.com',
        enabled: 1,
        match_type: 0,
        rule_name: 'My Rule',
      },
    },
  ),
  getAutomationsEmailReceiptByRule_idParams: t.Object({ rule_id: t.Number() }),
  putAutomationsEmailReceiptByRule_idParams: t.Object({ rule_id: t.Number() }),
  putAutomationsEmailReceiptByRule_idBody: t.Object(
    {
      action: t.Optional(t.String({ description: 'Action.' })),
      action_address: t.Optional(t.String({ description: 'Action Address.' })),
      enabled: t.Optional(t.Number({ description: 'Enabled.' })),
      match_type: t.Optional(t.Number({ description: 'Match Type. 0=All reports.' })),
      rule_name: t.Optional(t.String({ description: 'Rule Name.' })),
    },
    {
      example: {
        action: 'URL',
        action_address: 'http://yourdomain.com',
        enabled: 1,
        match_type: 0,
        rule_name: 'My Rule',
      },
    },
  ),
  deleteAutomationsEmailReceiptByRule_idParams: t.Object({ rule_id: t.Number() }),
  postAutomationsFaxInboundBody: t.Object(
    {
      action: t.String({ description: 'Action' }),
      action_address: t.String({ description: 'Action Address' }),
      dedicated_number: t.String({ description: 'Decicated Number' }),
      enabled: t.Number({ description: 'Enable' }),
      rule_name: t.String({ description: 'Rule Name' }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'email@domain.com',
        dedicated_number: '+61298441484',
        enabled: 1,
        rule_name: 'Rule Name',
      },
    },
  ),
  getAutomationsFaxInboundByInbound_rule_idParams: t.Object({ inbound_rule_id: t.Number() }),
  putAutomationsFaxInboundByInbound_rule_idParams: t.Object({ inbound_rule_id: t.Number() }),
  putAutomationsFaxInboundByInbound_rule_idBody: t.Object(
    {
      action: t.String({ description: 'Action' }),
      action_address: t.String({ description: 'Action Address' }),
      dedicated_number: t.String({ description: 'Decicated Number' }),
      enabled: t.Number({ description: 'Enable' }),
      rule_name: t.String({ description: 'Rule Name' }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'email@domain.com',
        dedicated_number: '+61298441484',
        enabled: 1,
        rule_name: 'Rule Name',
      },
    },
  ),
  deleteAutomationsFaxInboundByInbound_rule_idParams: t.Object({ inbound_rule_id: t.Number() }),
  CreateANewRuleBody: t.Object(
    {
      action: t.String({ description: 'Action.' }),
      action_address: t.String({ description: 'Action Address.' }),
      dedicated_number: t.Number({ description: 'Dedicated Number.' }),
      enabled: t.Number({ description: 'Enabled.' }),
      message_search_term: t.String({ description: 'Message Search Term.' }),
      message_search_type: t.Number({
        description:
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
      }),
      rule_name: t.String({ description: 'Rule Name.' }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'john@doe.com',
        dedicated_number: '+61298441484',
        enabled: 1,
        message_search_term: 'My Search Term',
        message_search_type: 3,
        rule_name: 'My Rule',
      },
    },
  ),
  GetASpecificRuleParams: t.Object({ inbound_rule_id: t.Number() }),
  UpdateARuleParams: t.Object({ inbound_rule_id: t.Number() }),
  UpdateARuleBody: t.Object(
    {
      action: t.String({ description: 'Action.' }),
      action_address: t.String({ description: 'Action Address.' }),
      dedicated_number: t.String({ description: 'Dedicated Number' }),
      enabled: t.Number({ description: 'Enabled.' }),
      message_search_term: t.String({ description: 'Message Search Term.' }),
      message_search_type: t.Number({
        description:
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
      }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'john@doe.com',
        dedicated_number: '+61298441484',
        enabled: 1,
        message_search_term: 'My Search Term',
        message_search_type: 3,
        rule_name: 'My Rule',
      },
    },
  ),
  DeleteARuleParams: t.Object({ inbound_rule_id: t.Number() }),
  postAutomationsSmsReceiptsBody: t.Object(
    {
      action: t.String({ description: 'Action.' }),
      action_address: t.String({ description: 'Action Address.' }),
      enabled: t.Number({ description: 'Enabled.' }),
      match_type: t.Number({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: t.String({ description: 'Rule Name.' }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'john@doe.com',
        enabled: 1,
        match_type: 3,
        rule_name: 'My Rule',
      },
    },
  ),
  getAutomationsSmsReceiptsByReceipt_rule_idParams: t.Object({ receipt_rule_id: t.Number() }),
  putAutomationsSmsReceiptsByReceipt_rule_idParams: t.Object({ receipt_rule_id: t.Number() }),
  putAutomationsSmsReceiptsByReceipt_rule_idBody: t.Object(
    {
      action: t.String({ description: 'Action.' }),
      action_address: t.String({ description: 'Action Address.' }),
      enabled: t.Number({ description: 'Enabled.' }),
      match_type: t.Number({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: t.String({ description: 'Rule Name.' }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'john@doe.com',
        enabled: 1,
        match_type: 3,
        rule_name: 'My Rule',
      },
    },
  ),
  deleteAutomationsSmsReceiptsByReceipt_rule_idParams: t.Object({ receipt_rule_id: t.Number() }),
  postAutomationsVoiceReceiptsBody: t.Object(
    {
      action: t.String({ description: 'Action.' }),
      action_address: t.String({ description: 'Action Address.' }),
      enabled: t.Number({ description: 'Enabled.' }),
      match_type: t.Number({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: t.String({ description: 'Rule Name.' }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'john@doe.com',
        enabled: 1,
        match_type: 3,
        rule_name: 'My Rule',
      },
    },
  ),
  getAutomationsVoiceReceiptsByReceipt_rule_idParams: t.Object({ receipt_rule_id: t.Number() }),
  putAutomationsVoiceReceiptsByReceipt_rule_idParams: t.Object({ receipt_rule_id: t.Number() }),
  putAutomationsVoiceReceiptsByReceipt_rule_idBody: t.Object(
    {
      action: t.String({ description: 'Action.' }),
      action_address: t.String({ description: 'Action Address.' }),
      enabled: t.Number({ description: 'Enabled.' }),
      match_type: t.Number({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: t.String({ description: 'Rule Name.' }),
    },
    {
      example: {
        action: 'EMAIL_FIXED',
        action_address: 'john@doe.com',
        enabled: 1,
        match_type: 3,
        rule_name: 'My Rule',
      },
    },
  ),
  deleteAutomationsVoiceReceiptsByReceipt_rule_idParams: t.Object({ receipt_rule_id: t.Number() }),
} as const

export type AutomationsModel = {
  [k in keyof typeof AutomationsModel]: UnwrapSchema<(typeof AutomationsModel)[k]>
}
