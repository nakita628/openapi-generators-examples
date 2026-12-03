import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          paymentInstrument: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          createdUntil: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Array(DisputeResponseSchema))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputes: t.procedure
    .input(Schema.toStandardSchemaV1(DisputeRequestSchema))
    .output(Schema.toStandardSchemaV1(DisputeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesDisputeIdAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ disputeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DisputeAttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputesDisputeIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disputeId: Schema.String,
          attachmentType: AttachmentTypeSchema.annotate({
            description:
              'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
          }),
          content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
          }),
          fileName: Schema.String.check(
            Schema.isPattern(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/),
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 17, {
              expected: 'a string of at most 17 characters',
            }),
          ).annotate({
            description:
              'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the attachment.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ disputeId: Schema.String, attachmentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisputeAttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ disputeId: Schema.String, attachmentId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DisputeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDisputesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cancelledInfo: Schema.optionalKey(
            Schema.Union([CancelledInfoUpdateSchema, Schema.Null]).annotate({
              description:
                'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
            }),
          ),
          duplicateInfo: Schema.optionalKey(
            Schema.Union([PatchableDuplicateInfoSchema, Schema.Null]).annotate({
              description:
                'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
            }),
          ),
          fraudInfo: Schema.optionalKey(
            Schema.Union([PatchableFraudInfoSchema, Schema.Null]).annotate({
              description:
                'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
            }),
          ),
          notAsDescribedInfo: Schema.optionalKey(
            Schema.Union([NotAsDescribedInfoUpdateSchema, Schema.Null]).annotate({
              description:
                'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
            }),
          ),
          notDeliveredInfo: Schema.optionalKey(
            Schema.Union([PatchableNotDeliveredInfoSchema, Schema.Null]).annotate({
              description:
                'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
            }),
          ),
          otherInfo: Schema.optionalKey(
            Schema.Union([PatchableOtherInfoSchema, Schema.Null]).annotate({
              description:
                'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([DisputeStatusSchema, Schema.Null]).annotate({
              description:
                'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisputeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
