import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetConnectionResponseSchema, StartConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(
      type({
        ConnectionId: type('string')
          .and(/^[a-zA-Z0-9+\/=]{1,1024}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      type({
        DeviceSerialNumber: type('string')
          .and(/^(\w+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The serial number of the dongle. '),
        AssetId: type('string')
          .and(/^(\w+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The ID of the Outpost server. '),
        ClientPublicKey: type('string')
          .and(/^[a-zA-Z0-9\/+]{43}=$/)
          .narrow((data, ctx) => [...data].length === 44 || ctx.mustBe('exactly 44 characters'))
          .describe(' The public key of the client. '),
        NetworkInterfaceDeviceIndex: type('number.integer >= 0 & number.integer <= 1').describe(
          ' The device index of the network interface on the Outpost server. ',
        ),
      }),
    )
    .output(StartConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
