import { t, type UnwrapSchema } from 'elysia'
import {
  EnabledSchema,
  ReceiptActionsListSchema,
  ReceiptRuleNameSchema,
  RecipientsListSchema,
  TlsPolicySchema,
} from '../../components/schemas'

export const ActionCreatereceiptruleModel = {
  GET_CreateReceiptRuleQuery: t.Object({
    RuleSetName: t.String(),
    After: t.Optional(t.String()),
    Rule: t.ObjectString(
      {
        Name: t.Intersect([ReceiptRuleNameSchema, t.Unknown()]),
        Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
        TlsPolicy: t.Optional(t.Intersect([TlsPolicySchema, t.Unknown()])),
        Recipients: t.Optional(t.Intersect([RecipientsListSchema, t.Unknown()])),
        Actions: t.Optional(t.Intersect([ReceiptActionsListSchema, t.Unknown()])),
        ScanEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
      },
    ),
    Action: t.Literal('CreateReceiptRule'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateReceiptRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateReceiptRuleQuery: t.Object({
    Action: t.Literal('CreateReceiptRule'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateReceiptRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatereceiptruleModel = {
  [k in keyof typeof ActionCreatereceiptruleModel]: UnwrapSchema<
    (typeof ActionCreatereceiptruleModel)[k]
  >
}
