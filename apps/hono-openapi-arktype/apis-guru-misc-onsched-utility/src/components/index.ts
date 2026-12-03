import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'ThreadPoolInfo' })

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
