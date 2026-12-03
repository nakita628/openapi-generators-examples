import { t, type UnwrapSchema } from 'elysia'

export const InvitationsModel = {
  ListInvitationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListInvitationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInvitationsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'For requests to retrieve the next page of results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        description:
          'The maximum number of behavior graph invitations to return in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      }),
    ),
  }),
} as const

export type InvitationsModel = {
  [k in keyof typeof InvitationsModel]: UnwrapSchema<(typeof InvitationsModel)[k]>
}
