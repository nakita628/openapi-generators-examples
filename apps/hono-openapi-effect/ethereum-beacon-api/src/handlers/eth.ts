import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BroadcastValidationSchema,
  ValidatorResponseSchema,
  ValidatorBalanceResponseSchema,
  ValidatorIdentityResponseSchema,
  BuilderResponseSchema,
  ValidatorStatusSchema,
  BuilderStatusSchema,
  CommitteeSchema,
  AttesterDutySchema,
  ProposerDutySchema,
  PtcDutySchema,
  AltairSyncDutySchema,
  BeaconCommitteeSelectionSchema,
  SyncCommitteeSelectionSchema,
  ForkSchema,
  CheckpointSchema,
  Uint64Schema,
  NetworkIdentitySchema,
  PeerSchema,
  PeerIdSchema,
  PeerConnectionStateSchema,
  PeerConnectionDirectionSchema,
  GenesisTimeSchema,
  VersionSchema,
  ClientVersionV1Schema,
  ForkVersionSchema,
  DependentRootSchema,
  ExecutionOptimisticSchema,
  FinalizedSchema,
  RootSchema,
  GraffitiSchema,
  SignatureSchema,
  ErrorMessageSchema,
  IndexedErrorMessageSchema,
  Phase0BeaconStateSchema,
  Phase0BeaconBlockSchema,
  Phase0SignedBeaconBlockSchema,
  Phase0SignedBeaconBlockHeaderSchema,
  Phase0AttesterSlashingSchema,
  Phase0ProposerSlashingSchema,
  Phase0SignedVoluntaryExitSchema,
  Phase0SignedAggregateAndProofSchema,
  Phase0AttestationSchema,
  Phase0AttestationDataSchema,
  AltairBeaconBlockSchema,
  AltairSignedBeaconBlockSchema,
  AltairLightClientBootstrapSchema,
  AltairLightClientUpdateSchema,
  AltairLightClientFinalityUpdateSchema,
  AltairLightClientOptimisticUpdateSchema,
  AltairBeaconStateSchema,
  AltairSyncCommitteeSignatureSchema,
  AltairSyncCommitteeSubscriptionSchema,
  AltairSignedContributionAndProofSchema,
  AltairSyncCommitteeContributionSchema,
  AltairSyncCommitteeSchema,
  ExecutionAddressSchema,
  BellatrixBeaconStateSchema,
  BellatrixBeaconBlockSchema,
  BellatrixSignedBeaconBlockSchema,
  BellatrixBlindedBeaconBlockSchema,
  BellatrixSignedBlindedBeaconBlockSchema,
  ConsensusVersionSchema,
  SignedValidatorRegistrationSchema,
  CapellaBeaconStateSchema,
  CapellaBeaconBlockSchema,
  CapellaSignedBeaconBlockSchema,
  CapellaBlindedBeaconBlockSchema,
  CapellaSignedBlindedBeaconBlockSchema,
  CapellaLightClientBootstrapSchema,
  CapellaLightClientUpdateSchema,
  CapellaLightClientFinalityUpdateSchema,
  CapellaLightClientOptimisticUpdateSchema,
  CapellaSignedBLSToExecutionChangeSchema,
  DenebBeaconStateSchema,
  DenebBlockContentsSchema,
  DenebSignedBeaconBlockSchema,
  DenebSignedBlockContentsSchema,
  DenebBlindedBeaconBlockSchema,
  DenebSignedBlindedBeaconBlockSchema,
  DenebLightClientBootstrapSchema,
  DenebLightClientUpdateSchema,
  DenebLightClientFinalityUpdateSchema,
  DenebLightClientOptimisticUpdateSchema,
  BlobsSchema,
  VersionedHashSchema,
  ElectraBeaconStateSchema,
  ElectraBlockContentsSchema,
  ElectraSignedBeaconBlockSchema,
  ElectraSignedBlockContentsSchema,
  ElectraBlindedBeaconBlockSchema,
  ElectraSignedBlindedBeaconBlockSchema,
  ElectraAttestationSchema,
  ElectraSingleAttestationSchema,
  ElectraAttesterSlashingSchema,
  ElectraSignedAggregateAndProofSchema,
  ElectraLightClientBootstrapSchema,
  ElectraLightClientUpdateSchema,
  ElectraLightClientFinalityUpdateSchema,
  ElectraLightClientOptimisticUpdateSchema,
  ElectraPendingDepositsSchema,
  ElectraPendingConsolidationsSchema,
  ElectraPendingPartialWithdrawalsSchema,
  FuluBeaconStateSchema,
  GloasPendingDepositsSchema,
  GloasPendingPartialWithdrawalsSchema,
  GloasPendingConsolidationsSchema,
  GloasBeaconStateSchema,
  GloasLightClientBootstrapSchema,
  GloasLightClientUpdateSchema,
  GloasLightClientFinalityUpdateSchema,
  GloasLightClientOptimisticUpdateSchema,
  GloasBeaconBlockSchema,
  GloasSignedBeaconBlockSchema,
  GloasBlockContentsSchema,
  GloasSignedExecutionPayloadBidSchema,
  GloasExecutionPayloadEnvelopeSchema,
  GloasSignedExecutionPayloadEnvelopeSchema,
  GloasSignedExecutionPayloadEnvelopeContentsSchema,
  GloasPayloadAttestationDataSchema,
  GloasPayloadTimelinessCommitteeSchema,
  GloasPayloadAttestationSchema,
  GloasPayloadAttestationMessageSchema,
  GloasAttestationSchema,
  GloasAttesterSlashingSchema,
  GloasSignedAggregateAndProofSchema,
  GloasSignedProposerPreferencesSchema,
  FuluBlockContentsSchema,
  FuluSignedBlockContentsSchema,
  FuluDataColumnSidecarsSchema,
  GloasDataColumnSidecarsSchema,
  GloasBuilderConfigSchema,
  GloasBuilderPreferencesEntrySchema,
  GloasBuilderPendingWithdrawalsSchema,
  GloasBuilderPendingPaymentsSchema,
  NodeSchema,
  ExtraDataSchema,
  NodeV2Schema,
  SyncCommitteeRewardsSchema,
  BlockRewardsSchema,
  AttestationsRewardsSchema,
  InvalidRequestResponse,
  NotFoundResponse,
  NotAcceptableResponse,
  UnsupportedMediaTypeResponse,
  InternalErrorResponse,
  NotImplementedErrorResponse,
  CurrentlySyncingResponse,
} from '../components'

export const ethHandler = new Hono()
  .get(
    '/eth/v1/beacon/genesis',
    describeRoute({
      operationId: 'getGenesis',
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: "Retrieve details of the chain's genesis.",
      description: "Retrieve details of the chain's genesis which can be used to identify chain.",
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      genesis_time: GenesisTimeSchema,
                      genesis_validators_root: RootSchema,
                      genesis_fork_version: ForkVersionSchema,
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Chain genesis info is not yet known',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Chain genesis info is not yet known' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/root',
    describeRoute({
      operationId: 'getStateRoot',
      summary: 'Get state SSZ HashTreeRoot',
      description:
        "Calculates HashTreeRoot for state with given 'stateId'. If stateId is root, same value will be returned.",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Struct({
                      root: RootSchema.annotate({
                        description: 'HashTreeRoot of BeaconState object',
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/fork',
    describeRoute({
      operationId: 'getStateFork',
      summary: 'Get Fork object for requested state',
      description:
        "Returns [Fork](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object for state with given 'stateId'.",
      tags: ['Beacon', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: ForkSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/finality_checkpoints',
    describeRoute({
      operationId: 'getStateFinalityCheckpoints',
      summary: 'Get state finality checkpoints',
      description:
        "Returns finality checkpoints for state with given 'stateId'.\nIn case finality is not yet achieved, checkpoint should return epoch 0 and ZERO_HASH as root.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Struct({
                      previous_justified: CheckpointSchema,
                      current_justified: CheckpointSchema,
                      finalized: CheckpointSchema,
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators',
    describeRoute({
      operationId: 'getStateValidators',
      summary: 'Get validators from state',
      description:
        'Returns filterable list of validators with their balance, status and index.\n\nInformation will be returned for all indices or public key that match known validators.  If an index or public key does not\nmatch any known validator, no information will be returned but this will not cause an error.  There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each validator, and can be used to confirm\nfor which inputs a response has been returned.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(ValidatorResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state or validator ID, or status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '414': {
          description: 'Too many validator IDs',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 414, message: 'Too many validator IDs in request' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    description:
                      'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
                  }),
                ).check(Schema.isMaxLength(64), Schema.isUnique()),
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    ValidatorStatusSchema,
                    Schema.Literals(['active', 'pending', 'exited', 'withdrawal']),
                  ]),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validators',
    describeRoute({
      operationId: 'postStateValidators',
      summary: 'Get validators from state',
      description:
        'Returns filterable list of validators with their balance, status and index.\n\nInformation will be returned for all indices or public key that match known validators.  If an index or public key does not\nmatch any known validator, no information will be returned but this will not cause an error.  There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each validator, and can be used to confirm\nfor which inputs a response has been returned.\n\nThe POST variant of this endpoint has the same semantics as the GET endpoint but passes\nthe lists of IDs and statuses via a POST body in order to enable larger requests.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(ValidatorResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state or validator ID, or status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
              }),
          ),
          statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                ValidatorStatusSchema,
                Schema.Literals(['active', 'pending', 'exited', 'withdrawal']),
              ]),
            )
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators/:validator_id',
    describeRoute({
      operationId: 'getStateValidator',
      summary: 'Get validator from state by id',
      description:
        'Returns validator specified by state and id or public key along with status and balance.',
      tags: ['Beacon', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: ValidatorResponseSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state or validator ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                StateNotFound: { value: { code: 404, message: 'State not found' } },
                ValidatorNotFound: { value: { code: 404, message: 'Validator not found' } },
              },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ state_id: Schema.String, validator_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    describeRoute({
      operationId: 'getStateValidatorBalances',
      summary: 'Get validator balances from state',
      description:
        'Returns filterable list of validators balances.\n\nBalances will be returned for all indices or public key that match known validators. If an index or public key does not\nmatch any known validator, no balance will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; the index is returned for each balance, and can be used to confirm for which inputs a\nresponse has been returned.\n\nDepending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(ValidatorBalanceResponseSchema),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[Container{index: uint64, balance: uint64}, VALIDATOR_REGISTRY_LIMIT]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'Invalid state or validator ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '414': {
          description: 'Too many validator IDs',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 414, message: 'Too many validator IDs in request' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    description:
                      'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
                  }),
                ).check(Schema.isMaxLength(64), Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    describeRoute({
      operationId: 'postStateValidatorBalances',
      summary: 'Get validator balances from state',
      description:
        'Returns filterable list of validators balances.\n\nBalances will be returned for all indices or public keys that match known validators. If an index or public key does not\nmatch any known validator, no balance will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; the index is returned for each balance, and can be used to confirm for which inputs a\nresponse has been returned.\n\nDepending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(ValidatorBalanceResponseSchema),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[Container{index: uint64, balance: uint64}, VALIDATOR_REGISTRY_LIMIT]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'Invalid state ID or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_identities',
    describeRoute({
      operationId: 'postStateValidatorIdentities',
      summary: 'Get validator identities from state',
      description:
        'Returns filterable list of validators identities.\n\nIdentities will be returned for all indices or public keys that match known validators. If an index or public key does not\nmatch any known validator, no identity will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering.\n\n Depending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(ValidatorIdentityResponseSchema),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[Container{index: uint64, pubkey: BLSPubkey, activation_epoch: uint64}, VALIDATOR_REGISTRY_LIMIT]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'Invalid state ID or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/builders',
    describeRoute({
      operationId: 'getStateBuilders',
      summary: 'Get builders from state',
      description:
        'Returns filterable list of builders with their status and index.\n\nInformation will be returned for all indices or public keys that match known builders. If an index or public key does not\nmatch any known builder, no information will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each builder, and can be used to confirm\nfor which inputs a response has been returned.\n\nReturns 400 if the requested state is prior to Gloas.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(BuilderResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state ID, builder ID, or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
              }),
          ),
          statuses: Schema.optionalKey(
            Schema.Array(BuilderStatusSchema)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/committees',
    describeRoute({
      operationId: 'getEpochCommittees',
      summary: 'Get all committees for a state.',
      description: 'Retrieves the committees for the given state.',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(CommitteeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state ID, index, epoch, slot, or combination thereof',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Slot does not belong in epoch' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          epoch: Schema.optionalKey(Uint64Schema),
          index: Schema.optionalKey(Uint64Schema),
          slot: Schema.optionalKey(Uint64Schema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/sync_committees',
    describeRoute({
      operationId: 'getEpochSyncCommittees',
      summary: 'Get sync committees for a state.',
      description:
        'Retrieves the sync committee of the requested epoch for the given state, which is the current or the next sync committee of the state. Also returns the subcommittee assignments.',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: AltairSyncCommitteeSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state ID or epoch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: {
                code: 400,
                message: 'Epoch is outside the sync committee period of the state',
              },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ epoch: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/ptc',
    describeRoute({
      operationId: 'getStatePtc',
      summary: 'Get the payload timeliness committee for a slot.',
      description:
        'Returns the [payload timeliness committee](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-get_ptc) for the requested slot from the state with the given `state_id`.\nShould return 400 if the state retrieved or the requested slot is prior to Gloas.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Struct({
                      slot: Uint64Schema,
                      validators: GloasPayloadTimelinessCommitteeSchema,
                    }),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `Container{slot: Slot, validators: Vector[ValidatorIndex, PTC_SIZE]}` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description:
            'Invalid state ID or slot, pre-Gloas state or slot, or slot outside the PTC window',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Slot is outside the PTC window of the state' },
            },
          },
        },
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ slot: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/randao',
    describeRoute({
      operationId: 'getStateRandao',
      summary: 'Get the RANDAO mix for some epoch in a specified state.',
      description:
        "Fetch the RANDAO mix for the requested epoch from the state identified by `state_id`.\n\nIf an epoch is not specified then the RANDAO mix for the state's current epoch will be returned.\n\nBy adjusting the `state_id` parameter you can query for any historic value of the RANDAO mix.\nOrdinarily states from the same epoch will mutate the RANDAO mix for that epoch as blocks are\napplied.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Struct({
                      randao: RootSchema.annotate({
                        description: 'RANDAO mix for requested epoch in state.',
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid state ID or epoch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: {
                code: 400,
                message: 'Epoch is out of range for the `randao_mixes` of the state',
              },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ epoch: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_consolidations',
    describeRoute({
      operationId: 'getPendingConsolidations',
      summary: 'Get State Pending Consolidations',
      description:
        "Returns pending consolidations for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description:
                'The active consensus version to which the pending consolidations belong.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([
                      GloasPendingConsolidationsSchema,
                      ElectraPendingConsolidationsSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[PendingConsolidation, PENDING_CONSOLIDATIONS_LIMIT]` bytes before Gloas or `ProgressiveList[PendingConsolidation]` bytes from Gloas onwards.',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_deposits',
    describeRoute({
      operationId: 'getPendingDeposits',
      summary: 'Get State Pending Deposits',
      description:
        "Returns pending deposits for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description: 'The active consensus version to which the pending deposits belong.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[PendingDeposit, PENDING_DEPOSITS_LIMIT]` bytes before Gloas or `ProgressiveList[PendingDeposit]` bytes from Gloas onwards.',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_partial_withdrawals',
    describeRoute({
      operationId: 'getPendingPartialWithdrawals',
      summary: 'Get State Pending Partial Withdrawals',
      description:
        "Returns pending partial withdrawals for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description:
                'The active consensus version to which the pending partial withdrawals belong.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([
                      GloasPendingPartialWithdrawalsSchema,
                      ElectraPendingPartialWithdrawalsSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[PendingPartialWithdrawal, PENDING_PARTIAL_WITHDRAWALS_LIMIT]` bytes before Gloas or `ProgressiveList[PendingPartialWithdrawal]` bytes from Gloas onwards.',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/proposer_lookahead',
    describeRoute({
      operationId: 'getProposerLookahead',
      summary: 'Get State Proposer Lookahead',
      description:
        'Returns [proposer lookahead](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/fulu/beacon-chain.md#new-proposerlookahead) for the state with the given `state_id`.\nShould return 400 if the state retrieved is prior to Fulu.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description:
                'The active consensus version to which the proposer lookahead data belongs.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(Uint64Schema).check(Schema.isBetweenLength(64, 64)),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `Vector[ValidatorIndex, (MIN_SEED_LOOKAHEAD + 1) * SLOTS_PER_EPOCH]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_withdrawals',
    describeRoute({
      operationId: 'getBuilderPendingWithdrawals',
      summary: 'Get State Builder Pending Withdrawals',
      description:
        "Returns pending builder withdrawals for state with given 'stateId'. Should return 400 if the state retrieved is prior to Gloas.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description:
                'The active consensus version to which the pending builder withdrawals belong.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: GloasBuilderPendingWithdrawalsSchema,
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `ProgressiveList[BuilderPendingWithdrawal]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_payments',
    describeRoute({
      operationId: 'getBuilderPendingPayments',
      summary: 'Get State Builder Pending Payments',
      description:
        "Returns pending builder payments for state with given 'stateId'. Should return 400 if the state retrieved is prior to Gloas.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description:
                'The active consensus version to which the pending builder payments belong.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: GloasBuilderPendingPaymentsSchema,
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `Vector[BuilderPendingPayment, 2 * SLOTS_PER_EPOCH]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers',
    describeRoute({
      operationId: 'getBlockHeaders',
      summary: 'Get block headers',
      description:
        'Retrieves block headers matching given query. By default it will fetch current head slot blocks.',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Array(
                      Schema.Struct({
                        root: RootSchema,
                        canonical: Schema.Boolean,
                        header: Phase0SignedBeaconBlockHeaderSchema,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The slot or parent root supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid slot: current' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          parent_root: Schema.optionalKey(RootSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers/:block_id',
    describeRoute({
      operationId: 'getBlockHeader',
      summary: 'Get block header',
      description: 'Retrieves block header for given block id.',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Struct({
                      root: RootSchema,
                      canonical: Schema.Boolean,
                      header: Phase0SignedBeaconBlockHeaderSchema,
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blinded_blocks',
    describeRoute({
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Publish a signed block.',
      deprecated: true,
      operationId: 'publishBlindedBlockV2',
      description:
        'Instructs the beacon node to use the components of the `SignedBlindedBeaconBlock` to construct and publish a \n`SignedBeaconBlock` by swapping out the `transactions_root` for the corresponding full list of `transactions`.\nThe beacon node should broadcast a newly constructed `SignedBeaconBlock` to the beacon network,\nto be included in the beacon chain. The beacon node is not required to validate the signed\n`BeaconBlock`, and a successful response (20X) only indicates that the broadcast has been\nsuccessful. The beacon node is expected to integrate the new block into its state, and\ntherefore validate the block internally, however blocks which fail the validation are still\nbroadcast but a different status code is returned (202). Before Bellatrix, this endpoint will accept \na `SignedBeaconBlock`. The broadcast behaviour may be adjusted via the `broadcast_validation`\nquery parameter.\n\nThis endpoint only supports forks through Fulu. Gloas blocks do not have a blinded form and\nMUST be published through `POST /eth/v2/beacon/blocks`.\n',
      responses: {
        '200': {
          description:
            "The block was validated successfully and has been broadcast. It has also been integrated into the beacon node's database.",
        },
        '202': {
          description:
            "The block failed validation, but was successfully broadcast anyway. It was not integrated into the beacon node's database.",
        },
        '400': {
          description:
            'The `SignedBlindedBeaconBlock` object is invalid or broadcast validation failed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block: missing signature' },
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'eth-consensus-version': Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
          ]).annotate({ jsonSchemaExamples: ['fulu'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          ElectraSignedBlindedBeaconBlockSchema,
          DenebSignedBlindedBeaconBlockSchema,
          CapellaSignedBlindedBeaconBlockSchema,
          BellatrixSignedBlindedBeaconBlockSchema,
          AltairSignedBeaconBlockSchema,
          Phase0SignedBeaconBlockSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blocks',
    describeRoute({
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Publish a signed block.',
      operationId: 'publishBlockV2',
      description:
        'Instructs the beacon node to broadcast a newly signed beacon block to the beacon network,\nto be included in the beacon chain. A success response (20x) indicates that the block\npassed gossip validation and was successfully broadcast onto the network.\nThe beacon node is also expected to integrate the block into the state, but may broadcast it\nbefore doing so, so as to aid timely delivery of the block. Should the block fail full\nvalidation, a separate success response code (202) is used to indicate that the block was\nsuccessfully broadcast but failed integration. For Deneb/Electra/Fulu, this additionally instructs\nthe beacon node to broadcast all given blobs. For Gloas and later, blobs are broadcast as part\nof the `ExecutionPayloadEnvelope` and are not submitted with the block. The broadcast behaviour\nmay be adjusted via the `broadcast_validation` query parameter.\n',
      responses: {
        '200': {
          description:
            "The block was validated successfully and has been broadcast. It has also been integrated into the beacon node's database.",
        },
        '202': {
          description:
            "The block could not be integrated into the beacon node's database as it failed validation, but was successfully broadcast.",
        },
        '400': {
          description: 'The `SignedBeaconBlock` object is invalid or broadcast validation failed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block: missing signature' },
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'eth-consensus-version': ConsensusVersionSchema,
          'eth-builder-url': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: ['https://builder.example.com'],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          GloasSignedBeaconBlockSchema,
          FuluSignedBlockContentsSchema,
          ElectraSignedBlockContentsSchema,
          DenebSignedBlockContentsSchema,
          CapellaSignedBeaconBlockSchema,
          BellatrixSignedBeaconBlockSchema,
          AltairSignedBeaconBlockSchema,
          Phase0SignedBeaconBlockSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_bids',
    describeRoute({
      operationId: 'publishExecutionPayloadBid',
      summary: 'Publish signed execution payload bid',
      description:
        'Instructs the beacon node to broadcast a signed execution payload bid to the network,\nto be gossiped for potential inclusion in block building. The beacon node SHOULD run gossip\nvalidation on the bid before broadcasting it, but MAY skip validation for bids submitted by a\nlocally configured builder to reduce publishing latency. A success response (20x) indicates\nthat the bid was successfully broadcast onto the network.\n',
      tags: ['Beacon'],
      responses: {
        '200': { description: 'The bid has been broadcast.' },
        '400': {
          description:
            'The `SignedExecutionPayloadBid` object is invalid or failed gossip validation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid signed execution payload bid' },
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator('json', Schema.toStandardSchemaV1(GloasSignedExecutionPayloadBidSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_envelopes',
    describeRoute({
      operationId: 'publishExecutionPayloadEnvelope',
      summary: 'Publish signed execution payload envelope',
      description:
        'Instructs the beacon node to broadcast a signed execution payload envelope to the network,\nto be gossiped for payload validation. A success response (20x) indicates\nthat the envelope passed gossip validation and was successfully broadcast onto the network.\nThe beacon node is also expected to integrate the envelope into the state, but may broadcast it\nbefore doing so, so as to aid timely delivery of the envelope. Should the envelope fail full\nvalidation, a separate success response code (202) is used to indicate that the envelope was\nsuccessfully broadcast but failed integration. The broadcast behaviour may be adjusted via\nthe `broadcast_validation` query parameter.\n\nThe request body can be either form, distinguished by the `Eth-Blob-Data-Included`\nheader:\n- A `SignedExecutionPayloadEnvelopeContents` object (header `true`) containing the signed\n  envelope along with blobs and KZG proofs. This is used in stateless operation (multi-BN\n  setups, distributed validators, failover) where the receiving beacon node does not have\n  the blobs cached.\n- A `SignedExecutionPayloadEnvelope` object (header `false`) containing only the signed\n  envelope. This is used in stateful operation where the beacon node has the blobs and\n  KZG proofs cached from block production and attaches them before broadcasting.\n',
      tags: ['Beacon', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description:
            "The envelope was validated successfully and has been broadcast. It has also been integrated into the beacon node's database.",
        },
        '202': {
          description:
            "The envelope could not be integrated into the beacon node's database as it failed validation, but was successfully broadcast.",
        },
        '400': {
          description:
            'The signed envelope object is invalid, broadcast validation failed, or an envelope\nwithout blob data was submitted but the beacon node has no cached blobs and KZG\nproofs to attach (e.g. because block production happened on a different beacon node).\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid signed execution payload envelope' },
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'eth-consensus-version': ConsensusVersionSchema,
          'eth-blob-data-included': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          GloasSignedExecutionPayloadEnvelopeContentsSchema,
          GloasSignedExecutionPayloadEnvelopeSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/execution_payload_envelopes/:block_id',
    describeRoute({
      operationId: 'getSignedExecutionPayloadEnvelope',
      summary: 'Get signed execution payload envelope',
      description:
        'Retrieves signed execution payload envelope for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: GloasSignedExecutionPayloadEnvelopeSchema,
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `SignedExecutionPayloadEnvelope` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Execution payload envelope not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Execution payload envelope not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/proposer_preferences',
    describeRoute({
      operationId: 'getProposerPreferences',
      summary: 'Get signed proposer preferences',
      description:
        'Retrieves signed proposer preferences known by the node for upcoming proposal slots.\n\nSigned proposer preferences are only broadcast once per proposal slot and dependent root.\nThis allows builders to retrieve the ones that were broadcast before they subscribed to the\n`proposer_preferences` event.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description:
                'The active consensus version at the proposal slot of the returned proposer preferences.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
                    data: Schema.Array(GloasSignedProposerPreferencesSchema),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `ProgressiveList[SignedProposerPreferences]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'The slot or dependent root could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid slot parameter' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          dependent_root: Schema.optionalKey(RootSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id',
    describeRoute({
      operationId: 'getBlockV2',
      summary: 'Get block',
      description:
        'Retrieves block details for given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                      'gloas',
                    ]).annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([
                      GloasSignedBeaconBlockSchema,
                      ElectraSignedBeaconBlockSchema,
                      DenebSignedBeaconBlockSchema,
                      CapellaSignedBeaconBlockSchema,
                      BellatrixSignedBeaconBlockSchema,
                      AltairSignedBeaconBlockSchema,
                      Phase0SignedBeaconBlockSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized block bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blocks/:block_id/root',
    describeRoute({
      operationId: 'getBlockRoot',
      summary: 'Get block root',
      description: 'Retrieves hashTreeRoot of BeaconBlock/BeaconBlockHeader',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Struct({
                      root: RootSchema.annotate({
                        description: 'HashTreeRoot of BeaconBlock/BeaconBlockHeader object',
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id/attestations',
    describeRoute({
      operationId: 'getBlockAttestationsV2',
      summary: 'Get block attestations',
      description: 'Retrieves attestation included in requested block.',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': {
              $ref: '#/components/headers/Eth-Consensus-Version',
              description: 'The active consensus version to which the attestations belong.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                      'gloas',
                    ]).annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([
                      Schema.Array(GloasAttestationSchema),
                      Schema.Array(ElectraAttestationSchema),
                      Schema.Array(Phase0AttestationSchema),
                    ]),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blobs/:block_id',
    describeRoute({
      operationId: 'getBlobs',
      summary: 'Get blobs',
      description:
        'Retrieves blobs for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n\nIf the `versioned_hashes` parameter is specified, only the blobs for the specified versioned hashes will be returned.\nThe response contains one blob for each requested versioned hash that matches a KZG commitment in the block, also\nwhen the block contains that commitment at more than one index. Blobs are returned as an ordered list matching the\norder of the first occurrence of their corresponding KZG commitments in the block.\n\nAfter the Fulu fork, only supernodes (which custody all data columns) are required to return blobs. Clients may implement\nblob reconstruction logic for non-super nodes.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: BlobsSchema,
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[Blob, MAX_BLOB_COMMITMENTS_PER_BLOCK]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versioned_hashes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(VersionedHashSchema).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/debug/beacon/data_column_sidecars/:block_id',
    describeRoute({
      operationId: 'getDebugDataColumnSidecars',
      summary: 'Get data column sidecars',
      description:
        'Retrieves data column sidecars for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n\nIf the `indices` parameter is specified, only the data column sidecars with the specified indices will be returned. There are no guarantees\nfor the returned data column sidecars in terms of ordering.\n',
      tags: ['Debug'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals(['fulu', 'gloas']).annotate({
                      jsonSchemaExamples: ['gloas'],
                    }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([
                      GloasDataColumnSidecarsSchema,
                      FuluDataColumnSidecarsSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `List[DataColumnSidecar, NUMBER_OF_COLUMNS]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Uint64Schema).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/sync_committee/:block_id',
    describeRoute({
      operationId: 'getSyncCommitteeRewards',
      summary: 'Get sync committee rewards',
      description:
        'Retrieves rewards info for sync committee members specified by array of public keys or validator index. If no array is provided, return reward info for every committee member.',
      tags: ['Beacon', 'Rewards'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: SyncCommitteeRewardsSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid get sync committee rewards request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidRequest: {
                  value: {
                    code: 400,
                    message: 'Invalid request to retrieve sync committee rewards info',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/rewards/blocks/:block_id',
    describeRoute({
      operationId: 'getBlockRewards',
      summary: 'Get block rewards',
      description:
        'Retrieve block reward info for a single block. The rewards value is the sum\nof values of the proposer rewards from attestations, sync committees and\nslashings included in the proposal.\n',
      tags: ['Beacon', 'Rewards'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: BlockRewardsSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid get block rewards request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidRequest: {
                  value: { code: 400, message: 'Invalid request to retrieve block rewards info' },
                },
              },
            },
          },
        },
        '404': {
          description: 'Block or required state not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidRequest: {
                  value: { code: 404, message: 'Block or required state not found' },
                },
              },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/attestations/:epoch',
    describeRoute({
      operationId: 'getAttestationsRewards',
      summary: 'Get attestations rewards',
      description:
        'Retrieve attestation reward info for validators specified by array of public keys or validator index. If no array is provided, return reward info for every validator.',
      tags: ['Beacon', 'Rewards'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: AttestationsRewardsSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid get attestations rewards request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidRequest: {
                  value: {
                    code: 400,
                    message: 'Invalid request to retrieve attestations rewards info',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Epoch not known or required data not available',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidRequest: {
                  value: { code: 404, message: 'Epoch not known or required data not available' },
                },
              },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blinded_blocks/:block_id',
    describeRoute({
      operationId: 'getBlindedBlock',
      summary: 'Get blinded block',
      deprecated: true,
      description:
        'Retrieves blinded block for given block ID.\nDepending on `Accept` header it can be returned either as JSON or as bytes serialized by SSZ.\n\nThis endpoint only supports forks through Fulu. Gloas blocks do not have a blinded form.\nUse `GET /eth/v2/beacon/blocks/{block_id}` instead.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                    ]).annotate({ jsonSchemaExamples: ['fulu'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([
                      ElectraSignedBlindedBeaconBlockSchema,
                      DenebSignedBlindedBeaconBlockSchema,
                      CapellaSignedBlindedBeaconBlockSchema,
                      BellatrixSignedBlindedBeaconBlockSchema,
                      AltairSignedBeaconBlockSchema,
                      Phase0SignedBeaconBlockSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized block bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'The block ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block ID: current' },
            },
          },
        },
        '404': {
          description: 'Block not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Block not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/bootstrap/:block_root',
    describeRoute({
      operationId: 'getLightClientBootstrap',
      summary: 'Get `LightClientBootstrap` structure for a requested block root',
      description:
        "Requests the [`LightClientBootstrap`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientbootstrap) structure corresponding to a given post-Altair beacon block root.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_bootstrap`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_bootstrap). To fulfill a request, the requested block's post state needs to be known.\n",
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema,
                    data: Schema.Union([
                      GloasLightClientBootstrapSchema,
                      ElectraLightClientBootstrapSchema,
                      DenebLightClientBootstrapSchema,
                      CapellaLightClientBootstrapSchema,
                      AltairLightClientBootstrapSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `LightClientBootstrap` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'Malformed request parameter',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid block root value' },
            },
          },
        },
        '404': {
          description:
            '`LightClientBootstrap` instance cannot be produced for the given block root',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'LC bootstrap unavailable' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_root: RootSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/updates',
    describeRoute({
      operationId: 'getLightClientUpdatesByRange',
      summary: 'Get `LightClientUpdate` instances in a requested sync committee period range',
      description:
        'Requests the [`LightClientUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientupdate) instances in the sync committee period range `[start_period, start_period + count)`, leading up to the current head sync committee period as selected by fork choice.\nDepending on the `Accept` header they can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_update). They MUST respond with at least the earliest known result within the requested range, and MUST send results in consecutive order (by period). The response MUST NOT contain more than [`min(MAX_REQUEST_LIGHT_CLIENT_UPDATES, count)`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/p2p-interface.md#configuration) results.\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      version: ConsensusVersionSchema,
                      data: Schema.Union([
                        GloasLightClientUpdateSchema,
                        ElectraLightClientUpdateSchema,
                        DenebLightClientUpdateSchema,
                        CapellaLightClientUpdateSchema,
                        AltairLightClientUpdateSchema,
                      ]),
                    }),
                  ),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'Sequence of zero or more `response_chunk`. Each _successful_ `response_chunk` MUST contain a single `LightClientUpdate` payload:\n```\n(\n  response_chunk_len: Little-endian Uint64 byte length of `response_chunk`\n  response_chunk: (\n    context: 4 byte `ForkDigest`\n    payload: SSZ serialized payload bytes\n  )\n)\n```\nUse Accept header to choose this response type\n\nFor each `response_chunk`, the `ForkDigest`-context epoch is determined by `compute_epoch_at_slot(update.attested_header.beacon.slot)` and is used to select the fork namespace of the Response type. Note that the context epoch may differ from the one used to verify the `update.sync_aggregate`, which is based on `update.signature_slot`.\n\nPer `context = compute_fork_digest(genesis_validators_root, epoch)` and `fork_version = compute_fork_version(epoch)`:\n\n| `fork_version`                                                      | Response chunk SSZ type               |\n| ------------------------------------------------------------------- | ------------------------------------- |\n| `GENESIS_FORK_VERSION`                                              | n/a                                   |\n| <nobr>`ALTAIR_FORK_VERSION` through `BELLATRIX_FORK_VERSION`</nobr> | `altair.LightClientUpdate`            |\n| <nobr>`CAPELLA_FORK_VERSION` </nobr>                                | `capella.LightClientUpdate`           |\n| <nobr>`DENEB_FORK_VERSION` </nobr>                                  | `deneb.LightClientUpdate`             |\n| <nobr>`ELECTRA_FORK_VERSION` through `FULU_FORK_VERSION`</nobr>     | `electra.LightClientUpdate`           |\n| <nobr>`GLOAS_FORK_VERSION` and later</nobr>                         | `gloas.LightClientUpdate`             |\n',
              },
            },
          },
        },
        '400': {
          description: 'Malformed or missing request parameter',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidSyncPeriod: {
                  value: { code: 400, message: 'Invalid sync committee period requested' },
                },
                InvalidCount: { value: { code: 400, message: 'Invalid count requested' } },
                MissingStartPeriodValue: {
                  value: { code: 400, message: 'Missing `start_period` value' },
                },
                MissingCountValue: { value: { code: 400, message: 'Missing `count` value' } },
              },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start_period: Uint64Schema, count: Uint64Schema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/finality_update',
    describeRoute({
      operationId: 'getLightClientFinalityUpdate',
      summary: 'Get the latest known `LightClientFinalityUpdate`',
      description:
        'Requests the latest [`LightClientFinalityUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientfinalityupdate) known by the server.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_finality_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_finality_update).\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema,
                    data: Schema.Union([
                      GloasLightClientFinalityUpdateSchema,
                      ElectraLightClientFinalityUpdateSchema,
                      DenebLightClientFinalityUpdateSchema,
                      CapellaLightClientFinalityUpdateSchema,
                      AltairLightClientFinalityUpdateSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `LightClientFinalityUpdate` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '404': {
          description: 'No `LightClientFinalityUpdate` is available',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'LC finality update unavailable' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/optimistic_update',
    describeRoute({
      operationId: 'getLightClientOptimisticUpdate',
      summary: 'Get the latest known `LightClientOptimisticUpdate`',
      description:
        'Requests the latest [`LightClientOptimisticUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientoptimisticupdate) known by the server.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_optimistic_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_optimistic_update).\n',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: ConsensusVersionSchema,
                    data: Schema.Union([
                      GloasLightClientOptimisticUpdateSchema,
                      ElectraLightClientOptimisticUpdateSchema,
                      DenebLightClientOptimisticUpdateSchema,
                      CapellaLightClientOptimisticUpdateSchema,
                      AltairLightClientOptimisticUpdateSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `LightClientOptimisticUpdate` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '404': {
          description: 'No `LightClientOptimisticUpdate` is available',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'LC optimistic update unavailable' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/pool/attestations',
    describeRoute({
      operationId: 'getPoolAttestationsV2',
      summary: 'Get attestations from operations pool',
      description:
        'Retrieves attestations known by the node but not necessarily incorporated into any block',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                      'gloas',
                    ]).annotate({ jsonSchemaExamples: ['gloas'] }),
                    data: Schema.Union([
                      Schema.Array(GloasAttestationSchema),
                      Schema.Array(ElectraAttestationSchema),
                      Schema.Array(Phase0AttestationSchema),
                    ]),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The slot or committee index could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid slot: current' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          committee_index: Schema.optionalKey(Uint64Schema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/pool/attestations',
    describeRoute({
      operationId: 'submitPoolAttestationsV2',
      summary: 'Submit Attestation objects to node',
      description:
        'Submits attestations to the node. Each attestation in the request body is processed individually.\n\nIf an attestation is validated successfully, the node MUST publish that attestation on the appropriate subnet.\n\nIf one or more attestations fail validation, the node MUST return a 400 error with details of which attestations have failed, and why.\n\nPrior to the Electra hard fork, this endpoint MUST be sent Attestation objects only.  At and after the Electra hard fork, this endpoint MUST be sent SingleAttestation objects only.\n',
      tags: ['Beacon', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description: 'Attestations are stored in pool and broadcast on the appropriate subnet',
        },
        '400': {
          description: 'Errors with one or more attestations',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(ElectraSingleAttestationSchema),
          Schema.Array(Phase0AttestationSchema),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/payload_attestations',
    describeRoute({
      operationId: 'getPoolPayloadAttestations',
      summary: 'Get payload attestations from operations pool',
      description:
        'Retrieves payload attestations known by the node but not necessarily incorporated into any block',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
                    data: Schema.Array(GloasPayloadAttestationSchema),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `ProgressiveList[PayloadAttestation]` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'The slot could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid slot parameter' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ slot: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/payload_attestations',
    describeRoute({
      operationId: 'submitPayloadAttestationMessages',
      summary: 'Submit payload attestation messages',
      description:
        'Submits payload attestation messages to the beacon node.\n\nThe beacon node will validate each payload attestation message according to the gossip validation rules\nand, if valid, store it in the pool and broadcast it globally to the network.\n\nA success response indicates that the payload attestation message passed validation and was\nsuccessfully stored and broadcast.\n\nIf one or more payload attestation messages fail validation, the node MUST return a 400 error with details of which messages have failed, and why.\n',
      tags: ['Beacon', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description:
            'Payload attestation messages are stored in pool and broadcasted to the network',
        },
        '400': {
          description: 'Errors with one or more payload attestation messages',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(GloasPayloadAttestationMessageSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/pool/attester_slashings',
    describeRoute({
      operationId: 'getPoolAttesterSlashingsV2',
      summary: 'Get attester slashings from operations pool',
      description:
        'Retrieves attester slashings known by the node but not necessarily incorporated into any block',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                      'gloas',
                    ]).annotate({ jsonSchemaExamples: ['gloas'] }),
                    data: Schema.Union([
                      Schema.Array(GloasAttesterSlashingSchema),
                      Schema.Array(ElectraAttesterSlashingSchema),
                      Schema.Array(Phase0AttesterSlashingSchema),
                    ]),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/pool/attester_slashings',
    describeRoute({
      operationId: 'submitPoolAttesterSlashingsV2',
      summary: "Submit AttesterSlashing object to node's pool",
      description:
        "Submits AttesterSlashing object to node's pool. Upon successful validation the node MUST broadcast it to network.",
      tags: ['Beacon'],
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'Invalid attester slashing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: {
                code: 400,
                message:
                  "Invalid attester slashing, it will never pass validation so it's rejected",
              },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          GloasAttesterSlashingSchema,
          ElectraAttesterSlashingSchema,
          Phase0AttesterSlashingSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/proposer_slashings',
    describeRoute({
      operationId: 'getPoolProposerSlashings',
      summary: 'Get ProposerSlashings from operations pool',
      description:
        'Retrieves proposer slashings known by the node but not necessarily incorporated into any block',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(Phase0ProposerSlashingSchema) }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/proposer_slashings',
    describeRoute({
      operationId: 'submitPoolProposerSlashings',
      summary: "Submit ProposerSlashing object to node's pool",
      description:
        "Submits ProposerSlashing object to node's pool and if passes validation  node MUST broadcast it to network.",
      tags: ['Beacon'],
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'Invalid proposer slashing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: {
                code: 400,
                message:
                  "Invalid proposer slashing, it will never pass validation so it's rejected",
              },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Phase0ProposerSlashingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/sync_committees',
    describeRoute({
      operationId: 'submitPoolSyncCommitteeSignatures',
      summary: 'Submit sync committee signatures to node',
      description:
        'Submits sync committee signature objects to the node.\n\nSync committee signatures are not present in phase0, but are required for Altair networks.\n\nIf a sync committee signature is validated successfully the node MUST publish that sync committee signature on all applicable subnets.\n\nIf one or more sync committee signatures fail validation the node MUST return a 400 error with details of which sync committee signatures have failed, and why.\n',
      tags: ['Beacon', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description:
            'Sync committee signatures are stored in pool and broadcast on appropriate subnet',
        },
        '400': {
          description: 'Errors with one or more sync committee signatures',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSignatureSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/voluntary_exits',
    describeRoute({
      operationId: 'getPoolVoluntaryExits',
      summary: 'Get SignedVoluntaryExit from operations pool',
      description:
        'Retrieves voluntary exits known by the node but not necessarily incorporated into any block',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(Phase0SignedVoluntaryExitSchema) }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/voluntary_exits',
    describeRoute({
      operationId: 'submitPoolVoluntaryExit',
      summary: "Submit SignedVoluntaryExit object to node's pool",
      description:
        "Submits SignedVoluntaryExit object to node's pool and if passes validation node MUST broadcast it to network.",
      tags: ['Beacon'],
      responses: {
        '200': { description: 'Voluntary exit is stored in node and broadcasted to network' },
        '400': {
          description: 'Invalid voluntary exit',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: {
                code: 400,
                message: "Invalid voluntary exit, it will never pass validation so it's rejected",
              },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Phase0SignedVoluntaryExitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/bls_to_execution_changes',
    describeRoute({
      operationId: 'getPoolBLSToExecutionChanges',
      summary: 'Get SignedBLSToExecutionChange from operations pool',
      description:
        'Retrieves BLS to execution changes known by the node but not necessarily incorporated into any block',
      tags: ['Beacon'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(CapellaSignedBLSToExecutionChangeSchema) }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/bls_to_execution_changes',
    describeRoute({
      operationId: 'submitPoolBLSToExecutionChange',
      summary: "Submit SignedBLSToExecutionChange object to node's pool",
      description:
        "Submits a list of SignedBLSToExecutionChange objects to node's pool. Any that pass validation MUST be broadcast to the network.",
      tags: ['Beacon'],
      responses: {
        '200': {
          description:
            'BLS to execution changes were all stored to the pool and broadcast on the appropriate subnet.',
        },
        '400': {
          description: 'Errors in one or more BLS to execution changes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(CapellaSignedBLSToExecutionChangeSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/beacon/states/:state_id',
    describeRoute({
      operationId: 'getStateV2',
      summary: 'Get full BeaconState object',
      description:
        'Returns full BeaconState object for given stateId.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ\n',
      tags: ['Debug'],
      responses: {
        '200': {
          description: 'Success',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                      'gloas',
                    ]).annotate({ jsonSchemaExamples: ['gloas'] }),
                    execution_optimistic: ExecutionOptimisticSchema,
                    finalized: FinalizedSchema,
                    data: Schema.Union([
                      GloasBeaconStateSchema,
                      FuluBeaconStateSchema,
                      ElectraBeaconStateSchema,
                      DenebBeaconStateSchema,
                      CapellaBeaconStateSchema,
                      BellatrixBeaconStateSchema,
                      AltairBeaconStateSchema,
                      Phase0BeaconStateSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized state bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'Invalid state ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid state ID: current' },
            },
          },
        },
        '404': {
          description: 'State not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'State not found' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/beacon/heads',
    describeRoute({
      operationId: 'getDebugChainHeadsV2',
      summary: 'Get fork choice leaves',
      description:
        'Retrieves all possible chain heads (leaves of fork choice tree).\n\nFrom Gloas onwards, a leaf is a `(root, payload_status)` node, so a block can be returned twice,\nonce as its `empty` and once as its `full` node. `payload_status` is optional for compatibility\nwith existing implementations, but beacon nodes should include it. If present, it must be `full`\nfor pre-Gloas leaves.\n',
      tags: ['Debug'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.Struct({
                        root: RootSchema,
                        slot: Uint64Schema,
                        execution_optimistic: ExecutionOptimisticSchema,
                        payload_status: Schema.optionalKey(
                          Schema.Literals(['empty', 'full']).annotate({
                            description:
                              '- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/debug/fork_choice',
    describeRoute({
      operationId: 'getDebugForkChoice',
      summary: 'Get fork choice array',
      deprecated: true,
      description:
        'Retrieves all current fork choice context.\n\nUse `GET /eth/v2/debug/fork_choice` for Gloas and later forks.\n',
      tags: ['Debug'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    justified_checkpoint: CheckpointSchema,
                    finalized_checkpoint: CheckpointSchema,
                    fork_choice_nodes: Schema.Array(NodeSchema)
                      .check(Schema.isMinLength(1))
                      .annotate({ description: 'Fork choice nodes' }),
                    extra_data: Schema.optionalKey(ExtraDataSchema),
                  }).annotate({ description: 'Debugging context of fork choice' }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/fork_choice',
    describeRoute({
      operationId: 'getDebugForkChoiceV2',
      summary: 'Get fork choice array',
      description:
        'Retrieves all current fork choice context, with one node per `(block_root, payload_status)` pair.\nParent links follow the [fork choice tree](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/fork-choice.md#modified-get_node_children).\nEach pre-Gloas block has a single `full` node.\n\nPayload Timeliness Committee (PTC) counts are per committee position, including repeated validator\nindices, and are the same for all nodes of a block. They are zero for pre-Gloas blocks.\n',
      tags: ['Debug'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      justified_checkpoint: CheckpointSchema,
                      finalized_checkpoint: CheckpointSchema,
                      fork_choice_nodes: Schema.Array(NodeV2Schema).check(Schema.isMinLength(1)),
                      extra_data: ExtraDataSchema,
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/identity',
    describeRoute({
      operationId: 'getNetworkIdentity',
      tags: ['Node'],
      summary: 'Get node network identity',
      description: "Retrieves data about the node's network presence",
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: NetworkIdentitySchema })),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peers',
    describeRoute({
      operationId: 'getPeers',
      tags: ['Node'],
      summary: 'Get node network peers',
      description:
        "Retrieves data about the node's network peers. By default this returns all peers. Multiple query params are combined using AND conditions",
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(PeerSchema),
                    meta: Schema.Struct({
                      count: Schema.Number.annotate({
                        description: 'Total number of items',
                        jsonSchemaExamples: [1],
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PeerConnectionStateSchema).check(Schema.isUnique())),
            ),
          ),
          direction: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PeerConnectionDirectionSchema).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peers/:peer_id',
    describeRoute({
      operationId: 'getPeer',
      tags: ['Node'],
      summary: 'Get peer',
      description: 'Retrieves data about the given peer',
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ data: PeerSchema }))),
            },
          },
        },
        '400': {
          description: 'The peer ID supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid peer ID: localhost' },
            },
          },
        },
        '404': {
          description: 'Peer not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Peer not found' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ peer_id: PeerIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peer_count',
    describeRoute({
      operationId: 'getPeerCount',
      tags: ['Node'],
      summary: 'Get peer count',
      description: 'Retrieves number of known peers.',
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      disconnected: Uint64Schema.annotate({ jsonSchemaExamples: ['12'] }),
                      connecting: Uint64Schema.annotate({ jsonSchemaExamples: ['34'] }),
                      connected: Uint64Schema.annotate({ jsonSchemaExamples: ['56'] }),
                      disconnecting: Uint64Schema.annotate({ jsonSchemaExamples: ['5'] }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/version',
    describeRoute({
      operationId: 'getNodeVersion',
      tags: ['Node'],
      summary: 'Get version string of the running beacon node.',
      deprecated: true,
      description:
        'Requests that the beacon node identify information about its implementation in a format similar to a  [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3) field.',
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Struct({ version: VersionSchema }) }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/node/version',
    describeRoute({
      operationId: 'getNodeVersionV2',
      tags: ['Node'],
      summary: 'Get version information for the beacon node and execution client.',
      description:
        'Retrieves structured information about the version of the beacon node\nand its attached execution client in the same format as used on the\n[Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).\n\nVersion information about the execution client may not be available\nat all times and is therefore optional.\n\nIf the beacon node receives multiple values from `engine_getClientVersionV1`, the\nfirst value should be returned on this endpoint.\n',
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      beacon_node: ClientVersionV1Schema,
                      execution_client: Schema.optionalKey(ClientVersionV1Schema),
                    }),
                  }),
                ),
              ),
              examples: {
                'Full response': {
                  value: {
                    data: {
                      beacon_node: {
                        code: 'LH',
                        name: 'Lighthouse',
                        version: 'v8.0.1',
                        commit: '0xced49dd2',
                      },
                      execution_client: {
                        code: 'NM',
                        name: 'Nethermind',
                        version: 'v1.35.8',
                        commit: '0xc066aee2',
                      },
                    },
                  },
                },
                'Execution client unknown': {
                  value: {
                    data: {
                      beacon_node: {
                        code: 'LH',
                        name: 'Lighthouse',
                        version: 'v8.0.1',
                        commit: '0xced49dd2',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/syncing',
    describeRoute({
      operationId: 'getSyncingStatus',
      tags: ['Node', 'ValidatorRequiredApi'],
      summary: 'Get node syncing status',
      description:
        "Requests the beacon node to describe if it's currently syncing or not, and if it is, what block it is up to.",
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      head_slot: Uint64Schema.annotate({
                        description: 'Head slot node is trying to reach',
                      }),
                      sync_distance: Uint64Schema.annotate({
                        description:
                          'How many slots node needs to process to reach head. 0 if synced.',
                      }),
                      is_syncing: Schema.Boolean.annotate({
                        description:
                          'Set to true if the node is syncing, false if the node is synced.',
                      }),
                      is_optimistic: Schema.Boolean.annotate({
                        description: 'Set to true if the node is optimistically tracking head.',
                      }),
                      el_offline: Schema.Boolean.annotate({
                        description: 'Set to true if the execution client is offline.',
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/health',
    describeRoute({
      operationId: 'getHealth',
      tags: ['Node'],
      summary: 'Get health check',
      description: 'Returns node health status in http status codes. Useful for load balancers.',
      responses: {
        '200': { description: 'Node is ready' },
        '206': {
          description:
            'Either the beacon node is syncing, or its execution node is optimistic or offline, so data served may be incorrect',
        },
        '400': { description: 'Invalid syncing status code' },
        '503': { description: 'Node not initialized or having issues' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          syncing_status: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(100),
                Schema.isLessThanOrEqualTo(599),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/config/fork_schedule',
    describeRoute({
      operationId: 'getForkSchedule',
      summary: 'Get scheduled upcoming forks.',
      description: 'Retrieve all forks, past present and future, of which this node is aware.',
      tags: ['Config'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(ForkSchema) })),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/config/spec',
    describeRoute({
      operationId: 'getSpec',
      summary: 'Get spec params.',
      description:
        'Retrieve specification configuration used on this node.  The configuration should include:\n  - Constants for all hard forks known by the beacon node, for example the [phase 0](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#constants) and [altair](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#constants) values\n  - Presets for all hard forks supplied to the beacon node, for example the [phase 0](https://github.com/ethereum/consensus-specs/blob/v1.3.0/presets/mainnet/phase0.yaml) and [altair](https://github.com/ethereum/consensus-specs/blob/v1.3.0/presets/mainnet/altair.yaml) values\n  - Configuration for the beacon node, for example the [mainnet](https://github.com/ethereum/consensus-specs/blob/v1.3.0/configs/mainnet.yaml) values\n\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n  - array values are returned as a JSON array\n',
      tags: ['Config', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({}).annotate({
                      description:
                        'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
                      jsonSchemaExamples: [
                        {
                          DEPOSIT_CONTRACT_ADDRESS: '0x00000000219ab540356cBB839Cbe05303d7705Fa',
                          DEPOSIT_NETWORK_ID: '1',
                          DOMAIN_AGGREGATE_AND_PROOF: '0x06000000',
                          INACTIVITY_PENALTY_QUOTIENT: '67108864',
                          INACTIVITY_PENALTY_QUOTIENT_ALTAIR: '50331648',
                          BLOB_SCHEDULE: [
                            { EPOCH: '269568', MAX_BLOBS_PER_BLOCK: '6' },
                            { EPOCH: '364032', MAX_BLOBS_PER_BLOCK: '9' },
                          ],
                        },
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/config/deposit_contract',
    describeRoute({
      operationId: 'getDepositContract',
      summary: 'Get deposit contract address.',
      description: 'Retrieve Eth1 deposit contract address and chain ID.',
      tags: ['Config'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      chain_id: Uint64Schema.annotate({
                        description: 'Id of Eth1 chain on which contract is deployed.',
                        jsonSchemaExamples: ['1'],
                      }),
                      address: ExecutionAddressSchema.annotate({
                        description: 'Hex encoded deposit contract address with 0x prefix',
                        jsonSchemaExamples: ['0x00000000219ab540356cBB839Cbe05303d7705Fa'],
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/attester/:epoch',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get attester duties',
      operationId: 'getAttesterDuties',
      description:
        'Requests the beacon node to provide a set of attestation duties, which should be performed by validators, for a particular epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization (of > MIN_SEED_LOOKAHEAD epochs) could occur, resulting in a change of duties. For full safety, you should monitor head_v2 events and confirm the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dependent_root: DependentRootSchema,
                    execution_optimistic: ExecutionOptimisticSchema,
                    data: Schema.Array(AttesterDutySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid epoch or index',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid epoch: -2' },
            },
          },
        },
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/duties/proposer/:epoch',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get block proposers duties',
      deprecated: true,
      operationId: 'getProposerDuties',
      description:
        'Request beacon node to provide all validators that are scheduled to propose a block in the given epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization could occur that results in a change of duties. For full safety, you should monitor head events and confirm the dependent root in this response matches:\n- event.current_duty_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.block otherwise\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch) - 1)` or the genesis block root in the case of underflow.',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dependent_root: DependentRootSchema,
                    execution_optimistic: ExecutionOptimisticSchema,
                    data: Schema.Array(ProposerDutySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid epoch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid epoch: -2' },
            },
          },
        },
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/duties/proposer/:epoch',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get block proposers duties',
      operationId: 'getProposerDutiesV2',
      description:
        'Request beacon node to provide all validators that are scheduled to propose a block in the given epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization could occur that results in a change of duties. For full safety, you should monitor head_v2 events and confirm the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dependent_root: DependentRootSchema,
                    execution_optimistic: ExecutionOptimisticSchema,
                    data: Schema.Array(ProposerDutySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid epoch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid epoch: -2' },
            },
          },
        },
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/sync/:epoch',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get sync committee duties',
      operationId: 'getSyncCommitteeDuties',
      description:
        'Requests the beacon node to provide a set of sync committee duties for a particular epoch.',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_optimistic: ExecutionOptimisticSchema,
                    data: Schema.Array(AltairSyncDutySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid epoch or index',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid epoch: -2' },
            },
          },
        },
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/ptc/:epoch',
    describeRoute({
      tags: ['Validator', 'ValidatorRequiredApi'],
      summary: 'Get PTC duties',
      operationId: 'getPtcDuties',
      description:
        'Requests the beacon node to provide a set of Payload Timeliness Committee (PTC) duties, which should be performed by validators, for a particular epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization (of > MIN_SEED_LOOKAHEAD epochs) could occur, resulting in a change of duties. For full safety, you should monitor head_v2 events and confirm that, for `epoch > GLOAS_FORK_EPOCH`, the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nFor `epoch > GLOAS_FORK_EPOCH`, the dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.\n\nThe PTC of `GLOAS_FORK_EPOCH` is computed at the fork from effective balances that are updated at the end of the previous epoch, so its duties can change until the last slot before the fork. For `epoch == GLOAS_FORK_EPOCH`, the dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch) - 1)` or the genesis block root in the case of underflow, and matches event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`. Duties for this epoch are not available before the fork.',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dependent_root: DependentRootSchema,
                    execution_optimistic: ExecutionOptimisticSchema,
                    data: Schema.Array(PtcDutySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid epoch or index',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid epoch: -2' },
            },
          },
        },
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Uint64Schema).check(Schema.isMinLength(1), Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v3/validator/blocks/:slot',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      operationId: 'produceBlockV3',
      summary: 'Produce a new block, without signature.',
      deprecated: true,
      description:
        'Requests a beacon node to produce a valid block, which can then be signed by a validator. The\nreturned block may be blinded or unblinded, depending on the current state of the network as\ndecided by the execution and beacon nodes.\n\nThe beacon node must return an unblinded block if it obtains the execution payload from its\npaired execution node. It must only return a blinded block if it obtains the execution payload\nheader from an MEV relay.\n\nMetadata in the response indicates the type of block produced.\n\nThis endpoint only supports forks through Fulu. Use `POST /eth/v4/validator/blocks/{slot}`\nfor Gloas and later forks.\n',
      responses: {
        '200': {
          description: 'Success response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
            'Eth-Execution-Payload-Blinded': {
              $ref: '#/components/headers/Eth-Execution-Payload-Blinded',
            },
            'Eth-Execution-Payload-Value': {
              $ref: '#/components/headers/Eth-Execution-Payload-Value',
            },
            'Eth-Consensus-Block-Value': { $ref: '#/components/headers/Eth-Consensus-Block-Value' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                    ]).annotate({ jsonSchemaExamples: ['fulu'] }),
                    execution_payload_blinded: Schema.Boolean.annotate({
                      jsonSchemaExamples: [false],
                    }),
                    execution_payload_value: Schema.String.annotate({
                      jsonSchemaExamples: ['12345'],
                    }),
                    consensus_block_value: Schema.String.annotate({
                      jsonSchemaExamples: ['12345'],
                    }),
                    data: Schema.Union([
                      FuluBlockContentsSchema,
                      ElectraBlockContentsSchema,
                      ElectraBlindedBeaconBlockSchema,
                      DenebBlockContentsSchema,
                      DenebBlindedBeaconBlockSchema,
                      CapellaBeaconBlockSchema,
                      CapellaBlindedBeaconBlockSchema,
                      BellatrixBeaconBlockSchema,
                      BellatrixBlindedBeaconBlockSchema,
                      AltairBeaconBlockSchema,
                      Phase0BeaconBlockSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized block or blinded block bytes. Use Accept header to choose this response type, version string is sent in header `Eth-Consensus-Version` and block type in `Eth-Execution-Payload-Blinded`.',
              },
            },
          },
        },
        '400': {
          description: 'Invalid block production request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidRequest: {
                  value: { code: 400, message: 'Invalid request to produce a block' },
                },
              },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          randao_reveal: SignatureSchema,
          graffiti: Schema.optionalKey(GraffitiSchema),
          skip_randao_verification: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 0, {
                expected: 'a string of 0 characters',
              }),
            ),
          ),
          builder_boost_factor: Schema.optionalKey(Uint64Schema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v4/validator/blocks/:slot',
    describeRoute({
      tags: ['Validator', 'ValidatorRequiredApi'],
      operationId: 'produceBlockV4',
      summary: 'Produce a new block, without signature.',
      description:
        "Requests a beacon node to produce a valid block, which the validator then signs.\n\nThe beacon node always builds a local payload and MAY consider a p2p bid, so a block is returned\neven when no builder bid is available. The validator client supplies a `BuilderConfig` in the\nrequest body: a list of `BuilderEntry` objects in its `builders` field, one per bid request,\nplus a top-level `min_bid` and `builder_boost_factor` that apply to p2p bids. Each entry\nrequests a bid from its `url`, and the entry applies to the bid that request returns; an empty\n`builder_pubkeys` list accepts any builder, and a bid MUST NOT be accepted unless signed by\none of a non-empty list.\n\nA bid's total payment counts its `execution_payment` at most at the `max_execution_payment`\nthat applies to it; payment above that cap adds nothing to the bid's chances, though the\nproposer still receives it if the builder honors the bid. A builder bid, over the builder API\nor p2p, is rejected if its total payment falls below the `min_bid` that applies to it. Every\nsurviving bid is then weighted by the `builder_boost_factor` that applies to it, and the\nhighest weighted value competes with the local build's value weighted by `100`. The local\nbuild wins a tie.\n\nThe response carries the full block contents only when the beacon node self-built the block and\n`include_payload` is `true`; in every other case, including any builder bid win, it carries\nonly the `BeaconBlock`.\n\nEvery block is published via `POST /eth/v2/beacon/blocks`. A self-built block carries\n`BUILDER_INDEX_SELF_BUILD` as its `builder_index`, and the validator client publishes its\nexecution payload envelope via `POST /eth/v1/beacon/execution_payload_envelopes`. When a\nbuilder bid won, the winning builder releases the envelope instead, and the validator client\nechoes `Eth-Builder-Url` if one was returned.\n\nThis endpoint is specific to the post-Gloas forks and is not backwards compatible with previous\nforks.\n",
      responses: {
        '200': {
          description: 'Success response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
            'Eth-Consensus-Block-Value': { $ref: '#/components/headers/Eth-Consensus-Block-Value' },
            'Eth-Execution-Payload-Value': {
              $ref: '#/components/headers/Eth-Execution-Payload-Value',
            },
            'Eth-Execution-Payload-Included': {
              $ref: '#/components/headers/Eth-Execution-Payload-Included',
            },
            'Eth-Builder-Url': {
              description:
                'The `url` of a winning builder when the bid was retrieved via the builder-API.\nThe validator client MUST echo this value in the `Eth-Builder-Url` request header when\npublishing the signed block, so the beacon node can forward the block to the same builder\nvia `submitSignedBeaconBlock`. Absent for a self-built block or a bid won over p2p.\n',
              required: false,
              schema: { type: 'string', format: 'uri', example: 'https://builder.example.com' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
                    consensus_block_value: Schema.String.annotate({
                      description: 'Consensus rewards for this block in Wei',
                      jsonSchemaExamples: ['12345'],
                    }),
                    execution_payload_value: Schema.String.annotate({
                      description:
                        'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
                      jsonSchemaExamples: ['12345'],
                    }),
                    execution_payload_included: Schema.Boolean.annotate({
                      description:
                        'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
                      jsonSchemaExamples: [false],
                    }),
                    data: Schema.Union([GloasBeaconBlockSchema, GloasBlockContentsSchema]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `BeaconBlock` or `BlockContents` bytes. Use Accept header to choose this response type, version string is sent in header `Eth-Consensus-Version` and payload inclusion indicated by `Eth-Execution-Payload-Included` header.',
              },
            },
          },
        },
        '400': {
          description: 'Invalid block production request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              examples: {
                InvalidRequest: {
                  value: { code: 400, message: 'Invalid request to produce a block' },
                },
              },
            },
          },
        },
        '406': NotAcceptableResponse,
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          randao_reveal: SignatureSchema,
          graffiti: Schema.optionalKey(GraffitiSchema),
          skip_randao_verification: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 0, {
                expected: 'a string of 0 characters',
              }),
            ),
          ),
          include_payload: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator('json', Schema.toStandardSchemaV1(GloasBuilderConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/attestation_data',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      operationId: 'produceAttestationData',
      summary: 'Produce an attestation data',
      description:
        'Requests that the beacon node produce an `AttestationData`.\n\nFor `slot`s in Electra and Fulu, this `AttestationData` must have an `index` of `0`.\n\nFor `slot`s in Gloas and later, the `index` in `AttestationData` is used to signal\npayload availability which is determined and set by the beacon node.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the attestation attests to a block\nthat has not been fully verified by an execution engine).\n',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Phase0AttestationDataSchema })),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `AttestationData` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slot: Uint64Schema, committee_index: Schema.optionalKey(Uint64Schema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/payload_attestation_data',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      operationId: 'producePayloadAttestationData',
      summary: 'Produce payload attestation data',
      description:
        'Requests that the beacon node produce a `PayloadAttestationData`.\n\nThis endpoint is used by PTC validators to obtain the data structure they need to attest to\nregarding payload presence and blob data availability for a specific slot.\n\nA 503 error must be returned if the beacon node is currently syncing.\n',
      responses: {
        '200': {
          description: 'Success response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
                    data: GloasPayloadAttestationDataSchema,
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `PayloadAttestationData` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '204': {
          description:
            'No block has been seen for the requested slot. Used to signal validator to not cast any payload attestation.',
        },
        '400': InvalidRequestResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/aggregate_attestation',
    describeRoute({
      operationId: 'getAggregatedAttestationV2',
      summary: 'Get aggregated attestation',
      description:
        'Aggregates all attestations matching given attestation data root, slot and committee index.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the aggregated attestation attests\nto a block that has not been fully verified by an execution engine).\n\nA 404 error must be returned if no attestation is available for the requested\n`attestation_data_root`.\n',
      tags: ['ValidatorRequiredApi', 'Validator'],
      responses: {
        '200': {
          description:
            'Returns aggregated `Attestation` object with same `AttestationData` root, slot and committee index.',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literals([
                      'phase0',
                      'altair',
                      'bellatrix',
                      'capella',
                      'deneb',
                      'electra',
                      'fulu',
                      'gloas',
                    ]).annotate({ jsonSchemaExamples: ['gloas'] }),
                    data: Schema.Union([
                      GloasAttestationSchema,
                      ElectraAttestationSchema,
                      Phase0AttestationSchema,
                    ]),
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `Attestation` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attestation_data_root: RootSchema,
          slot: Uint64Schema,
          committee_index: Uint64Schema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/validator/aggregate_and_proofs',
    describeRoute({
      operationId: 'publishAggregateAndProofsV2',
      summary: 'Publish multiple aggregate and proofs',
      description:
        'Verifies given aggregate and proofs and publishes them on appropriate gossipsub topic.',
      tags: ['ValidatorRequiredApi', 'Validator'],
      responses: {
        '200': { description: 'Successful response' },
        '400': {
          description: 'Errors with one or more aggregate and proofs',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(GloasSignedAggregateAndProofSchema),
          Schema.Array(ElectraSignedAggregateAndProofSchema),
          Schema.Array(Phase0SignedAggregateAndProofSchema),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_subscriptions',
    describeRoute({
      operationId: 'prepareBeaconCommitteeSubnet',
      summary: 'Signal beacon node to prepare for a committee subnet',
      description:
        "After beacon node receives this request,\nsearch using discv5 for peers related to this subnet\nand replace current peers with those ones if necessary\nIf validator `is_aggregator`, beacon node must:\n- announce subnet topic subscription on gossipsub\n- aggregate attestations received on that subnet\n\nBeacon nodes SHOULD use the set of validators that have submitted subscriptions via this\nendpoint to determine which validators are using the node for duties and to calculate the\nnode's required custody group count (CGC). Validator clients SHOULD submit one entry per\nattached active validator per attestation duty, including when multiple validators share\nthe same `(slot, committee_index)`, so the beacon node tracks every attached validator\nrather than only one per subnet.\n",
      tags: ['ValidatorRequiredApi', 'Validator'],
      responses: {
        '200': {
          description:
            'Slot signature is valid and beacon node has prepared the attestation subnet.\n\nNote that we cannot be certain the Beacon node will find peers for that subnet for various reasons.\n',
        },
        '400': InvalidRequestResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            validator_index: Uint64Schema,
            committee_index: Uint64Schema,
            committees_at_slot: Uint64Schema.annotate({
              description: 'Number of committees at the returned slot',
            }),
            slot: Uint64Schema.annotate({
              description: 'Should be slot at which validator is assigned to attest',
            }),
            is_aggregator: Schema.Boolean.annotate({
              description:
                'Signals to BN that a validator on the VC has been chosen for aggregator role.',
            }),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_subscriptions',
    describeRoute({
      operationId: 'prepareSyncCommitteeSubnets',
      summary: 'Subscribe to sync committee subnets',
      description:
        'Subscribe to a number of sync committee subnets\n\nSync committees are not present in phase0, but are required for Altair networks.\n\nSubscribing to sync committee subnets is an action performed by VC to enable network participation in Altair networks, and only required if the VC has an active validator in an active sync committee.\n',
      tags: ['ValidatorRequiredApi', 'Validator'],
      responses: {
        '200': { description: 'Successful response' },
        '400': InvalidRequestResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSubscriptionSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_selections',
    describeRoute({
      operationId: 'submitBeaconCommitteeSelections',
      summary: 'Determine if a distributed validator has been selected to aggregate attestations',
      description:
        'This endpoint should be used by a validator client running as part of a distributed validator cluster, and is \nimplemented by a distributed validator middleware client. This endpoint is used to exchange partial \nselection proofs for combined/aggregated selection proofs to allow a validator client \nto correctly determine if any of its validators has been selected to perform an attestation aggregation duty in a slot. \nValidator clients running in a distributed validator cluster must query this endpoint at the start of an epoch either for all slots of \nthe current epoch or for all slots of the current and all slots of the next epoch in two separate requests. In both cases it should be for \nall validators that have attester duties in the respective epoch. Consensus clients need not support this endpoint and may return a 501.\n',
      tags: ['Validator'],
      responses: {
        '200': {
          description: 'Returns the threshold aggregated beacon committee selection proofs.\n',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(BeaconCommitteeSelectionSchema) }),
                ),
              ),
            },
          },
        },
        '400': InvalidRequestResponse,
        '500': InternalErrorResponse,
        '501': NotImplementedErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(BeaconCommitteeSelectionSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/sync_committee_contribution',
    describeRoute({
      tags: ['ValidatorRequiredApi', 'Validator'],
      operationId: 'produceSyncCommitteeContribution',
      summary: 'Produce a sync committee contribution',
      description:
        'Requests that the beacon node produce a sync committee contribution.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the sync committee contribution\nrefers to a block that has not been fully verified by an execution engine).\n\nA 404 error must be returned if no sync committee contribution is available\nfor the requested `beacon_block_root`.\n',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: AltairSyncCommitteeContributionSchema }),
                ),
              ),
            },
          },
        },
        '400': InvalidRequestResponse,
        '404': NotFoundResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Uint64Schema,
          subcommittee_index: Uint64Schema,
          beacon_block_root: RootSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_selections',
    describeRoute({
      operationId: 'submitSyncCommitteeSelections',
      summary:
        'Determine if a distributed validator has been selected to make a sync committee contribution',
      description:
        'Submit sync committee selections to a DVT middleware client. It returns the threshold aggregated sync \ncommittee selection. This endpoint should be used by a validator client running as part of a distributed \nvalidator cluster, and is implemented by a distributed validator middleware client. This endpoint is \nused to exchange partial selection proofs (slot signatures) for combined/aggregated selection proofs to \nallow a validator client to correctly determine if any of its validators has been selected to perform a \nsync committee contribution (sync aggregation) duty in a slot. Validator clients running in a distributed validator cluster must query this endpoint\nat the start of each slot for all validators that are included in the current sync committee. The request\nmust only contain selections for the current slot. Consensus clients need not support this endpoint and\nmay return a 501.\n',
      tags: ['Validator'],
      responses: {
        '200': {
          description:
            'Returns the threshold aggregated sync committee selection proofs. The response contains one aggregated\nselection for each selection in the request, in the same order.\n',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.Array(SyncCommitteeSelectionSchema) }),
                ),
              ),
            },
          },
        },
        '400': InvalidRequestResponse,
        '500': InternalErrorResponse,
        '501': NotImplementedErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(SyncCommitteeSelectionSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/contribution_and_proofs',
    describeRoute({
      operationId: 'publishContributionAndProofs',
      summary: 'Publish multiple contribution and proofs',
      description: 'Publish multiple signed sync committee contribution and proofs',
      tags: ['ValidatorRequiredApi', 'Validator'],
      responses: {
        '200': { description: 'Successful response' },
        '400': {
          description: 'Errors with one or more contribution and proofs',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(AltairSignedContributionAndProofSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/prepare_beacon_proposer',
    describeRoute({
      operationId: 'prepareBeaconProposer',
      summary: 'Provide beacon node with proposals for the given validators.',
      deprecated: true,
      description:
        'Deprecated from Gloas onwards in favor of\n`POST /eth/v1/validator/proposer_preferences`, which supersedes both fee recipient and\ngas limit preferences. Beacon node support for this endpoint pre-Gloas is REQUIRED;\npost-Gloas support is OPTIONAL and the endpoint MAY be removed.\n\nPrepares the beacon node for potential proposers by supplying information\nrequired when proposing blocks for the given validators.  The information\nsupplied for each validator index will persist through the epoch in which\nthe call is submitted and for a further two epochs after that, or until the\nbeacon node restarts.  It is expected that validator clients will send this\ninformation periodically, for example each epoch, to ensure beacon nodes have\ncorrect and timely fee recipient information.\n\nNote that there is no guarantee that the beacon node will use the supplied fee\nrecipient when creating a block proposal, so on receipt of a proposed block the\nvalidator should confirm that it finds the fee recipient within the block\nacceptable before signing it.\n\nAlso note that requests containing currently inactive or unknown validator\nindices will be accepted, as they may become active at a later epoch.\n',
      tags: ['ValidatorRequiredApi', 'Validator'],
      responses: {
        '200': { description: 'Preparation information has been received.\n' },
        '400': InvalidRequestResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/register_validator',
    describeRoute({
      operationId: 'registerValidator',
      summary:
        'Provide beacon node with registrations for the given validators to the external builder network.',
      deprecated: true,
      description:
        'Deprecated from Gloas onwards. Under Gloas, proposer fee recipient and gas limit preferences\nare expressed via `POST /eth/v1/validator/proposer_preferences` instead. Beacon node support\nfor this endpoint pre-Gloas is REQUIRED; post-Gloas support is OPTIONAL and the endpoint\nMAY be removed.\n\nPrepares the beacon node for engaging with external builders. The\ninformation must be sent by the beacon node to the builder network. It is\nexpected that the validator client will send this information periodically\nto ensure the beacon node has correct and timely registration information\nto provide to builders.\n\nNote that only registrations for active or pending validators must be sent to the builder network.\nRegistrations for unknown or exited validators must be filtered out and not sent to the builder network.\n',
      tags: ['Validator'],
      responses: {
        '200': { description: 'Registration information has been received.' },
        '400': InvalidRequestResponse,
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(SignedValidatorRegistrationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/proposer_preferences',
    describeRoute({
      operationId: 'submitProposerPreferences',
      summary: 'Submit signed proposer preferences',
      description:
        "Verifies given signed proposer preferences and publishes them on the `proposer_preferences`\ngossipsub topic.\n\nNotes:\n- Validator clients SHOULD begin submitting signed proposer preferences one epoch before the\n  Gloas fork activates, so the proposer preference caches kept by both beacon nodes and\n  builders are warm at the fork boundary, letting builders prepare valid bids for the first\n  Gloas slots.\n- Until the Gloas fork activates, beacon nodes MUST continue to honor fee recipient and gas\n  limit information supplied via `POST /eth/v1/validator/prepare_beacon_proposer` and\n  `POST /eth/v1/validator/register_validator`. From the Gloas fork onwards, signed proposer\n  preferences supersede both endpoints as the source of proposer fee recipient and gas\n  limit preferences.\n- For validators served by the beacon node, if no signed proposer preferences are available\n  for a given proposal slot, the beacon node SHOULD fall back to the parent block's gas limit\n  when preparing the local payload or accepting bids for that validator. On the p2p network,\n  bids whose fee recipient or gas limit do not match a validator's preferences are rejected at\n  gossip validation, while bids for a slot with no available preferences are ignored; applying\n  sensible defaults reduces missed proposals during the transition.\n",
      tags: ['Validator', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description:
            'Signed proposer preferences are stored in pool and broadcasted to the network',
        },
        '400': {
          description: 'Errors with one or more signed proposer preferences',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(GloasSignedProposerPreferencesSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/builder_preferences',
    describeRoute({
      operationId: 'submitBuilderPreferences',
      summary: 'Submit builder preferences',
      description:
        "Submits per-builder preferences for one or more proposers. The request body is a flat list of\n`BuilderPreferencesEntry` objects, each naming the proposer in `proposer_pubkey`; the beacon\nnode submits each to the builder-API `submitBuilderPreferences` endpoint at the entry's `url`.\nApplicable from the Gloas fork onwards.\n\nNotes:\n- Each entry targets one builder `url`, to which the beacon node makes one submission.\n- Entries are identified by `proposer_pubkey`, so several proposers MAY submit to the same `url`.\n- The beacon node routes each entry by its `url` and submits to that builder's\n  `submitBuilderPreferences` for the entry's `proposer_pubkey`, forwarding the `auth` and\n  `max_execution_payment`.\n- Validators MAY submit in the epoch prior to proposing (from `state.proposer_lookahead`), so\n  builders hold the preferences before the bid request arrives.\n",
      tags: ['Validator'],
      responses: {
        '200': { description: 'Every entry was submitted and its builder accepted it' },
        '400': {
          description:
            "One or more entries failed; the others were still submitted. Each failure is reported by the\nentry's index via `IndexedErrorMessage`, proxying the builder's error for that entry.\n",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndexedErrorMessageSchema)),
            },
          },
        },
        '415': UnsupportedMediaTypeResponse,
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(GloasBuilderPreferencesEntrySchema).check(Schema.isMaxLength(4096)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/liveness/:epoch',
    describeRoute({
      tags: ['Validator'],
      summary: 'Indicates if a validator has been observed on the network',
      operationId: 'getLiveness',
      description:
        'Requests the beacon node to indicate if a validator has been observed to be live in a given epoch. The beacon node might detect liveness by observing messages from the validator on the network, in the beacon chain, from its API or from any other source. A beacon node SHOULD support the current and previous epoch, however it MAY support earlier epoch. It is important to note that the values returned by the beacon node are not canonical; they are best-effort and based upon a subjective view of the network. A beacon node that was recently started or suffered a network partition may indicate that a validator is not live when it actually is.',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.Struct({ index: Uint64Schema, is_live: Schema.Boolean }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid epoch or index',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid epoch: -2' },
            },
          },
        },
        '500': InternalErrorResponse,
        '503': CurrentlySyncingResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    describeRoute({
      operationId: 'getExecutionPayloadEnvelope',
      summary: 'Get execution payload envelope',
      description:
        "Retrieves the cached execution payload envelope for the current proposer's slot, to be\nsigned and published via `publishExecutionPayloadEnvelope`.\n\nThe beacon node only caches the envelope for the current slot's locally built payload.\nRequests for older slots or slots where no envelope has been cached will return a 404\nerror. This endpoint does not fetch payloads from the execution layer.\n\nDepending on `Accept` header, the response can be returned either as JSON or as bytes serialized by SSZ.\n",
      tags: ['Validator', 'ValidatorRequiredApi'],
      responses: {
        '200': {
          description: 'Successful response',
          headers: {
            'Eth-Consensus-Version': { $ref: '#/components/headers/Eth-Consensus-Version' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
                    data: GloasExecutionPayloadEnvelopeSchema,
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: {
                description:
                  'SSZ serialized `ExecutionPayloadEnvelope` bytes. Use Accept header to choose this response type',
              },
            },
          },
        },
        '400': {
          description: 'Invalid execution payload envelope request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid slot parameter' },
            },
          },
        },
        '404': {
          description:
            "No cached execution payload envelope available for the requested slot. The beacon node only caches the envelope for the current slot's locally built payload.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 404, message: 'Execution payload envelope not available for slot' },
            },
          },
        },
        '406': NotAcceptableResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slot: Uint64Schema, beacon_block_root: RootSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/events',
    describeRoute({
      operationId: 'eventstream',
      summary: 'Subscribe to beacon node events',
      tags: ['Events', 'ValidatorRequiredApi'],
      description:
        'Provides endpoint to subscribe to beacon node Server-Sent-Events stream.\nConsumers should use [eventsource](https://html.spec.whatwg.org/multipage/server-sent-events.html#the-eventsource-interface)\nimplementation to listen on those events.\n\nServers _may_ send SSE comments beginning with `:` for any purpose, including to keep the\nevent stream connection alive in the presence of proxy servers.\n',
      responses: {
        '200': {
          description: 'Opened SSE stream.',
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description:
                      'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events#Event_stream_format',
                  }),
                ),
              ),
              examples: {
                head: {
                  description: 'Deprecated, use `head_v2` instead.',
                  value:
                    'event: head\ndata: {"slot":"10", "block":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "state":"0x600e852a08c1200654ddf11025f1ceacb3c2e74bdd5c630cde0838b2591b69f9", "epoch_transition":false, "previous_duty_dependent_root":"0x5e0043f107cb57913498fbf2f99ff55e730bf1e151f02f221e977c91a90a0e91", "current_duty_dependent_root":"0x5e0043f107cb57913498fbf2f99ff55e730bf1e151f02f221e977c91a90a0e91", "execution_optimistic": false}\n',
                },
                head_v2: {
                  description:
                    "The node's fork choice has selected a new head consisting of a beacon block and its `payload_status`.\nThis event must be emitted both before and after Gloas. For pre-Gloas head blocks, `payload_status` must be `full`.\n\nThe node should emit a second head event for the same beacon block and slot when there is an update in the `payload_status` from empty to full.\nEmission on other payload_status transitions (e.g. full to empty) is optional and implementation-defined.\n\n`slot` is the slot of the head block. `current_epoch_dependent_root` is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` and `next_epoch_dependent_root` is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch) - 1)`, where `epoch` is obtained by `compute_epoch_at_slot(slot)`.\nAll dependent roots use the genesis block root in the case of underflow.\n",
                  value:
                    'event: head_v2\ndata: {"version": "gloas", "data":{"slot":"10", "block":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "state":"0x600e852a08c1200654ddf11025f1ceacb3c2e74bdd5c630cde0838b2591b69f9", "payload_status": "empty", "epoch_transition":false, "current_epoch_dependent_root":"0x5e0043f107cb57913498fbf2f99ff55e730bf1e151f02f221e977c91a90a0e91", "next_epoch_dependent_root":"0x5e0043f107cb57913498fbf2f99ff55e730bf1e151f02f221e977c91a90a0e91", "execution_optimistic": false}}\n',
                },
                block: {
                  description:
                    "The node has received a block (from P2P or API) that is successfully imported on the fork-choice `on_block` handler.\nFrom Gloas onwards, the event includes `builder_index` and `block_hash` from the block's `signed_execution_payload_bid.message`.\n",
                  value:
                    'event: block\ndata: {"slot":"10", "block":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "execution_optimistic": false, "builder_index":"42", "block_hash":"0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef"}\n',
                },
                block_gossip: {
                  description:
                    'The node has received a block (from P2P or API) that passes validation rules of the `beacon_block` topic',
                  value:
                    'event: block_gossip\ndata: {"slot":"10", "block":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf"}\n',
                },
                attestation: {
                  description:
                    'The node has received an Attestation (from P2P or API) that passes validation rules of the `beacon_attestation_{subnet_id}` topic',
                  value:
                    'event: attestation\ndata: {"aggregation_bits":"0x01", "data":{"slot":"1", "index":"1", "beacon_block_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "source":{"epoch":"1", "root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}, "target":{"epoch":"1", "root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}}, "signature":"0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505", "committee_bits":"0x0000000000000001"}\n',
                },
                single_attestation: {
                  description:
                    'The node has received a SingleAttestation (from P2P or API) that passes validation rules of the `beacon_attestation_{subnet_id}` topic',
                  value:
                    'event: single_attestation\ndata: {"committee_index":"1", "attester_index": "1", "data":{"slot":"1", "index":"1", "beacon_block_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "source":{"epoch":"1", "root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}, "target":{"epoch":"1", "root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}}, "signature":"0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}\n',
                },
                voluntary_exit: {
                  description:
                    'The node has received a SignedVoluntaryExit (from P2P or API) that passes validation rules of `voluntary_exit` topic',
                  value:
                    'event: voluntary_exit\ndata: {"message":{"epoch":"1", "validator_index":"1"}, "signature":"0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}\n',
                },
                proposer_slashing: {
                  description:
                    'The node has received a ProposerSlashing (from P2P or API) that passes validation rules of the `proposer_slashing` topic',
                  value:
                    'event: proposer_slashing\ndata: {"signed_header_1":{"message":{"slot":"0","proposer_index":"0","parent_root":"0x0000000000000000000000000000000000000000000000000000000000000000","state_root":"0x0000000000000000000000000000000000000000000000000000000000000000","body_root":"0x0000000000000000000000000000000000000000000000000000000000000000"},"signature":"0x000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"signed_header_2":{"message":{"slot":"0","proposer_index":"0","parent_root":"0x0000000000000000000000000000000000000000000000000000000000000000","state_root":"0x0000000000000000000000000000000000000000000000000000000000000000","body_root":"0x0000000000000000000000000000000000000000000000000000000000000000"},"signature":"0x000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"}}\n',
                },
                attester_slashing: {
                  description:
                    'The node has received an AttesterSlashing (from P2P or API) that passes validation rules of the `attester_slashing` topic',
                  value:
                    'event: attester_slashing\ndata: {"attestation_1":{"attesting_indices":["0", "1"],"data":{"slot":"0","index":"0","beacon_block_root":"0x0000000000000000000000000000000000000000000000000000000000000000","source":{"epoch":"0","root":"0x0000000000000000000000000000000000000000000000000000000000000000"},"target":{"epoch":"0","root":"0x0000000000000000000000000000000000000000000000000000000000000000"}},"signature":"0x000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"attestation_2":{"attesting_indices":["0", "1"],"data":{"slot":"0","index":"0","beacon_block_root":"0x0000000000000000000000000000000000000000000000000000000000000000","source":{"epoch":"0","root":"0x0000000000000000000000000000000000000000000000000000000000000000"},"target":{"epoch":"0","root":"0x0000000000000000000000000000000000000000000000000000000000000000"}},"signature":"0x000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"}}\n',
                },
                bls_to_execution_change: {
                  description:
                    'The node has received a SignedBLSToExecutionChange (from P2P or API) that passes validation rules of the `bls_to_execution_change` topic',
                  value:
                    'event: bls_to_execution_change\ndata: {"message":{"validator_index":"1", "from_bls_pubkey":"0x933ad9491b62059dd065b560d256d8957a8c402cc6e8d8ee7290ae11e8f7329267a8811c397529dac52ae1342ba58c95", "to_execution_address":"0x9Be8d619c56699667c1feDCD15f6b14D8B067F72"}, "signature":"0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}\n',
                },
                finalized_checkpoint: {
                  description: 'Finalized checkpoint has been updated',
                  value:
                    'event: finalized_checkpoint\ndata: {"block":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "state":"0x600e852a08c1200654ddf11025f1ceacb3c2e74bdd5c630cde0838b2591b69f9", "epoch":"2", "execution_optimistic": false }\n',
                },
                chain_reorg: {
                  description: 'The node has reorganized its chain',
                  value:
                    'event: chain_reorg\ndata: {"slot":"200", "depth":"50", "old_head_block":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "new_head_block":"0x76262e91970d375a19bfe8a867288d7b9cde43c8635f598d93d39d041706fc76", "old_head_state":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "new_head_state":"0x600e852a08c1200654ddf11025f1ceacb3c2e74bdd5c630cde0838b2591b69f9", "epoch":"2", "execution_optimistic": false}\n',
                },
                contribution_and_proof: {
                  description:
                    'The node has received a SignedContributionAndProof (from P2P or API) that passes validation rules of the `sync_committee_contribution_and_proof` topic',
                  value:
                    'event: contribution_and_proof\ndata: {"message": {"aggregator_index": "997", "contribution": {"slot": "168097", "beacon_block_root": "0x56f1fd4262c08fa81e27621c370e187e621a67fc80fe42340b07519f84b42ea1", "subcommittee_index": "0", "aggregation_bits": "0xffffffffffffffffffffffffffffffff", "signature": "0x85ab9018e14963026476fdf784cc674da144b3dbdb47516185438768774f077d882087b90ad642469902e782a8b43eed0cfc1b862aa9a473b54c98d860424a702297b4b648f3f30bdaae8a8b7627d10d04cb96a2cc8376af3e54a9aa0c8145e3"}, "selection_proof": "0x87c305f04bfe5db27c2b19fc23e00d7ac496ec7d3e759cbfdd1035cb8cf6caaa17a36a95a08ba78c282725e7b66a76820ca4eb333822bd399ceeb9807a0f2926c67ce67cfe06a0b0006838203b493505a8457eb79913ce1a3bcd1cc8e4ef30ed"}, "signature": "0xac118511474a94f857300b315c50585c32a713e4452e26a6bb98cdb619936370f126ed3b6bb64469259ee92e69791d9e12d324ce6fd90081680ce72f39d85d50b0ff977260a8667465e613362c6d6e6e745e1f9323ec1d6f16041c4e358839ac"}\n',
                },
                light_client_finality_update: {
                  description:
                    "The node's latest known `LightClientFinalityUpdate` has been updated",
                  value:
                    'event: light_client_finality_update\ndata: {"version":"gloas", "data":{"attested_header":{"beacon":{"slot":"1", "proposer_index":"1", "parent_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "state_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "body_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}, "execution_block_hash":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "execution_branch":["0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"]}, "finalized_header":{"beacon":{"slot":"1", "proposer_index":"1", "parent_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "state_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "body_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}, "execution_block_hash":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "execution_branch":["0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"]}, "finality_branch":["0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"], "sync_aggregate":{"sync_committee_bits":"0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffbfffffffffffffffffffffffbffffffffffffffffffffbffffffffffffff", "sync_committee_signature":"0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}, "signature_slot":"1"}}\n',
                },
                light_client_optimistic_update: {
                  description:
                    "The node's latest known `LightClientOptimisticUpdate` has been updated",
                  value:
                    'event: light_client_optimistic_update\ndata: {"version":"gloas", "data":{"attested_header":{"beacon":{"slot":"1", "proposer_index":"1", "parent_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "state_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "body_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}, "execution_block_hash":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "execution_branch":["0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"]}, "sync_aggregate":{"sync_committee_bits":"0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffbfffffffffffffffffffffffbffffffffffffffffffffbffffffffffffff", "sync_committee_signature":"0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}, "signature_slot":"1"}}\n',
                },
                payload_attributes: {
                  description:
                    'The node has computed new payload attributes for execution payload building.\n\nThis event gives block builders and relays sufficient information to construct or\nverify a block at `proposal_slot`. The meanings of the fields are:\n\n- `version`: the identifier of the beacon hard fork at `proposal_slot`, e.g.\n  `"bellatrix"`, `"capella"`.\n- `proposal_slot`: the slot at which a block using these payload attributes may be\n   built.\n- `parent_block_root`: the beacon block root of the parent block to be built upon.\n- `parent_block_number`: the execution block number of the parent block. Removed from `gloas` onwards.\n- `parent_block_hash`: the execution block hash of the parent block.\n- `safe_block_hash`, `finalized_block_hash`: the execution block hashes the node would pass\n   as `safeBlockHash` and `finalizedBlockHash` in `engine_forkchoiceUpdated` when building\n   on `parent_block_hash`. Added from `gloas` onwards.\n- `proposer_index`: the validator index of the proposer at `proposal_slot` on\n   the chain identified by `parent_block_root`.\n- `payload_attributes`: beacon API encoding of `PayloadAttributesV<N>` as\n   defined by the `execution-apis` specification. The version `N` must match the\n   payload attributes for the hard fork matching `version`.\n   The beacon API encoded object must have equivalent fields to its counterpart in\n   `execution-apis` with two differences: 1) `snake_case` identifiers must be used\n   rather than `camelCase`; 2) integers must be encoded as quoted decimals rather\n   than big-endian hex.\n\nThe frequency at which this event is sent may depend on beacon node configuration.\nThe fee recipient may also be set via beacon node config, but should likely be\nignored by block builders and most other API consumers.\n',
                  value:
                    'event: payload_attributes\ndata: {"version": "gloas", "data": {"proposer_index": "123", "proposal_slot": "10", "parent_block_root": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "parent_block_hash": "0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "safe_block_hash": "0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "finalized_block_hash": "0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "payload_attributes": {"timestamp": "123456", "prev_randao": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "suggested_fee_recipient": "0x0000000000000000000000000000000000000000", "withdrawals": [{"index": "5", "validator_index": "10", "address": "0x0000000000000000000000000000000000000000", "amount": "15640"}], "parent_beacon_block_root": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "slot_number": "10", "target_gas_limit": "60000000"}}}\n',
                },
                data_column_sidecar: {
                  description:
                    'The node has received a DataColumnSidecar (from P2P or API) that passes all gossip validations on the data_column_sidecar_{subnet_id} topic',
                  value:
                    'event: data_column_sidecar\ndata: {"block_root": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "index": "1", "slot": "1"}\n',
                },
                execution_payload: {
                  description:
                    'The node has received a `SignedExecutionPayloadEnvelope` (from P2P or API) that is successfully imported on the fork-choice `on_execution_payload_envelope` handler',
                  value:
                    'event: execution_payload\ndata: {"slot":"10", "builder_index":"42", "block_hash":"0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef", "block_root":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "execution_optimistic": false}\n',
                },
                execution_payload_gossip: {
                  description:
                    'The node has received a `SignedExecutionPayloadEnvelope` (from P2P or API) that passes validation rules of the `execution_payload` topic',
                  value:
                    'event: execution_payload_gossip\ndata: {"slot":"10", "builder_index":"42", "block_hash":"0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef", "block_root":"0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf"}\n',
                },
                execution_payload_available: {
                  description:
                    'The node has verified that the execution payload and blobs for a block are available and ready for payload attestation',
                  value:
                    'event: execution_payload_available\ndata: {"slot": "10", "block_root": "0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf"}\n',
                },
                execution_payload_bid: {
                  description:
                    'The node has received a `SignedExecutionPayloadBid` (from P2P or API) that passes gossip validation on the `execution_payload_bid` topic',
                  value:
                    'event: execution_payload_bid\ndata: {"version":"gloas", "data":{"message": {"parent_block_hash": "0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "parent_block_root": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "block_hash": "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef", "prev_randao": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "fee_recipient": "0x0000000000000000000000000000000000000000", "gas_limit": "30000000", "builder_index": "42", "slot": "10", "value": "1000000000", "execution_payment": "0", "blob_kzg_commitments": ["0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2"], "execution_requests_root": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"}, "signature": "0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}}\n',
                },
                payload_attestation_message: {
                  description:
                    'The node has received a `PayloadAttestationMessage` (from P2P or API) that passes validation rules of the `payload_attestation_message` topic',
                  value:
                    'event: payload_attestation_message\ndata: {"version":"gloas", "data":{"validator_index": "123", "data": {"beacon_block_root": "0x9a2fefd2fdb57f74993c7780ea5b9030d2897b615b89f808011ca5aebed54eaf", "slot": "10", "payload_present": true, "blob_data_available": true}, "signature": "0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}}\n',
                },
                fast_confirmation: {
                  description:
                    'The node has executed the fast confirmation algorithm. This event should be emitted every time the algorithm is run, regardless of whether the most recent confirmed block has changed since the previous run. `block` is the root and `slot` is the slot of the most recent confirmed block, and `current_slot` is the wall-clock slot at which the algorithm was executed.',
                  value:
                    'event: fast_confirmation\ndata: {"block": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "slot": "1", "current_slot": "2"}\n',
                },
                proposer_preferences: {
                  description:
                    'The node has received a `SignedProposerPreferences` (from P2P or API) that passes gossip validation on the `proposer_preferences` topic',
                  value:
                    'event: proposer_preferences\ndata: {"version":"gloas", "data":{"message": {"dependent_root": "0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2", "proposal_slot": "32", "validator_index": "123", "fee_recipient": "0x0000000000000000000000000000000000000000", "target_gas_limit": "60000000"}, "signature": "0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505"}}\n',
                },
              },
            },
          },
        },
        '400': {
          description: 'The topics supplied could not be parsed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
              example: { code: 400, message: 'Invalid topic: weather_forecast' },
            },
          },
        },
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topics: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'head',
                  'head_v2',
                  'block',
                  'block_gossip',
                  'attestation',
                  'single_attestation',
                  'voluntary_exit',
                  'bls_to_execution_change',
                  'proposer_slashing',
                  'attester_slashing',
                  'finalized_checkpoint',
                  'chain_reorg',
                  'contribution_and_proof',
                  'light_client_finality_update',
                  'light_client_optimistic_update',
                  'payload_attributes',
                  'data_column_sidecar',
                  'execution_payload',
                  'execution_payload_gossip',
                  'execution_payload_available',
                  'execution_payload_bid',
                  'payload_attestation_message',
                  'fast_confirmation',
                  'proposer_preferences',
                ]),
              ).check(Schema.isUnique()),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
