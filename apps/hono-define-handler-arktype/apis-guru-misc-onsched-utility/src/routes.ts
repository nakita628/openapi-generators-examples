import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ThreadPoolInfoSchema = type({
  'availableCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'availableWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'occupiedCompletionThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'occupiedWorkerThreads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ThreadPoolInfo = typeof ThreadPoolInfoSchema.infer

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

export const getUtilityV1HealthHeartbeatHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getUtilityV1HealthThreadinfoHandler = defineHandler({
  response: { '~standard': ThreadPoolInfoSchema['~standard'] },
})
