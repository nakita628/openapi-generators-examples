import { Elysia, t } from 'elysia'
import {
  BasicJoinPolicySchema,
  CCFErrorSchema,
  EncryptedRecoveryShareSchema,
  FailureSchema,
  GetCommitOutSchema,
  GetTxStatusOutSchema,
  JavascriptAppSchema,
  JavascriptModuleSchema,
  JavascriptModuleArraySchema,
  JavascriptModulesSchema,
  JoinPolicySchema,
  JwkSchema,
  JwkInfoSchema,
  JwkArraySchema,
  JwtIssuerSchema,
  MemberSchema,
  MemberIdSchema,
  MemberIdArraySchema,
  MemberIdToFailureSchema,
  MemberIdToBooleanSchema,
  MemberRecoveryRoleSchema,
  MemberStatusSchema,
  MemberArraySchema,
  MembersSchema,
  NetworkInterfaceSchema,
  NodeSchema,
  NodeIdSchema,
  NodeStatusSchema,
  NodeArraySchema,
  NodesSchema,
  ProposalSchema,
  ProposalListSchema,
  ProposalStateSchema,
  ProposalArraySchema,
  ServiceConfigurationSchema,
  ServiceInfoSchema,
  ServiceStatusSchema,
  SnpJoinPolicySchema,
  StateDigestSchema,
  TcbVersionPolicySchema,
  TransactionSchema,
  TransactionIdSchema,
  TransactionIdArraySchema,
  TxStatusSchema,
  UVMEndorsementsDataSchema,
  UserSchema,
  UserIdSchema,
  UserArraySchema,
  UsersSchema,
  VirtualJoinPolicySchema,
  BooleanSchema,
  JsonSchema,
  StringSchema,
  StringArraySchema,
  StringToJwkArraySchema,
  StringToJwtIssuerSchema,
  StringToNetworkInterfaceSchema,
  StringToTcbVersionPolicySchema,
  StringToUVMEndorsementsDataSchema,
  StringToStringSchema,
  StringToStringToUVMEndorsementsDataSchema,
  Uint32Schema,
  Uint64Schema,
} from '../../components/schemas'
import { GovModel } from './model'

export const gov = new Elysia()
  .model({
    BasicJoinPolicy: BasicJoinPolicySchema,
    CCFError: CCFErrorSchema,
    EncryptedRecoveryShare: EncryptedRecoveryShareSchema,
    Failure: FailureSchema,
    GetCommitOut: GetCommitOutSchema,
    GetTxStatusOut: GetTxStatusOutSchema,
    JavascriptApp: JavascriptAppSchema,
    JavascriptModule: JavascriptModuleSchema,
    JavascriptModuleArray: JavascriptModuleArraySchema,
    JavascriptModules: JavascriptModulesSchema,
    JoinPolicy: JoinPolicySchema,
    Jwk: JwkSchema,
    JwkInfo: JwkInfoSchema,
    JwkArray: JwkArraySchema,
    JwtIssuer: JwtIssuerSchema,
    Member: MemberSchema,
    MemberId: MemberIdSchema,
    MemberIdArray: MemberIdArraySchema,
    MemberIdToFailure: MemberIdToFailureSchema,
    MemberIdToBoolean: MemberIdToBooleanSchema,
    MemberRecoveryRole: MemberRecoveryRoleSchema,
    MemberStatus: MemberStatusSchema,
    MemberArray: MemberArraySchema,
    Members: MembersSchema,
    NetworkInterface: NetworkInterfaceSchema,
    Node: NodeSchema,
    NodeId: NodeIdSchema,
    NodeStatus: NodeStatusSchema,
    NodeArray: NodeArraySchema,
    Nodes: NodesSchema,
    Proposal: ProposalSchema,
    ProposalList: ProposalListSchema,
    ProposalState: ProposalStateSchema,
    ProposalArray: ProposalArraySchema,
    ServiceConfiguration: ServiceConfigurationSchema,
    ServiceInfo: ServiceInfoSchema,
    ServiceStatus: ServiceStatusSchema,
    SnpJoinPolicy: SnpJoinPolicySchema,
    StateDigest: StateDigestSchema,
    TcbVersionPolicy: TcbVersionPolicySchema,
    Transaction: TransactionSchema,
    TransactionId: TransactionIdSchema,
    TransactionIdArray: TransactionIdArraySchema,
    TxStatus: TxStatusSchema,
    UVMEndorsementsData: UVMEndorsementsDataSchema,
    User: UserSchema,
    UserId: UserIdSchema,
    UserArray: UserArraySchema,
    Users: UsersSchema,
    VirtualJoinPolicy: VirtualJoinPolicySchema,
    Boolean: BooleanSchema,
    Json: JsonSchema,
    String: StringSchema,
    StringArray: StringArraySchema,
    StringToJwkArray: StringToJwkArraySchema,
    StringToJwtIssuer: StringToJwtIssuerSchema,
    StringToNetworkInterface: StringToNetworkInterfaceSchema,
    StringToTcbVersionPolicy: StringToTcbVersionPolicySchema,
    StringToUVMEndorsementsData: StringToUVMEndorsementsDataSchema,
    StringToString: StringToStringSchema,
    StringToStringToUVMEndorsementsData: StringToStringToUVMEndorsementsDataSchema,
    Uint32: Uint32Schema,
    Uint64: Uint64Schema,
  })
  .get('/gov/api', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovApiQuery,
    response: { 200: 'Json', default: 'CCFError' },
    detail: { tags: [], summary: 'OpenAPI schema', operationId: 'GetGovApi' },
  })
  .get('/gov/commit', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovCommitQuery,
    response: { 200: 'GetCommitOut', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Current commit level',
      description: 'Latest transaction ID that has been committed on the service',
      operationId: 'GetGovCommit',
    },
  })
  .get('/gov/members/proposals', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovMembersProposalsQuery,
    response: { 200: 'ProposalList', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'List governance proposals',
      operationId: 'GetGovMembersProposals',
    },
  })
  .get('/gov/members/proposals/:proposalId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovMembersProposalsProposalIdParams,
    query: GovModel.GetGovMembersProposalsProposalIdQuery,
    response: { 200: 'Proposal', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get a governance proposal',
      operationId: 'GetGovMembersProposalsProposalId',
    },
  })
  .get('/gov/members/proposals/:proposalId/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovMembersProposalsProposalIdActionsParams,
    query: GovModel.GetGovMembersProposalsProposalIdActionsQuery,
    response: { 200: 'Json', default: 'CCFError' },
    detail: {
      tags: [],
      summary: "Get a proposal's actions",
      operationId: 'GetGovMembersProposalsProposalIdActions',
    },
  })
  .get('/gov/members/proposals/:proposalId/ballots/:memberId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovMembersProposalsProposalIdBallotsMemberIdParams,
    query: GovModel.GetGovMembersProposalsProposalIdBallotsMemberIdQuery,
    response: { 200: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: "Get a member's ballot",
      operationId: 'GetGovMembersProposalsProposalIdBallotsMemberId',
    },
  })
  .post('/gov/members/proposals:create', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.PostGovMembersProposalsCreateQuery,
    response: { 200: 'Proposal', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Create a governance proposal',
      operationId: 'PostGovMembersProposalsCreate',
    },
  })
  .get('/gov/members/state-digests/:memberId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovMembersStateDigestsMemberIdParams,
    query: GovModel.GetGovMembersStateDigestsMemberIdQuery,
    response: { 200: 'StateDigest', default: 'CCFError' },
    detail: {
      tags: [],
      summary: "Get a member's state digest",
      operationId: 'GetGovMembersStateDigestsMemberId',
    },
  })
  .get('/gov/receipt', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovReceiptQuery,
    response: { 200: 'Json', 202: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Receipt for a transaction',
      description: 'A signed statement from the service over a transaction entry in the ledger',
      operationId: 'GetGovReceipt',
    },
  })
  .get('/gov/receipt/cose', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovReceiptCoseQuery,
    response: { 200: t.Void(), 202: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'COSE receipt for a transaction',
      description:
        'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
      operationId: 'GetGovReceiptCose',
    },
  })
  .get('/gov/recovery/encrypted-shares/:memberId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovRecoveryEncryptedSharesMemberIdParams,
    query: GovModel.GetGovRecoveryEncryptedSharesMemberIdQuery,
    response: { 200: 'EncryptedRecoveryShare', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get an encrypted recovery share',
      operationId: 'GetGovRecoveryEncryptedSharesMemberId',
    },
  })
  .get('/gov/service/constitution', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceConstitutionQuery,
    response: { 200: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get the service constitution',
      operationId: 'GetGovServiceConstitution',
    },
  })
  .get('/gov/service/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceInfoQuery,
    response: { 200: 'ServiceInfo', default: 'CCFError' },
    detail: { tags: [], summary: 'Get service information', operationId: 'GetGovServiceInfo' },
  })
  .get('/gov/service/javascript-app', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceJavascriptAppQuery,
    response: { 200: 'JavascriptApp', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get the installed JavaScript application',
      operationId: 'GetGovServiceJavascriptApp',
    },
  })
  .get('/gov/service/javascript-modules', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceJavascriptModulesQuery,
    response: { 200: 'JavascriptModules', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'List JavaScript modules',
      operationId: 'GetGovServiceJavascriptModules',
    },
  })
  .get('/gov/service/javascript-modules/:moduleName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovServiceJavascriptModulesModuleNameParams,
    query: GovModel.GetGovServiceJavascriptModulesModuleNameQuery,
    response: { 200: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get a JavaScript module',
      operationId: 'GetGovServiceJavascriptModulesModuleName',
    },
  })
  .get('/gov/service/join-policy', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceJoinPolicyQuery,
    response: { 200: 'JoinPolicy', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get the service join policy',
      operationId: 'GetGovServiceJoinPolicy',
    },
  })
  .get('/gov/service/jwk', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceJwkQuery,
    response: { 200: 'JwkInfo', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get accepted JWT issuers and keys',
      operationId: 'GetGovServiceJwk',
    },
  })
  .get('/gov/service/members', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceMembersQuery,
    response: { 200: 'Members', default: 'CCFError' },
    detail: { tags: [], summary: 'List consortium members', operationId: 'GetGovServiceMembers' },
  })
  .get('/gov/service/members/:memberId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovServiceMembersMemberIdParams,
    query: GovModel.GetGovServiceMembersMemberIdQuery,
    response: { 200: 'Member', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get a consortium member',
      operationId: 'GetGovServiceMembersMemberId',
    },
  })
  .get('/gov/service/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceNodesQuery,
    response: { 200: 'Nodes', default: 'CCFError' },
    detail: { tags: [], summary: 'List service nodes', operationId: 'GetGovServiceNodes' },
  })
  .get('/gov/service/nodes/:nodeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovServiceNodesNodeIdParams,
    query: GovModel.GetGovServiceNodesNodeIdQuery,
    response: { 200: 'Node', default: 'CCFError' },
    detail: { tags: [], summary: 'Get a service node', operationId: 'GetGovServiceNodesNodeId' },
  })
  .get('/gov/service/transactions/commit', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceTransactionsCommitQuery,
    response: { 200: 'Transaction', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get the latest committed transaction',
      operationId: 'GetGovServiceTransactionsCommit',
    },
  })
  .get('/gov/service/transactions/:transactionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovServiceTransactionsTransactionIdParams,
    query: GovModel.GetGovServiceTransactionsTransactionIdQuery,
    response: { 200: 'Transaction', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get transaction status',
      operationId: 'GetGovServiceTransactionsTransactionId',
    },
  })
  .get('/gov/service/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovServiceUsersQuery,
    response: { 200: 'Users', default: 'CCFError' },
    detail: { tags: [], summary: 'List application users', operationId: 'GetGovServiceUsers' },
  })
  .get('/gov/service/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovModel.GetGovServiceUsersUserIdParams,
    query: GovModel.GetGovServiceUsersUserIdQuery,
    response: { 200: 'User', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Get an application user',
      operationId: 'GetGovServiceUsersUserId',
    },
  })
  .get('/gov/tx', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovModel.GetGovTxQuery,
    response: { 200: 'GetTxStatusOut', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Current status of a transaction',
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      operationId: 'GetGovTx',
    },
  })
