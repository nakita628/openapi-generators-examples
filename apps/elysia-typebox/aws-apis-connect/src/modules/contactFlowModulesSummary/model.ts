import { t, type UnwrapSchema } from 'elysia'

export const ContactFlowModulesSummaryModel = {
  ListContactFlowModulesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  ListContactFlowModulesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    state: t.Optional(t.UnionEnum(['ACTIVE', 'ARCHIVED'], { default: undefined })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListContactFlowModulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ContactFlowModulesSummaryModel = {
  [k in keyof typeof ContactFlowModulesSummaryModel]: UnwrapSchema<
    (typeof ContactFlowModulesSummaryModel)[k]
  >
}
