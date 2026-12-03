import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AcatsContraAccountDetailsSchema,
  AcatsDtccStatusSchema,
  AcatsDtccTransferTypeSchema,
  AcatsInitiateTransferDetailsSchema,
  AcatsInitiateTransferResponseSchema,
  AcatsListAssetsResponseSchema,
  AcatsListContraBrokersResponseSchema,
  AcatsListTransfersResponseSchema,
  AcatsPageTokenSchema,
  AcatsSortDirectionSchema,
  AcatsTimestampSchema,
  AcatsTransferDirectionSchema,
  AcatsTransferSchema,
  AcatsTransferStatusSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Acats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_number: Schema.optionalKey(Schema.String),
          transfer_type: Schema.optionalKey(AcatsDtccTransferTypeSchema),
          transfer_direction: Schema.optionalKey(AcatsTransferDirectionSchema),
          transfer_status: Schema.optionalKey(AcatsTransferStatusSchema),
          dtcc_status: Schema.optionalKey(AcatsDtccStatusSchema),
          contra_broker_number: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(AcatsTimestampSchema),
          until: Schema.optionalKey(AcatsTimestampSchema),
          sort_direction: Schema.optionalKey(AcatsSortDirectionSchema),
          sort_by: Schema.Literals([
            'account_number',
            'total_transfer_value',
            'created_at',
            'contra_account_number',
            'contra_broker_number',
            'external_transfer_id',
            'settled_at',
            'status',
            'transfer_type',
            'updated_at',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('created_at'))),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page_token: Schema.optionalKey(AcatsPageTokenSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcatsListTransfersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page_token: Schema.optionalKey(AcatsPageTokenSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcatsListTransfersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1AcatsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          contra_account_details: AcatsContraAccountDetailsSchema,
          ip_address: Schema.String.annotate({
            description:
              'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
            jsonSchemaExamples: ['203.0.113.42'],
          }),
          signed_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
            jsonSchemaExamples: ['2026-04-29T13:00:00Z'],
          }),
          transfer_details: AcatsInitiateTransferDetailsSchema,
          validate_account_number: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcatsInitiateTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountIdAcatsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          acats_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcatsTransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountIdAcatsIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          acats_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcatsListAssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsContrabrokers: t.procedure
    .output(Schema.toStandardSchemaV1(AcatsListContraBrokersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1LogosSymbol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ symbol: Schema.String, placeholder: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
