import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachDocumentResponseSchema,
  AttachmentTypeSchema,
  CancelledInfoUpdateSchema,
  DisputeAttachmentSchema,
  DisputeRequestSchema,
  DisputeResponseSchema,
  DisputeStatusSchema,
  NotAsDescribedInfoUpdateSchema,
  PatchableDuplicateInfoSchema,
  PatchableFraudInfoSchema,
  PatchableNotDeliveredInfoSchema,
  PatchableOtherInfoSchema,
} from '../components'

const t = initTRPC.create()

export const disputesRouter = t.router({
  getDisputes: t.procedure
    .input(
      type({
        'status?': 'string',
        'paymentInstrument?': 'string',
        'createdSince?': 'string',
        'createdUntil?': 'string',
        'offset?': 'string',
        'limit?': 'string',
      }),
    )
    .output(type(type(DisputeResponseSchema).array()).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputes: t.procedure
    .input(DisputeRequestSchema)
    .output(DisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesDisputeIdAttachments: t.procedure
    .input(type({ disputeId: 'string' }))
    .output(type(DisputeAttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputesDisputeIdAttachments: t.procedure
    .input(
      type({
        disputeId: 'string',
        attachmentType: AttachmentTypeSchema.describe(
          'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
        ),
        content: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
          ),
        fileName: type('string')
          .and(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
          .describe(
            'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
          ),
        'id?': type('string').describe('The unique identifier of the attachment.'),
      }),
    )
    .output(AttachDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(type({ disputeId: 'string', attachmentId: 'string' }))
    .output(DisputeAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(type({ disputeId: 'string', attachmentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesId: t.procedure
    .input(type({ id: 'string' }))
    .output(DisputeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDisputesId: t.procedure
    .input(
      type({
        id: 'string',
        'cancelledInfo?': type(CancelledInfoUpdateSchema)
          .or('null')
          .describe(
            'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
          ),
        'duplicateInfo?': type(PatchableDuplicateInfoSchema)
          .or('null')
          .describe(
            'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
          ),
        'fraudInfo?': type(PatchableFraudInfoSchema)
          .or('null')
          .describe(
            'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
          ),
        'notAsDescribedInfo?': type(NotAsDescribedInfoUpdateSchema)
          .or('null')
          .describe(
            'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
          ),
        'notDeliveredInfo?': type(PatchableNotDeliveredInfoSchema)
          .or('null')
          .describe(
            'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
          ),
        'otherInfo?': type(PatchableOtherInfoSchema)
          .or('null')
          .describe(
            'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
          ),
        'status?': type(DisputeStatusSchema)
          .or('null')
          .describe(
            'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
          ),
      }),
    )
    .output(DisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
