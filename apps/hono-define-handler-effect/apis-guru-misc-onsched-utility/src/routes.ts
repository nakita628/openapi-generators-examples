import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ThreadPoolInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    availableCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    availableWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    occupiedCompletionThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    occupiedWorkerThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availableCompletionThreads',
        'availableWorkerThreads',
        'maxCompletionThreads',
        'maxWorkerThreads',
        'minCompletionThreads',
        'minWorkerThreads',
        'occupiedCompletionThreads',
        'occupiedWorkerThreads',
      ].includes(key),
    ),
  ),
)

export type ThreadPoolInfo = Schema.Schema.Type<typeof ThreadPoolInfoSchema>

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
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getUtilityV1HealthThreadinfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ThreadPoolInfoSchema),
})
