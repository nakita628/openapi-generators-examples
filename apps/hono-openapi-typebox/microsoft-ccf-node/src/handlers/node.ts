import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttestationSchema,
  BinarySchema,
  ConsensusConfigDetailsSchema,
  CoseSchema,
  GetAttestationsOutSchema,
  GetCommitOutSchema,
  GetHistoricalCacheInfoOutSchema,
  GetNetworkInfoOutSchema,
  GetNodeNodeInfoSchema,
  GetNodesOutSchema,
  GetQuotesOutSchema,
  GetServicePreviousIdentityOutSchema,
  GetStateOutSchema,
  GetTxStatusOutSchema,
  GetVersionOutSchema,
  IdentityTypeSchema,
  JWTRefreshMetricsSchema,
  JavaScriptMetricsSchema,
  NodeMetricsSchema,
  QuoteSchema,
  SelfSignedNodeCertificateInfoSchema,
  ServiceConfigurationSchema,
  TransactionIdSchema,
  BooleanSchema,
  JsonSchema,
  StringSchema,
  StringToConsensusNodeConfigSchema,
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

export const nodeHandler = new Hono()
  .get(
    '/node/api',
    describeRoute({
      operationId: 'GetNodeApi',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JsonSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'OpenAPI schema',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/attestations',
    describeRoute({
      operationId: 'GetNodeAttestations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetAttestationsOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/attestations/self',
    describeRoute({
      operationId: 'GetNodeAttestationsSelf',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttestationSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/backup',
    describeRoute({
      operationId: 'GetNodeBackup',
      responses: {
        '200': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/commit',
    describeRoute({
      description: 'Latest transaction ID that has been committed on the service',
      operationId: 'GetNodeCommit',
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
    '/node/config',
    describeRoute({
      operationId: 'GetNodeConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StringToConsensusNodeConfigSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/consensus',
    describeRoute({
      operationId: 'GetNodeConsensus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConsensusConfigDetailsSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/historical_cache',
    describeRoute({
      operationId: 'GetNodeHistoricalCache',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetHistoricalCacheInfoOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/index/strategies',
    describeRoute({
      operationId: 'GetNodeIndexStrategies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JsonSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/js_metrics',
    describeRoute({
      operationId: 'GetNodeJsMetrics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JavaScriptMetricsSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/jwt_keys/refresh/metrics',
    describeRoute({
      operationId: 'GetNodeJwtKeysRefreshMetrics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JWTRefreshMetricsSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk',
    describeRoute({
      description:
        "Redirect to the corresponding /node/ledger_chunk/{chunk_name} endpoint for the ledger chunk including the sequence number specified in the 'since' query parameter. If 'include_committed_prefix' is true and no committed file is available, this may temporarily redirect to a synthetic committed-prefix resource.",
      operationId: 'GetNodeLedgerChunk',
      responses: {
        '307': { description: 'Redirect to a temporary committed ledger prefix.' },
        '308': { description: 'Redirect to the selected ledger chunk.' },
        '404': { description: 'No matching ledger chunk is available.' },
        default: DefaultResponse,
      },
      summary: 'Download ledger chunk',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Codec(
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
          include_committed_prefix: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk',
    describeRoute({
      description:
        "Redirect to the corresponding /node/ledger_chunk/{chunk_name} endpoint for the ledger chunk including the sequence number specified in the 'since' query parameter. If 'include_committed_prefix' is true and no committed file is available, this may temporarily redirect to a synthetic committed-prefix resource.",
      operationId: 'HeadNodeLedgerChunk',
      responses: {
        '307': { description: 'Redirect to a temporary committed ledger prefix.' },
        '308': { description: 'Redirect to the selected ledger chunk.' },
        '404': { description: 'No matching ledger chunk is available.' },
        default: DefaultResponse,
      },
      summary: 'Ledger chunk metadata',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Codec(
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
          include_committed_prefix: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    describeRoute({
      description:
        'Download a synthetic chunk containing only committed ledger entries. Supports HTTP Range and digest headers. The resource is not a canonical .committed ledger file and must not be used for recovery.',
      operationId: 'GetNodeLedgerChunkCommittedPrefixChunkName',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(BinarySchema)) },
          },
          description: 'The requested committed ledger prefix.',
        },
        '206': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(BinarySchema)) },
          },
          description: 'The requested byte range of the committed ledger prefix.',
        },
        '304': { description: 'The requested committed ledger prefix has not changed.' },
        '404': { description: 'The requested committed ledger prefix is not available.' },
        default: DefaultResponse,
      },
      summary: 'Download committed ledger prefix',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ chunk_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    describeRoute({
      description:
        'Metadata about a synthetic chunk containing only committed ledger entries. The resource is not a canonical .committed ledger file.',
      operationId: 'HeadNodeLedgerChunkCommittedPrefixChunkName',
      responses: {
        '200': { description: 'Metadata for the requested committed ledger prefix.' },
        '206': { description: 'Metadata for the requested committed ledger prefix range.' },
        '304': { description: 'The requested committed ledger prefix has not changed.' },
        '404': { description: 'The requested committed ledger prefix is not available.' },
        default: DefaultResponse,
      },
      summary: 'Committed ledger prefix metadata',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ chunk_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/:chunk_name',
    describeRoute({
      description:
        'Download a specific ledger chunk by name. Supports HTTP Range header for partial downloads.',
      operationId: 'GetNodeLedgerChunkChunkName',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(BinarySchema)) },
          },
          description: 'The requested ledger chunk.',
        },
        '206': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(BinarySchema)) },
          },
          description: 'The requested byte range of the ledger chunk.',
        },
        '304': { description: 'The requested ledger chunk has not changed.' },
        '404': { description: 'The requested ledger chunk is not available.' },
        default: DefaultResponse,
      },
      summary: 'Download ledger chunk',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ chunk_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/:chunk_name',
    describeRoute({
      description:
        'Metadata about a specific ledger chunk (Content-Length and x-ms-ccf-ledger-chunk-name)',
      operationId: 'HeadNodeLedgerChunkChunkName',
      responses: {
        '200': { description: 'Metadata for the requested ledger chunk.' },
        '206': { description: 'Metadata for the requested ledger chunk range.' },
        '304': { description: 'The requested ledger chunk has not changed.' },
        '404': { description: 'The requested ledger chunk is not available.' },
        default: DefaultResponse,
      },
      summary: 'Ledger chunk metadata',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ chunk_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/metrics',
    describeRoute({
      operationId: 'GetNodeMetrics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NodeMetricsSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/network',
    describeRoute({
      operationId: 'GetNodeNetwork',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetNetworkInfoOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/network/nodes',
    describeRoute({
      operationId: 'GetNodeNetworkNodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetNodesOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          host: Type.Optional(StringSchema),
          port: Type.Optional(StringSchema),
          status: Type.Optional(StringSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/network/nodes/primary',
    describeRoute({
      operationId: 'GetNodeNetworkNodesPrimary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetNodeNodeInfoSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/network/nodes/self',
    describeRoute({
      operationId: 'GetNodeNetworkNodesSelf',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetNodeNodeInfoSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/network/nodes/:node_id',
    describeRoute({
      operationId: 'GetNodeNetworkNodesNodeId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetNodeNodeInfoSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ node_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/node/network/nodes/:node_id',
    describeRoute({
      operationId: 'DeleteNodeNetworkNodesNodeId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BooleanSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ node_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/network/removable_nodes',
    describeRoute({
      operationId: 'GetNodeNetworkRemovableNodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetNodesOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/primary',
    describeRoute({
      operationId: 'GetNodePrimary',
      responses: {
        '200': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/primary',
    describeRoute({
      operationId: 'HeadNodePrimary',
      responses: {
        '308': { description: 'Redirect to the current primary node.' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/quotes',
    describeRoute({
      operationId: 'GetNodeQuotes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetQuotesOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/quotes/self',
    describeRoute({
      operationId: 'GetNodeQuotesSelf',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuoteSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ready/app',
    describeRoute({
      operationId: 'GetNodeReadyApp',
      responses: {
        '204': { description: 'Default response description' },
        '503': { description: 'The application frontend is not ready.' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ready/gov',
    describeRoute({
      operationId: 'GetNodeReadyGov',
      responses: {
        '204': { description: 'Default response description' },
        '503': { description: 'The governance frontend is not ready.' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/receipt',
    describeRoute({
      description: 'A signed statement from the service over a transaction entry in the ledger',
      operationId: 'GetNodeReceipt',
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
    validator('query', toStandardSchemaV1(Type.Object({ transaction_id: TransactionIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/receipt/cose',
    describeRoute({
      description:
        'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
      operationId: 'GetNodeReceiptCose',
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
          transaction_id: TransactionIdSchema,
          identity_type: Type.Optional(IdentityTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/self_signed_certificate',
    describeRoute({
      operationId: 'GetNodeSelfSignedCertificate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SelfSignedNodeCertificateInfoSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/service/configuration',
    describeRoute({
      operationId: 'GetNodeServiceConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceConfigurationSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/service/previous_identity',
    describeRoute({
      operationId: 'GetNodeServicePreviousIdentity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetServicePreviousIdentityOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/snapshot',
    describeRoute({
      operationId: 'GetNodeSnapshot',
      responses: {
        '308': { description: 'Redirect to the selected snapshot.' },
        '404': { description: 'No matching snapshot is available.' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(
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
  .on(
    'HEAD',
    '/node/snapshot',
    describeRoute({
      operationId: 'HeadNodeSnapshot',
      responses: {
        '308': { description: 'Redirect to the selected snapshot.' },
        '404': { description: 'No matching snapshot is available.' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(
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
    '/node/snapshot/:snapshot_name',
    describeRoute({
      operationId: 'GetNodeSnapshotSnapshotName',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(BinarySchema)) },
          },
          description: 'The requested snapshot.',
        },
        '206': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(BinarySchema)) },
          },
          description: 'The requested byte range of the snapshot.',
        },
        '304': { description: 'The requested snapshot has not changed.' },
        '404': { description: 'The requested snapshot is not available.' },
        default: DefaultResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ snapshot_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot/:snapshot_name',
    describeRoute({
      operationId: 'HeadNodeSnapshotSnapshotName',
      responses: {
        '200': { description: 'Metadata for the requested snapshot.' },
        '206': { description: 'Metadata for the requested snapshot range.' },
        '304': { description: 'The requested snapshot has not changed.' },
        '404': { description: 'The requested snapshot is not available.' },
        default: DefaultResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ snapshot_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/node/snapshot:create',
    describeRoute({
      operationId: 'PostNodeSnapshotCreate',
      responses: {
        '204': { description: 'Default response description' },
        '404': { description: 'The required operator feature is not enabled on this interface.' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/state',
    describeRoute({
      operationId: 'GetNodeState',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetStateOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/tx',
    describeRoute({
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      operationId: 'GetNodeTx',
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
    validator('query', toStandardSchemaV1(Type.Object({ transaction_id: TransactionIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/version',
    describeRoute({
      operationId: 'GetNodeVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetVersionOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
