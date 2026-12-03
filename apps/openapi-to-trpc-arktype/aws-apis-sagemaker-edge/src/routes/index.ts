import { initTRPC } from '@trpc/server'
import { GetDeploymentsRouter } from './get-deployments'
import { GetDeviceRegistrationRouter } from './get-device-registration'
import { SendHeartbeatRouter } from './send-heartbeat'

const t = initTRPC.create()

export const appRouter = t.router({
  GetDeployments: GetDeploymentsRouter,
  GetDeviceRegistration: GetDeviceRegistrationRouter,
  SendHeartbeat: SendHeartbeatRouter,
})
