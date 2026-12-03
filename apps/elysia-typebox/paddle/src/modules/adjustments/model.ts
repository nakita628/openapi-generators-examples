import { t, type UnwrapSchema } from 'elysia'
import {
  AdjustmentSchema,
  AdjustmentCreditNotePdfSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../../components/schemas'

export const AdjustmentsModel = {
  listAdjustmentsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    action: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'credit',
            'refund',
            'chargeback',
            'chargeback_reverse',
            'chargeback_warning',
            'chargeback_warning_reverse',
            'credit_reverse',
          ],
          {
            title: 'AdjustmentActionQuery',
            description: 'How this adjustment impacts the related transaction.',
            default: undefined,
          },
        ),
        { title: 'AdjustmentActionQuery' },
      ),
    ),
    customer_id: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    per_page: t.Optional(t.Integer({ maximum: 50, default: 10 })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['pending_approval', 'approved', 'rejected', 'reversed'], {
          description:
            'Return entities that match the specified status. Use a comma-separated list to specify multiple status values.',
          default: undefined,
        }),
      ),
    ),
    subscription_id: t.Optional(t.Array(t.String())),
    transaction_id: t.Optional(t.Array(t.String())),
  }),
  listAdjustmentsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listAdjustmentsResponse200: t.Object({
    data: t.Array(AdjustmentSchema),
    meta: PaginatedMetaSchema,
  }),
  createAdjustmentResponse201: t.Object({ data: AdjustmentSchema, meta: MetaSchema }),
  getAdjustmentCreditNoteParams: t.Object({ adjustment_id: t.String() }),
  getAdjustmentCreditNoteQuery: t.Object({
    disposition: t.Optional(
      t.UnionEnum(['attachment', 'inline'], { title: 'Disposition', default: 'attachment' }),
    ),
  }),
  getAdjustmentCreditNoteResponse200: t.Object({
    data: AdjustmentCreditNotePdfSchema,
    meta: MetaSchema,
  }),
} as const

export type AdjustmentsModel = {
  [k in keyof typeof AdjustmentsModel]: UnwrapSchema<(typeof AdjustmentsModel)[k]>
}
