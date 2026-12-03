import { t, type UnwrapSchema } from 'elysia'
import { DataRetrievalRulesListSchema } from '../../components/schemas'

export const PoliciesModel = {
  GetDataRetrievalPolicyParams: t.Object({ accountId: t.String() }),
  GetDataRetrievalPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetDataRetrievalPolicyParams: t.Object({ accountId: t.String() }),
  SetDataRetrievalPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetDataRetrievalPolicyBody: t.Object({
    Policy: t.Optional(
      t.Object(
        { Rules: t.Optional(t.Intersect([DataRetrievalRulesListSchema, t.Unknown()])) },
        { description: 'Data retrieval policy.' },
      ),
    ),
  }),
} as const

export type PoliciesModel = {
  [k in keyof typeof PoliciesModel]: UnwrapSchema<(typeof PoliciesModel)[k]>
}
