import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CoseSchema,
  EncryptedRecoveryShareSchema,
  GetCommitOutSchema,
  GetTxStatusOutSchema,
  IdentityTypeSchema,
  JavascriptSchema,
  JavascriptAppSchema,
  JavascriptAppCaseSchema,
  JavascriptModulesSchema,
  JoinPolicySchema,
  JwkInfoSchema,
  MemberSchema,
  MembersSchema,
  NodeSchema,
  NodesSchema,
  ProposalSchema,
  ProposalListSchema,
  RecoveryResponseSchema,
  ServiceInfoSchema,
  StateDigestSchema,
  TransactionSchema,
  TransactionIdSchema,
  UserSchema,
  UsersSchema,
  JsonSchema,
  StringSchema,
  DefaultResponse,
} from '../components'

export const govHandler = new Hono()
  .get(
    '/gov/api',
    describeRoute({
      operationId: 'GetGovApi',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JsonSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'OpenAPI schema',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/commit',
    describeRoute({
      description: 'Latest transaction ID that has been committed on the service',
      operationId: 'GetGovCommit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetCommitOutSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Current commit level',
    }),
    validator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        view_history: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        view_history_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals',
    describeRoute({
      operationId: 'GetGovMembersProposals',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalListSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List governance proposals',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId',
    describeRoute({
      operationId: 'GetGovMembersProposalsProposalId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a governance proposal',
    }),
    validator('param', v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    describeRoute({
      operationId: 'GetGovMembersProposalsProposalIdActions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JsonSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Get a proposal's actions",
    }),
    validator('param', v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    describeRoute({
      operationId: 'GetGovMembersProposalsProposalIdBallotsMemberId',
      responses: {
        '200': {
          content: { 'text/javascript': { schema: resolver(JavascriptSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Get a member's ballot",
    }),
    validator(
      'param',
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    describeRoute({
      operationId: 'PostGovMembersProposalsProposalIdBallotsMemberIdSubmit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Submit a ballot',
    }),
    validator(
      'param',
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    describeRoute({
      operationId: 'PostGovMembersProposalsProposalIdWithdraw',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalSchema) } },
          description: 'Default response description',
        },
        '204': { description: 'The proposal no longer exists.' },
        default: DefaultResponse,
      },
      summary: 'Withdraw a governance proposal',
    }),
    validator('param', v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals:create',
    describeRoute({
      operationId: 'PostGovMembersProposalsCreate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Create a governance proposal',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/state-digests/:memberId',
    describeRoute({
      operationId: 'GetGovMembersStateDigestsMemberId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StateDigestSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Get a member's state digest",
    }),
    validator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:ack',
    describeRoute({
      operationId: 'PostGovMembersStateDigestsMemberIdAck',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
      summary: "Acknowledge a member's state digest",
    }),
    validator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    describeRoute({
      operationId: 'PostGovMembersStateDigestsMemberIdUpdate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StateDigestSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Update a member's state digest",
    }),
    validator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt',
    describeRoute({
      description: 'A signed statement from the service over a transaction entry in the ledger',
      operationId: 'GetGovReceipt',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JsonSchema) } },
          description: 'Default response description',
        },
        '202': {
          content: { 'text/plain': { schema: resolver(StringSchema) } },
          description:
            'The transaction is not yet available. The response describes why and the Retry-After header indicates when to retry.',
        },
        default: DefaultResponse,
      },
      summary: 'Receipt for a transaction',
    }),
    validator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt/cose',
    describeRoute({
      description:
        'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
      operationId: 'GetGovReceiptCose',
      responses: {
        '200': {
          content: { 'application/cose': { schema: resolver(CoseSchema) } },
          description: 'Default response description',
        },
        '202': {
          content: { 'text/plain': { schema: resolver(StringSchema) } },
          description:
            'The transaction is not yet available. The response describes why and the Retry-After header indicates when to retry.',
        },
        default: DefaultResponse,
      },
      summary: 'COSE receipt for a transaction',
    }),
    validator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
        identity_type: v.optional(IdentityTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    describeRoute({
      operationId: 'GetGovRecoveryEncryptedSharesMemberId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EncryptedRecoveryShareSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get an encrypted recovery share',
    }),
    validator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    describeRoute({
      operationId: 'PostGovRecoveryMembersMemberIdRecover',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RecoveryResponseSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Submit a recovery share',
    }),
    validator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/constitution',
    describeRoute({
      operationId: 'GetGovServiceConstitution',
      responses: {
        '200': {
          content: { 'text/javascript': { schema: resolver(JavascriptSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the service constitution',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/info',
    describeRoute({
      operationId: 'GetGovServiceInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInfoSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get service information',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-app',
    describeRoute({
      operationId: 'GetGovServiceJavascriptApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JavascriptAppSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the installed JavaScript application',
    }),
    validator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        case: v.optional(JavascriptAppCaseSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules',
    describeRoute({
      operationId: 'GetGovServiceJavascriptModules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JavascriptModulesSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List JavaScript modules',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    describeRoute({
      operationId: 'GetGovServiceJavascriptModulesModuleName',
      responses: {
        '200': {
          content: { 'text/javascript': { schema: resolver(JavascriptSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a JavaScript module',
    }),
    validator('param', v.object({ moduleName: v.string() })),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/join-policy',
    describeRoute({
      operationId: 'GetGovServiceJoinPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JoinPolicySchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the service join policy',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/jwk',
    describeRoute({
      operationId: 'GetGovServiceJwk',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JwkInfoSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get accepted JWT issuers and keys',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members',
    describeRoute({
      operationId: 'GetGovServiceMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MembersSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List consortium members',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members/:memberId',
    describeRoute({
      operationId: 'GetGovServiceMembersMemberId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a consortium member',
    }),
    validator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes',
    describeRoute({
      operationId: 'GetGovServiceNodes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NodesSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List service nodes',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes/:nodeId',
    describeRoute({
      operationId: 'GetGovServiceNodesNodeId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NodeSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a service node',
    }),
    validator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/commit',
    describeRoute({
      operationId: 'GetGovServiceTransactionsCommit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the latest committed transaction',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/:transactionId',
    describeRoute({
      operationId: 'GetGovServiceTransactionsTransactionId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get transaction status',
    }),
    validator(
      'param',
      v.object({ transactionId: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)) }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users',
    describeRoute({
      operationId: 'GetGovServiceUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List application users',
    }),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users/:userId',
    describeRoute({
      operationId: 'GetGovServiceUsersUserId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get an application user',
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    validator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/tx',
    describeRoute({
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      operationId: 'GetGovTx',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetTxStatusOutSchema) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Current status of a transaction',
    }),
    validator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
