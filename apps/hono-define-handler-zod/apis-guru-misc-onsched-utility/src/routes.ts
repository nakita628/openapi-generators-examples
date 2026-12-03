import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ThreadPoolInfoSchema = z.strictObject({
  availableCompletionThreads: z.int32().exactOptional(),
  availableWorkerThreads: z.int32().exactOptional(),
  maxCompletionThreads: z.int32().exactOptional(),
  maxWorkerThreads: z.int32().exactOptional(),
  minCompletionThreads: z.int32().exactOptional(),
  minWorkerThreads: z.int32().exactOptional(),
  occupiedCompletionThreads: z.int32().exactOptional(),
  occupiedWorkerThreads: z.int32().exactOptional(),
})

export type ThreadPoolInfo = z.infer<typeof ThreadPoolInfoSchema>

export const Oauth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: {
        OnSchedApi: 'Consumer and Setup Interface',
        distance: 'Travel and Distance calculations',
      },
      tokenUrl: 'https://sandbox-identity.onsched.com/connect/token',
    },
  },
  type: 'oauth2',
}

export const getUtilityV1HealthHeartbeatHandler = defineHandler({ response: z.string() })

export const getUtilityV1HealthThreadinfoHandler = defineHandler({ response: ThreadPoolInfoSchema })
