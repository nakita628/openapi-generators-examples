import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  ListNotificationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNotificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListNotificationsBody: t.Object({
    WorkloadId: t.Optional(
      t.String({
        pattern: '[0-9a-f]{32}',
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    ),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return for this request.',
      }),
    ),
  }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
