import { t, type UnwrapSchema } from 'elysia'
import { GraphArnSchema } from '../../components/schemas'

export const MembershipModel = {
  BatchGetMembershipDatasourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetMembershipDatasourcesBody: t.Object({
    GraphArns: t.Array(GraphArnSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The ARN of the behavior graph.',
    }),
  }),
  DisassociateMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateMembershipBody: t.Object({
    GraphArn: t.String({
      pattern: '^arn:aws[-\\w]{0,10}?:detective:[-\\w]{2,20}?:\\d{12}?:graph:[abcdef\\d]{32}?$',
      description:
        "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
    }),
  }),
} as const

export type MembershipModel = {
  [k in keyof typeof MembershipModel]: UnwrapSchema<(typeof MembershipModel)[k]>
}
