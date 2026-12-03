import { t, type UnwrapSchema } from 'elysia'
import { ReceiptFilterNameSchema, ReceiptIpFilterSchema } from '../../components/schemas'

export const ActionCreatereceiptfilterModel = {
  GET_CreateReceiptFilterQuery: t.Object({
    Filter: t.ObjectString(
      {
        Name: t.Intersect([ReceiptFilterNameSchema, t.Unknown()]),
        IpFilter: t.Intersect([ReceiptIpFilterSchema, t.Unknown()]),
      },
      {
        description:
          '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
      },
    ),
    Action: t.Literal('CreateReceiptFilter'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateReceiptFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateReceiptFilterQuery: t.Object({
    Action: t.Literal('CreateReceiptFilter'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateReceiptFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatereceiptfilterModel = {
  [k in keyof typeof ActionCreatereceiptfilterModel]: UnwrapSchema<
    (typeof ActionCreatereceiptfilterModel)[k]
  >
}
