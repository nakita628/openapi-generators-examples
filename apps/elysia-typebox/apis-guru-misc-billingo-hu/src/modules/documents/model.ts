import { t, type UnwrapSchema } from 'elysia'
import { PaymentHistorySchema } from '../../components/schemas'

export const DocumentsModel = {
  ListDocumentQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: '1' })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    block_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    partner_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    payment_method: t.Optional(
      t.UnionEnum(
        [
          'aruhitel',
          'bankcard',
          'barion',
          'barter',
          'cash',
          'cash_on_delivery',
          'coupon',
          'elore_utalas',
          'ep_kartya',
          'kompenzacio',
          'levonas',
          'online_bankcard',
          'payoneer',
          'paypal',
          'paypal_utolag',
          'payu',
          'pick_pack_pont',
          'postai_csekk',
          'postautalvany',
          'skrill',
          'szep_card',
          'transferwise',
          'upwork',
          'utalvany',
          'valto',
          'wire_transfer',
        ],
        { default: undefined },
      ),
    ),
    payment_status: t.Optional(
      t.UnionEnum(['expired', 'none', 'outstanding', 'paid', 'partially_paid'], {
        default: undefined,
      }),
    ),
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
    start_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    end_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    start_year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    end_year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetDocumentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  CancelDocumentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  CreateDocumentFromProformaParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  DownloadDocumentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GetOnlineSzamlaStatusParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GetPaymentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GetPaymentResponse200: t.Array(PaymentHistorySchema),
  UpdatePaymentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UpdatePaymentBody: t.Array(PaymentHistorySchema),
  UpdatePaymentResponse200: t.Array(PaymentHistorySchema),
  DeletePaymentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  DeletePaymentResponse200: t.Array(PaymentHistorySchema),
  GetPublicUrlParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  SendDocumentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
