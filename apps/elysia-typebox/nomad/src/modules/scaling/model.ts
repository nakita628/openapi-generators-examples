import { t, type UnwrapSchema } from 'elysia'
import { ScalingPolicyListStubSchema } from '../../components/schemas'

export const ScalingModel = {
  GetScalingPoliciesQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetScalingPoliciesHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetScalingPoliciesResponse200: t.Array(ScalingPolicyListStubSchema),
  GetScalingPolicyParams: t.Object({ policyID: t.String() }),
  GetScalingPolicyQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetScalingPolicyHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
} as const

export type ScalingModel = {
  [k in keyof typeof ScalingModel]: UnwrapSchema<(typeof ScalingModel)[k]>
}
