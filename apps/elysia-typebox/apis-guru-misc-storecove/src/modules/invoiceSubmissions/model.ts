import { t, type UnwrapSchema } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'

export const InvoiceSubmissionsModel = {
  create_invoice_submissionResponse422: t.Array(ErrorModelSchema),
  preflight_invoice_recipientResponse422: t.Array(ErrorModelSchema),
  show_invoice_submission_evidenceParams: t.Object({ guid: t.String({ format: 'uuid' }) }),
} as const

export type InvoiceSubmissionsModel = {
  [k in keyof typeof InvoiceSubmissionsModel]: UnwrapSchema<(typeof InvoiceSubmissionsModel)[k]>
}
