import { t } from 'elysia'

export const CCFErrorSchema = t.Object({
  error: t.Optional(
    t.Object({
      code: t.Optional(
        t.String({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        }),
      ),
      message: t.Optional(t.String({ description: 'Response error message' })),
    }),
  ),
})

export const CoseSchema = t.File()

export const TransactionIdSchema = t.String({ pattern: '^[0-9]+\\.[0-9]+$' })

export const TransactionIdArraySchema = t.Array(TransactionIdSchema)

export const GetCommitOutSchema = t.Object({
  transaction_id: TransactionIdSchema,
  view_history: t.Optional(TransactionIdArraySchema),
})

export const TxStatusSchema = t.UnionEnum(['Unknown', 'Pending', 'Committed', 'Invalid'], {
  default: undefined,
})

export const GetTxStatusOutSchema = t.Object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export const IdentityTypeSchema = t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })

export const Base64stringSchema = t.String({
  pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
})

export const Base64stringArraySchema = t.Array(Base64stringSchema)

export const LoggingGetCoseEndorsementsOutSchema = t.Object({
  endorsements: t.Union([Base64stringArraySchema, t.Union([t.Null(), t.Null()])]),
})

export const LoggingGetCoseSignatureOutSchema = t.Object({ cose_signature: Base64stringSchema })

export const Uint64Schema = t.Integer({ minimum: 0, maximum: 18446744073709552000 })

export const StringSchema = t.String()

export const LoggingGetHistoricalRangeEntrySchema = t.Object({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export const LoggingGetHistoricalRangeEntryArraySchema = t.Array(
  LoggingGetHistoricalRangeEntrySchema,
)

export const LoggingGetHistoricalRangeOutSchema = t.Object({
  '@nextLink': t.Optional(StringSchema),
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export const JsonSchema = t.Unknown()

export const LoggingGetReceiptOutSchema = t.Object({ msg: StringSchema, receipt: JsonSchema })

export const LoggingGetOutSchema = t.Object({ msg: StringSchema })

export const BooleanSchema = t.Boolean()

export const LoggingPutOutSchema = t.Object({ success: BooleanSchema, tx_id: StringSchema })

export const LoggingRecordInSchema = t.Object({
  id: Uint64Schema,
  msg: StringSchema,
  record_claim: t.Optional(BooleanSchema),
})
