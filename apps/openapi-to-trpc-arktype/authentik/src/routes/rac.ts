import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectionTokenSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedRACDeviceListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const racRouter = t.router({
  getRacConnectionTokens: t.procedure
    .input(
      type({
        'device?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider?': 'number.integer',
        'search?': 'string',
        'session__user?': 'number.integer',
      }),
    )
    .output(PaginatedConnectionTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(type({ connection_token_uuid: 'string.uuid' }))
    .output(ConnectionTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      type({
        connection_token_uuid: 'string.uuid',
        'pk?': 'string.uuid',
        provider: 'number.integer',
        device: 'string.uuid',
      }),
    )
    .output(ConnectionTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(type({ connection_token_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      type({
        connection_token_uuid: 'string.uuid',
        'pk?': 'string.uuid',
        'provider?': 'number.integer',
        'device?': 'string.uuid',
      }),
    )
    .output(ConnectionTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacConnectionTokensConnectionTokenUuidUsedBy: t.procedure
    .input(type({ connection_token_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacDevices: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        provider: 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedRACDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
