import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const govHandler = new Hono()
  .get(
    '/gov/api',
    describeRoute({
      operationId: 'GetGovApi',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JsonSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'OpenAPI schema',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/commit',
    describeRoute({
      description: 'Latest transaction ID that has been committed on the service',
      operationId: 'GetGovCommit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetCommitOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Current commit level',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'api-version': Type.Optional(Type.String({ default: 'latest' })),
          view_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          view_history_since: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 18446744073709552000,
                () => 'must be <= 18446744073709552000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals',
    describeRoute({
      operationId: 'GetGovMembersProposals',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProposalListSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List governance proposals',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId',
    describeRoute({
      operationId: 'GetGovMembersProposalsProposalId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProposalSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a governance proposal',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    describeRoute({
      operationId: 'GetGovMembersProposalsProposalIdActions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JsonSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Get a proposal's actions",
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    describeRoute({
      operationId: 'GetGovMembersProposalsProposalIdBallotsMemberId',
      responses: {
        '200': {
          content: {
            'text/javascript': { schema: resolver(toStandardSchemaV1(JavascriptSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Get a member's ballot",
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }),
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    describeRoute({
      operationId: 'PostGovMembersProposalsProposalIdBallotsMemberIdSubmit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProposalSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Submit a ballot',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }),
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    describeRoute({
      operationId: 'PostGovMembersProposalsProposalIdWithdraw',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProposalSchema)) } },
          description: 'Default response description',
        },
        '204': { description: 'The proposal no longer exists.' },
        default: DefaultResponse,
      },
      summary: 'Withdraw a governance proposal',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals:create',
    describeRoute({
      operationId: 'PostGovMembersProposalsCreate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProposalSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Create a governance proposal',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/state-digests/:memberId',
    describeRoute({
      operationId: 'GetGovMembersStateDigestsMemberId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StateDigestSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Get a member's state digest",
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    describeRoute({
      operationId: 'PostGovMembersStateDigestsMemberIdUpdate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StateDigestSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: "Update a member's state digest",
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt',
    describeRoute({
      description: 'A signed statement from the service over a transaction entry in the ledger',
      operationId: 'GetGovReceipt',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JsonSchema)) } },
          description: 'Default response description',
        },
        '202': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(StringSchema)) } },
          description:
            'The transaction is not yet available. The response describes why and the Retry-After header indicates when to retry.',
        },
        default: DefaultResponse,
      },
      summary: 'Receipt for a transaction',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'api-version': Type.Optional(Type.String({ default: 'latest' })),
          transaction_id: TransactionIdSchema,
        }),
      ),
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
          content: { 'application/cose': { schema: resolver(toStandardSchemaV1(CoseSchema)) } },
          description: 'Default response description',
        },
        '202': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(StringSchema)) } },
          description:
            'The transaction is not yet available. The response describes why and the Retry-After header indicates when to retry.',
        },
        default: DefaultResponse,
      },
      summary: 'COSE receipt for a transaction',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'api-version': Type.Optional(Type.String({ default: 'latest' })),
          transaction_id: TransactionIdSchema,
          identity_type: Type.Optional(IdentityTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    describeRoute({
      operationId: 'GetGovRecoveryEncryptedSharesMemberId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptedRecoveryShareSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get an encrypted recovery share',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    describeRoute({
      operationId: 'PostGovRecoveryMembersMemberIdRecover',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RecoveryResponseSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Submit a recovery share',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/constitution',
    describeRoute({
      operationId: 'GetGovServiceConstitution',
      responses: {
        '200': {
          content: {
            'text/javascript': { schema: resolver(toStandardSchemaV1(JavascriptSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the service constitution',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/info',
    describeRoute({
      operationId: 'GetGovServiceInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceInfoSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get service information',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-app',
    describeRoute({
      operationId: 'GetGovServiceJavascriptApp',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JavascriptAppSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the installed JavaScript application',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'api-version': Type.Optional(Type.String({ default: 'latest' })),
          case: Type.Optional(JavascriptAppCaseSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules',
    describeRoute({
      operationId: 'GetGovServiceJavascriptModules',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JavascriptModulesSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List JavaScript modules',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    describeRoute({
      operationId: 'GetGovServiceJavascriptModulesModuleName',
      responses: {
        '200': {
          content: {
            'text/javascript': { schema: resolver(toStandardSchemaV1(JavascriptSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a JavaScript module',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ moduleName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/join-policy',
    describeRoute({
      operationId: 'GetGovServiceJoinPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JoinPolicySchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the service join policy',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/jwk',
    describeRoute({
      operationId: 'GetGovServiceJwk',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JwkInfoSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get accepted JWT issuers and keys',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members',
    describeRoute({
      operationId: 'GetGovServiceMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MembersSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List consortium members',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members/:memberId',
    describeRoute({
      operationId: 'GetGovServiceMembersMemberId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MemberSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a consortium member',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          memberId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes',
    describeRoute({
      operationId: 'GetGovServiceNodes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodesSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List service nodes',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes/:nodeId',
    describeRoute({
      operationId: 'GetGovServiceNodesNodeId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodeSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get a service node',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/commit',
    describeRoute({
      operationId: 'GetGovServiceTransactionsCommit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get the latest committed transaction',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/:transactionId',
    describeRoute({
      operationId: 'GetGovServiceTransactionsTransactionId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get transaction status',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ transactionId: Type.String({ pattern: '^[0-9]+\\.[0-9]+$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users',
    describeRoute({
      operationId: 'GetGovServiceUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UsersSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'List application users',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users/:userId',
    describeRoute({
      operationId: 'GetGovServiceUsersUserId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Get an application user',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({
            pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
            maxLength: 3552,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/tx',
    describeRoute({
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      operationId: 'GetGovTx',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTxStatusOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Current status of a transaction',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'api-version': Type.Optional(Type.String({ default: 'latest' })),
          transaction_id: TransactionIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
