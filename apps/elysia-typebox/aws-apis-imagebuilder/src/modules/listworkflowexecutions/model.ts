import { t, type UnwrapSchema } from 'elysia'

export const ListworkflowexecutionsModel = {
  ListWorkflowExecutionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListWorkflowExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWorkflowExecutionsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum items to return in a request.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 65535,
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      }),
    ),
    imageBuildVersionArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
      description:
        'List all workflow runtime instances for the specified image build version resource ARN.',
    }),
  }),
} as const

export type ListworkflowexecutionsModel = {
  [k in keyof typeof ListworkflowexecutionsModel]: UnwrapSchema<
    (typeof ListworkflowexecutionsModel)[k]
  >
}
