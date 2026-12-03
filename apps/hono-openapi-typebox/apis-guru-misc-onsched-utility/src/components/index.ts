import { Type, type Static } from 'typebox'

export const ThreadPoolInfoSchema = Type.Object(
  {
    availableCompletionThreads: Type.Optional(Type.Integer()),
    availableWorkerThreads: Type.Optional(Type.Integer()),
    maxCompletionThreads: Type.Optional(Type.Integer()),
    maxWorkerThreads: Type.Optional(Type.Integer()),
    minCompletionThreads: Type.Optional(Type.Integer()),
    minWorkerThreads: Type.Optional(Type.Integer()),
    occupiedCompletionThreads: Type.Optional(Type.Integer()),
    occupiedWorkerThreads: Type.Optional(Type.Integer()),
  },
  { ref: 'ThreadPoolInfo', additionalProperties: false },
)

export type ThreadPoolInfo = Static<typeof ThreadPoolInfoSchema>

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
