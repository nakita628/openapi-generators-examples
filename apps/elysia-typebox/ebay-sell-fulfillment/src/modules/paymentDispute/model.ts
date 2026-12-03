import { t, type UnwrapSchema } from 'elysia'

export const PaymentDisputeModel = {
  getPaymentDisputeParams: t.Object({ payment_dispute_id: t.String() }),
  acceptPaymentDisputeParams: t.Object({ payment_dispute_id: t.String() }),
  getActivitiesParams: t.Object({ payment_dispute_id: t.String() }),
  addEvidenceParams: t.Object({ payment_dispute_id: t.String() }),
  contestPaymentDisputeParams: t.Object({ payment_dispute_id: t.String() }),
  fetchEvidenceContentParams: t.Object({ payment_dispute_id: t.String() }),
  fetchEvidenceContentQuery: t.Object({ evidence_id: t.String(), file_id: t.String() }),
  updateEvidenceParams: t.Object({ payment_dispute_id: t.String() }),
  uploadEvidenceFileParams: t.Object({ payment_dispute_id: t.String() }),
} as const

export type PaymentDisputeModel = {
  [k in keyof typeof PaymentDisputeModel]: UnwrapSchema<(typeof PaymentDisputeModel)[k]>
}
