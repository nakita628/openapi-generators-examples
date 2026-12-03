import { t, type UnwrapSchema } from 'elysia'

export const OperationListjobsActionListjobsModel = {
  GET_ListJobsQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    MaxJobs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
      }),
    ),
    Marker: t.Optional(
      t.String({
        description:
          'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
      }),
    ),
    APIVersion: t.Optional(t.String({ description: 'Specifies the version of the client tool.' })),
    Operation: t.Literal('ListJobs'),
    Action: t.Literal('ListJobs'),
    Version: t.Literal('2010-06-01'),
  }),
  POST_ListJobsQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    MaxJobs: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Operation: t.Literal('ListJobs'),
    Action: t.Literal('ListJobs'),
    Version: t.Literal('2010-06-01'),
  }),
} as const

export type OperationListjobsActionListjobsModel = {
  [k in keyof typeof OperationListjobsActionListjobsModel]: UnwrapSchema<
    (typeof OperationListjobsActionListjobsModel)[k]
  >
}
