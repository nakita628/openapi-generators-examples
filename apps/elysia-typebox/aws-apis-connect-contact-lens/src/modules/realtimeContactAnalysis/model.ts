import { t, type UnwrapSchema } from 'elysia'

export const RealtimeContactAnalysisModel = {
  ListRealtimeContactAnalysisSegmentsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRealtimeContactAnalysisSegmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRealtimeContactAnalysisSegmentsBody: t.Object({
    InstanceId: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the Amazon Connect instance.',
    }),
    ContactId: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximimum number of results to return per page.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 131070,
        description:
          'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
      }),
    ),
  }),
} as const

export type RealtimeContactAnalysisModel = {
  [k in keyof typeof RealtimeContactAnalysisModel]: UnwrapSchema<
    (typeof RealtimeContactAnalysisModel)[k]
  >
}
