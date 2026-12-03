import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatePaymentDraftPaymentResponseSchema,
  CreatePaymentDraftRequestSchema,
  CreatePaymentDraftResponseSchema,
  CurrencySchema,
  PaymentDraftResponseSchema,
  PaymentDraftsResponseSchema,
  PaymentReceiverSchema,
  TransferReasonCodeSchema,
} from '../components'

const t = initTRPC.create()

export const paymentDraftsRouter = t.router({
  getPaymentDrafts: t.procedure
    .input(type({ 'source?': "'api' | 'integration' | 'email' | 'all'" }))
    .output(PaymentDraftsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDrafts: t.procedure
    .input(CreatePaymentDraftRequestSchema)
    .output(CreatePaymentDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentDraftsPaymentDraftId: t.procedure
    .input(type({ payment_draft_id: 'string.uuid' }))
    .output(PaymentDraftResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentDraftsPaymentDraftId: t.procedure
    .input(type({ payment_draft_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentDraftsPaymentDraftId: t.procedure
    .input(
      type({
        payment_draft_id: 'string.uuid',
        'title?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('The title of the payment draft. To clear the title, provide `null`.'),
        'schedule_for?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDraftsPaymentDraftIdPayments: t.procedure
    .input(
      type({
        payment_draft_id: 'string.uuid',
        account_id: type('string.uuid').describe(
          'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
        ),
        receiver: PaymentReceiverSchema,
        amount: type('number > 0').describe('The amount of the payment.'),
        currency: CurrencySchema,
        reference: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
          ),
        'charge_bearer?': type("'shared' | 'debtor'").describe(
          'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
        ),
        'transfer_reason_code?': TransferReasonCodeSchema,
      }),
    )
    .output(CreatePaymentDraftPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentDraftsPaymentDraftIdPaymentsPaymentId: t.procedure
    .input(type({ payment_draft_id: 'string.uuid', payment_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentDraftsPaymentDraftIdPaymentsPaymentId: t.procedure
    .input(
      type({
        payment_draft_id: 'string.uuid',
        payment_id: 'string.uuid',
        'receiver?': PaymentReceiverSchema,
        'amount?': type('number > 0').describe('The amount of the payment.'),
        'currency?': CurrencySchema,
        'reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
          ),
        'charge_bearer?': type("'shared' | 'debtor' | null").describe(
          'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
        ),
        'transfer_reason_code?': TransferReasonCodeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
