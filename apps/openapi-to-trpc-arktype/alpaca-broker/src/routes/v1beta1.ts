import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'account_number?': 'string',
        'transfer_type?': AcatsDtccTransferTypeSchema,
        'transfer_direction?': AcatsTransferDirectionSchema,
        'transfer_status?': AcatsTransferStatusSchema,
        'dtcc_status?': AcatsDtccStatusSchema,
        'contra_broker_number?': 'string',
        'since?': AcatsTimestampSchema,
        'until?': AcatsTimestampSchema,
        'sort_direction?': AcatsSortDirectionSchema,
        'sort_by?':
          "'account_number' | 'total_transfer_value' | 'created_at' | 'contra_account_number' | 'contra_broker_number' | 'external_transfer_id' | 'settled_at' | 'status' | 'transfer_type' | 'updated_at'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page_token?': AcatsPageTokenSchema,
      }),
    )
    .output(AcatsListTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountId: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page_token?': AcatsPageTokenSchema,
      }),
    )
    .output(AcatsListTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1AcatsAccountId: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        contra_account_details: AcatsContraAccountDetailsSchema,
        ip_address: type('string').describe(
          'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
        ),
        signed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
        ),
        transfer_details: AcatsInitiateTransferDetailsSchema,
        'validate_account_number?': type('boolean').describe(
          "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
        ),
      }),
    )
    .output(AcatsInitiateTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountIdAcatsId: t.procedure
    .input(type({ account_id: 'string.uuid', acats_id: 'string.uuid' }))
    .output(AcatsTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountIdAcatsIdAssets: t.procedure
    .input(type({ account_id: 'string.uuid', acats_id: 'string.uuid' }))
    .output(AcatsListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsContrabrokers: t.procedure
    .output(AcatsListContraBrokersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1LogosSymbol: t.procedure
    .input(type({ symbol: 'string', 'placeholder?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
