import { t, type UnwrapSchema } from 'elysia'

export const OperationCreatejobActionCreatejobModel = {
  GET_CreateJobQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    JobType: t.UnionEnum(['Import', 'Export'], {
      description: 'Specifies whether the job to initiate is an import or export job.',
      default: undefined,
    }),
    Manifest: t.String({ description: 'The UTF-8 encoded text of the manifest file.' }),
    ManifestAddendum: t.Optional(t.String({ description: 'For internal use only.' })),
    ValidateOnly: t.Boolean({
      description:
        'Validate the manifest and parameter values in the request but do not actually create a job.',
    }),
    APIVersion: t.Optional(t.String({ description: 'Specifies the version of the client tool.' })),
    Operation: t.Literal('CreateJob'),
    Action: t.Literal('CreateJob'),
    Version: t.Literal('2010-06-01'),
  }),
  POST_CreateJobQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Operation: t.Literal('CreateJob'),
    Action: t.Literal('CreateJob'),
    Version: t.Literal('2010-06-01'),
  }),
} as const

export type OperationCreatejobActionCreatejobModel = {
  [k in keyof typeof OperationCreatejobActionCreatejobModel]: UnwrapSchema<
    (typeof OperationCreatejobActionCreatejobModel)[k]
  >
}
