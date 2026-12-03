import { t, type UnwrapSchema } from 'elysia'

export const OperationUpdatejobActionUpdatejobModel = {
  GET_UpdateJobQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    JobId: t.String({ description: 'A unique identifier which refers to a particular job.' }),
    Manifest: t.String({ description: 'The UTF-8 encoded text of the manifest file.' }),
    JobType: t.UnionEnum(['Import', 'Export'], {
      description: 'Specifies whether the job to initiate is an import or export job.',
      default: undefined,
    }),
    ValidateOnly: t.Boolean({
      description:
        'Validate the manifest and parameter values in the request but do not actually create a job.',
    }),
    APIVersion: t.Optional(t.String({ description: 'Specifies the version of the client tool.' })),
    Operation: t.Literal('UpdateJob'),
    Action: t.Literal('UpdateJob'),
    Version: t.Literal('2010-06-01'),
  }),
  POST_UpdateJobQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Operation: t.Literal('UpdateJob'),
    Action: t.Literal('UpdateJob'),
    Version: t.Literal('2010-06-01'),
  }),
} as const

export type OperationUpdatejobActionUpdatejobModel = {
  [k in keyof typeof OperationUpdatejobActionUpdatejobModel]: UnwrapSchema<
    (typeof OperationUpdatejobActionUpdatejobModel)[k]
  >
}
