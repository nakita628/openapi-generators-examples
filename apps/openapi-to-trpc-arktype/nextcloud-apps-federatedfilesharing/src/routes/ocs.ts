import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpCloudShares: t.procedure
    .input(
      type({
        'remote?': type('string | null').describe('Address of the remote'),
        'token?': type('string | null').describe('Shared secret between servers'),
        'name?': type('string | null').describe('Name of the shared resource'),
        'owner?': type('string | null').describe('Display name of the receiver'),
        'sharedBy?': type('string | null').describe('Display name of the sender'),
        'shareWith?': type('string | null').describe('ID of the user that receives the share'),
        'remoteId?': type('string | null').describe('ID of the remote'),
        'sharedByFederatedId?': type('string | null').describe('Federated ID of the sender'),
        'ownerFederatedId?': type('string | null').describe('Federated ID of the receiver'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdReshare: t.procedure
    .input(
      type({
        id: 'string',
        'token?': type('string | null').describe('Shared secret between servers'),
        'shareWith?': type('string | null').describe('ID of the user that receives the share'),
        'remoteId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('ID of the remote'),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string', remoteId: 'string' }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdPermissions: t.procedure
    .input(
      type({
        id: 'string',
        'token?': type('string | null').describe('Shared secret between servers'),
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('New permissions'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdAccept: t.procedure
    .input(
      type({
        id: 'string',
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdDecline: t.procedure
    .input(
      type({
        id: 'string',
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdUnshare: t.procedure
    .input(
      type({
        id: 'string',
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdRevoke: t.procedure
    .input(
      type({
        id: 'string',
        'token?': type('string | null').describe('Shared secret between servers'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdMove: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'token?': type('string | null').describe('Shared secret between servers'),
        'remote?': type('string | null').describe('Address of the remote'),
        'remote_id?': type('string | null').describe('ID of the remote'),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ remote: 'string', owner: 'string' }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
