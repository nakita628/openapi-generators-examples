import { t, type UnwrapSchema } from 'elysia'

export const OperationCanceljobActionCanceljobModel = {
  GET_CancelJobQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    JobId: t.String({ description: 'A unique identifier which refers to a particular job.' }),
    APIVersion: t.Optional(t.String({ description: 'Specifies the version of the client tool.' })),
    Operation: t.Literal('CancelJob'),
    Action: t.Literal('CancelJob'),
    Version: t.Literal('2010-06-01'),
  }),
  POST_CancelJobQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Operation: t.Literal('CancelJob'),
    Action: t.Literal('CancelJob'),
    Version: t.Literal('2010-06-01'),
  }),
} as const

export type OperationCanceljobActionCanceljobModel = {
  [k in keyof typeof OperationCanceljobActionCanceljobModel]: UnwrapSchema<
    (typeof OperationCanceljobActionCanceljobModel)[k]
  >
}
