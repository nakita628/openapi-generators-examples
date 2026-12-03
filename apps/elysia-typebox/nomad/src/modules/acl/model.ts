import { t, type UnwrapSchema } from 'elysia'
import { ACLPolicyListStubSchema, ACLTokenListStubSchema } from '../../components/schemas'

export const AclModel = {
  PostACLBootstrapQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostACLBootstrapHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetACLPoliciesQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetACLPoliciesHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetACLPoliciesResponse200: t.Array(ACLPolicyListStubSchema),
  GetACLPolicyParams: t.Object({ policyName: t.String() }),
  GetACLPolicyQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetACLPolicyHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostACLPolicyParams: t.Object({ policyName: t.String() }),
  PostACLPolicyQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostACLPolicyHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DeleteACLPolicyParams: t.Object({ policyName: t.String() }),
  DeleteACLPolicyQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  DeleteACLPolicyHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetACLTokenSelfQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetACLTokenSelfHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetACLTokenParams: t.Object({ tokenAccessor: t.String() }),
  GetACLTokenQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetACLTokenHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostACLTokenParams: t.Object({ tokenAccessor: t.String() }),
  PostACLTokenQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostACLTokenHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DeleteACLTokenParams: t.Object({ tokenAccessor: t.String() }),
  DeleteACLTokenQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  DeleteACLTokenHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PostACLTokenOnetimeQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostACLTokenOnetimeHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  PostACLTokenOnetimeExchangeQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostACLTokenOnetimeExchangeHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetACLTokensQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetACLTokensHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetACLTokensResponse200: t.Array(ACLTokenListStubSchema),
} as const

export type AclModel = { [k in keyof typeof AclModel]: UnwrapSchema<(typeof AclModel)[k]> }
