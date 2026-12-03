import { t, type UnwrapSchema } from 'elysia'

export const OperationGetstatusActionGetstatusModel = {
  GET_GetStatusQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    JobId: t.String({ description: 'A unique identifier which refers to a particular job.' }),
    APIVersion: t.Optional(t.String({ description: 'Specifies the version of the client tool.' })),
    Operation: t.Literal('GetStatus'),
    Action: t.Literal('GetStatus'),
    Version: t.Literal('2010-06-01'),
  }),
  POST_GetStatusQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Operation: t.Literal('GetStatus'),
    Action: t.Literal('GetStatus'),
    Version: t.Literal('2010-06-01'),
  }),
} as const

export type OperationGetstatusActionGetstatusModel = {
  [k in keyof typeof OperationGetstatusActionGetstatusModel]: UnwrapSchema<
    (typeof OperationGetstatusActionGetstatusModel)[k]
  >
}
