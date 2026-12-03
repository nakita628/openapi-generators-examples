import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreditNoteCreateInputSchema,
  CreditNoteEstimateInputSchema,
  CreditNoteEstimatedSchema,
  CreditNoteExtendedSchema,
  CreditNoteMetadataResponseSchema,
  CreditNoteSchema,
  CreditNotesPaginatedSchema,
  MetadataInputSchema,
} from '../components'

const t = initTRPC.create()

export const creditNotesRouter = t.router({
  getCreditNotes: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'external_customer_id?': 'string',
        'issuing_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'issuing_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'search_term?': 'string',
        'currency?': 'string',
        'reason?':
          "'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'duplicated_charge' | 'other'",
        'credit_status?': "'available' | 'consumed' | 'voided'",
        'refund_status?': "'pending' | 'succeeded' | 'failed'",
        'invoice_number?': 'string',
        'purchase_order_number?': 'string',
        'amount_from?': 'number.integer',
        'amount_to?': 'number.integer',
        'types[]?': type("'credit' | 'refund' | 'offset'").array(),
        'self_billed?': 'boolean',
        'billing_entity_codes[]?': 'string[]',
      }),
    )
    .output(CreditNotesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotes: t.procedure
    .input(CreditNoteCreateInputSchema)
    .output(CreditNoteExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(CreditNoteExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesLagoId: t.procedure
    .input(
      type({
        lago_id: 'string.uuid',
        credit_note: type({
          'refund_status?': type("'pending' | 'succeeded' | 'failed'").describe(
            'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
          ),
          'metadata?': MetadataInputSchema.describe(
            'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
          ),
        }),
      }),
    )
    .output(CreditNoteExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesLagoIdDownload: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(CreditNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesLagoIdDownloadXml: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(CreditNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesEstimate: t.procedure
    .input(CreditNoteEstimateInputSchema)
    .output(CreditNoteEstimatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesLagoIdVoid: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(CreditNoteExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesLagoIdMetadata: t.procedure
    .input(type({ lago_id: 'string.uuid', 'metadata?': MetadataInputSchema }))
    .output(CreditNoteMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCreditNotesLagoIdMetadata: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(CreditNoteMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCreditNotesLagoIdMetadata: t.procedure
    .input(type({ lago_id: 'string.uuid', 'metadata?': MetadataInputSchema }))
    .output(CreditNoteMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCreditNotesLagoIdMetadataKey: t.procedure
    .input(type({ lago_id: 'string.uuid', key: 'string' }))
    .output(CreditNoteMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
