import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  listUsersQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  getUserParams: t.Object({ userId: t.String() }),
  deleteUserParams: t.Object({ userId: t.String() }),
  listGroupsQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  getGroupParams: t.Object({ groupId: t.String() }),
  deleteGroupParams: t.Object({ groupId: t.String() }),
  listPoliciesQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  getPolicyParams: t.Object({ policyId: t.String() }),
  updatePolicyParams: t.Object({ policyId: t.String() }),
  deletePolicyParams: t.Object({ policyId: t.String() }),
  listGroupMembersParams: t.Object({ groupId: t.String() }),
  listGroupMembersQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  addGroupMembershipParams: t.Object({ groupId: t.String(), userId: t.String() }),
  deleteGroupMembershipParams: t.Object({ groupId: t.String(), userId: t.String() }),
  listUserCredentialsParams: t.Object({ userId: t.String() }),
  listUserCredentialsQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  createCredentialsParams: t.Object({ userId: t.String() }),
  getCredentialsParams: t.Object({ userId: t.String(), accessKeyId: t.String() }),
  deleteCredentialsParams: t.Object({ userId: t.String(), accessKeyId: t.String() }),
  listUserGroupsParams: t.Object({ userId: t.String() }),
  listUserGroupsQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  listUserPoliciesParams: t.Object({ userId: t.String() }),
  listUserPoliciesQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
    effective: t.Optional(t.Boolean({ default: false })),
  }),
  attachPolicyToUserParams: t.Object({ userId: t.String(), policyId: t.String() }),
  detachPolicyFromUserParams: t.Object({ userId: t.String(), policyId: t.String() }),
  createUserExternalPrincipalParams: t.Object({ userId: t.String() }),
  createUserExternalPrincipalQuery: t.Object({ principalId: t.String() }),
  deleteUserExternalPrincipalParams: t.Object({ userId: t.String() }),
  deleteUserExternalPrincipalQuery: t.Object({ principalId: t.String() }),
  listUserExternalPrincipalsParams: t.Object({ userId: t.String() }),
  listUserExternalPrincipalsQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  getExternalPrincipalQuery: t.Object({ principalId: t.String() }),
  listGroupPoliciesParams: t.Object({ groupId: t.String() }),
  listGroupPoliciesQuery: t.Object({
    prefix: t.Optional(t.String()),
    after: t.Optional(t.String()),
    amount: t.Optional(t.Integer({ minimum: -1, maximum: 1000, default: 100 })),
  }),
  attachPolicyToGroupParams: t.Object({ groupId: t.String(), policyId: t.String() }),
  detachPolicyFromGroupParams: t.Object({ groupId: t.String(), policyId: t.String() }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
