import { t, type UnwrapSchema } from 'elysia'
import { DisputeAttachmentSchema, DisputeResponseSchema } from '../../components/schemas'

export const DisputesModel = {
  getDisputesQuery: t.Object({
    status: t.Optional(t.String()),
    paymentInstrument: t.Optional(t.String()),
    createdSince: t.Optional(t.String()),
    createdUntil: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getDisputesResponse200: t.Array(t.Array(DisputeResponseSchema)),
  getDisputesDisputeIdAttachmentsParams: t.Object({ disputeId: t.String() }),
  getDisputesDisputeIdAttachmentsResponse200: t.Array(DisputeAttachmentSchema),
  postDisputesDisputeIdAttachmentsParams: t.Object({ disputeId: t.String() }),
  getDisputesDisputeIdAttachmentsAttachmentIdParams: t.Object({
    disputeId: t.String(),
    attachmentId: t.String(),
  }),
  deleteDisputesDisputeIdAttachmentsAttachmentIdParams: t.Object({
    disputeId: t.String(),
    attachmentId: t.String(),
  }),
  getDisputesIdParams: t.Object({ disputeId: t.String() }),
  patchDisputesIdParams: t.Object({ disputeId: t.String() }),
} as const

export type DisputesModel = {
  [k in keyof typeof DisputesModel]: UnwrapSchema<(typeof DisputesModel)[k]>
}
