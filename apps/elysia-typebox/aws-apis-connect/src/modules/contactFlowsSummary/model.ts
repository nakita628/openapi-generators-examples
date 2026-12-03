import { t, type UnwrapSchema } from 'elysia'

export const ContactFlowsSummaryModel = {
  ListContactFlowsParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListContactFlowsQuery: t.Object({
    contactFlowTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CONTACT_FLOW',
            'CUSTOMER_QUEUE',
            'CUSTOMER_HOLD',
            'CUSTOMER_WHISPER',
            'AGENT_HOLD',
            'AGENT_WHISPER',
            'OUTBOUND_WHISPER',
            'AGENT_TRANSFER',
            'QUEUE_TRANSFER',
          ],
          { default: undefined },
        ),
        { maxItems: 10 },
      ),
    ),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListContactFlowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ContactFlowsSummaryModel = {
  [k in keyof typeof ContactFlowsSummaryModel]: UnwrapSchema<(typeof ContactFlowsSummaryModel)[k]>
}
