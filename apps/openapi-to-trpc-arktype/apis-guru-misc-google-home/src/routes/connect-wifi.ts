import { initTRPC, TRPCError } from '@trpc/server'
import { ConnecttoWiFiNetworkRequestSchema } from '../components'

const t = initTRPC.create()

export const connectWifiRouter = t.router({
  postConnectWifi: t.procedure.input(ConnecttoWiFiNetworkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
