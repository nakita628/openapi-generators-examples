import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getAccessPoliciesQuery: t.Object({
    region: t.String(),
    name: t.Optional(t.String()),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageCursor: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    realmIdentifier: t.Optional(t.String()),
    realmType: t.Optional(t.String()),
    status: t.Optional(t.String()),
  }),
  postAccessPoliciesQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postAccessPoliciesHeaders: t.Object({ 'x-request-id': t.String() }),
  getConfigQuery: t.Object({
    region: t.String(),
    includeOrgMetadata: t.Optional(t.Boolean()),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAccessPolicyParams: t.Object({ id: t.String() }),
  getAccessPolicyQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postAccessPolicyParams: t.Object({ id: t.String() }),
  postAccessPolicyQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postAccessPolicyHeaders: t.Object({ 'x-request-id': t.String() }),
  deleteAccessPolicyParams: t.Object({ id: t.String() }),
  deleteAccessPolicyQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteAccessPolicyHeaders: t.Object({ 'x-request-id': t.String() }),
  getTokensQuery: t.Object({
    region: t.String(),
    accessPolicyId: t.Optional(t.String()),
    accessPolicyIds: t.Optional(t.String()),
    accessPolicyName: t.Optional(t.String()),
    accessPolicyRealmIdentifier: t.Optional(t.String()),
    accessPolicyRealmType: t.Optional(t.String()),
    accessPolicyStatus: t.Optional(t.String()),
    expiresAfter: t.Optional(t.String()),
    expiresBefore: t.Optional(t.String()),
    includeExpired: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageCursor: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postTokensQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postTokensHeaders: t.Object({ 'x-request-id': t.String() }),
  getTokenParams: t.Object({ id: t.String() }),
  getTokenQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postTokenParams: t.Object({ id: t.String() }),
  postTokenQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postTokenHeaders: t.Object({ 'x-request-id': t.String() }),
  deleteTokenParams: t.Object({ id: t.String() }),
  deleteTokenQuery: t.Object({
    region: t.String(),
    orgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteTokenHeaders: t.Object({ 'x-request-id': t.String() }),
  deleteTokenResponse200: t.Object({}),
  listStacksV1Query: t.Object({
    org: t.String({ description: 'slug of the org to restrict the search to' }),
    page: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'page to retrieve',
      default: 1,
    }),
    pageSize: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'page size to retrieve',
      default: 10,
    }),
  }),
  getStackV1Params: t.Object({ idOrSlug: t.String({ description: 'id of the stack to get' }) }),
  updateStackV1Params: t.Object({
    idOrSlug: t.String({ description: 'id of the stack to update' }),
  }),
  deleteStackV1Params: t.Object({
    idOrSlug: t.String({ description: 'id of the stack to delete' }),
  }),
  getStackConnectionsV1Params: t.Object({
    idOrSlug: t.String({ description: 'id or slug of the stack' }),
  }),
  checkStackReadinessV1Params: t.Object({
    idOrSlug: t.String({ description: 'id of the stack to check readiness' }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
