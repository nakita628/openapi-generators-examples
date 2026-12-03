import { t, type UnwrapSchema } from 'elysia'

export const ShareinvitationsModel = {
  ListShareInvitationsQuery: t.Object({
    WorkloadNamePrefix: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'An optional string added to the beginning of each workload name returned in the results.',
      }),
    ),
    LensNamePrefix: t.Optional(t.String({ maxLength: 100 })),
    ShareResourceType: t.Optional(t.UnionEnum(['WORKLOAD', 'LENS'], { default: undefined })),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListShareInvitationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateShareInvitationParams: t.Object({
    ShareInvitationId: t.String({ pattern: '[0-9a-f]{32}' }),
  }),
  UpdateShareInvitationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateShareInvitationBody: t.Object({
    ShareInvitationAction: t.UnionEnum(['ACCEPT', 'REJECT'], {
      description: 'Share invitation action taken by contributor.',
      default: undefined,
    }),
  }),
} as const

export type ShareinvitationsModel = {
  [k in keyof typeof ShareinvitationsModel]: UnwrapSchema<(typeof ShareinvitationsModel)[k]>
}
