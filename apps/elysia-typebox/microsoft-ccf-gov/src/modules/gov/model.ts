import { t, type UnwrapSchema } from 'elysia'

export const GovModel = {
  GetGovApiQuery: t.Object({ 'api-version': t.Optional(t.String({ default: 'latest' })) }),
  GetGovCommitQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
    view_history: t.Optional(t.Boolean()),
    view_history_since: t.Optional(t.Integer({ minimum: 0, maximum: 18446744073709552000 })),
  }),
  GetGovMembersProposalsQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovMembersProposalsProposalIdParams: t.Object({
    proposalId: t.String({ pattern: '^[a-f0-9]{64}$' }),
  }),
  GetGovMembersProposalsProposalIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovMembersProposalsProposalIdActionsParams: t.Object({
    proposalId: t.String({ pattern: '^[a-f0-9]{64}$' }),
  }),
  GetGovMembersProposalsProposalIdActionsQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovMembersProposalsProposalIdBallotsMemberIdParams: t.Object({
    proposalId: t.String({ pattern: '^[a-f0-9]{64}$' }),
    memberId: t.String({
      pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
      maxLength: 3552,
    }),
  }),
  GetGovMembersProposalsProposalIdBallotsMemberIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  PostGovMembersProposalsCreateQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovMembersStateDigestsMemberIdParams: t.Object({
    memberId: t.String({
      pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
      maxLength: 3552,
    }),
  }),
  GetGovMembersStateDigestsMemberIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovReceiptQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
    transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }),
  }),
  GetGovReceiptCoseQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
    transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }),
    identity_type: t.Optional(t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })),
  }),
  GetGovRecoveryEncryptedSharesMemberIdParams: t.Object({
    memberId: t.String({
      pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
      maxLength: 3552,
    }),
  }),
  GetGovRecoveryEncryptedSharesMemberIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceConstitutionQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceInfoQuery: t.Object({ 'api-version': t.Optional(t.String({ default: 'latest' })) }),
  GetGovServiceJavascriptAppQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
    case: t.Optional(t.Literal('original')),
  }),
  GetGovServiceJavascriptModulesQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceJavascriptModulesModuleNameParams: t.Object({ moduleName: t.String() }),
  GetGovServiceJavascriptModulesModuleNameQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceJoinPolicyQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceJwkQuery: t.Object({ 'api-version': t.Optional(t.String({ default: 'latest' })) }),
  GetGovServiceMembersQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceMembersMemberIdParams: t.Object({
    memberId: t.String({
      pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
      maxLength: 3552,
    }),
  }),
  GetGovServiceMembersMemberIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceNodesQuery: t.Object({ 'api-version': t.Optional(t.String({ default: 'latest' })) }),
  GetGovServiceNodesNodeIdParams: t.Object({
    nodeId: t.String({
      pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
      maxLength: 3552,
    }),
  }),
  GetGovServiceNodesNodeIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceTransactionsCommitQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceTransactionsTransactionIdParams: t.Object({
    transactionId: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }),
  }),
  GetGovServiceTransactionsTransactionIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovServiceUsersQuery: t.Object({ 'api-version': t.Optional(t.String({ default: 'latest' })) }),
  GetGovServiceUsersUserIdParams: t.Object({
    userId: t.String({
      pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
      maxLength: 3552,
    }),
  }),
  GetGovServiceUsersUserIdQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
  }),
  GetGovTxQuery: t.Object({
    'api-version': t.Optional(t.String({ default: 'latest' })),
    transaction_id: t.String({ pattern: '^[0-9]+\\.[0-9]+$' }),
  }),
} as const

export type GovModel = { [k in keyof typeof GovModel]: UnwrapSchema<(typeof GovModel)[k]> }
