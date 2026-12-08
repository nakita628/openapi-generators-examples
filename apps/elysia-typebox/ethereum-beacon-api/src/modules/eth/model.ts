import { t, type UnwrapSchema } from 'elysia'
import {
  AltairBeaconBlockSchema,
  AltairBeaconStateSchema,
  AltairLightClientBootstrapSchema,
  AltairLightClientFinalityUpdateSchema,
  AltairLightClientOptimisticUpdateSchema,
  AltairLightClientUpdateSchema,
  AltairSignedBeaconBlockSchema,
  AltairSignedContributionAndProofSchema,
  AltairSyncCommitteeSchema,
  AltairSyncCommitteeContributionSchema,
  AltairSyncCommitteeSignatureSchema,
  AltairSyncCommitteeSubscriptionSchema,
  AltairSyncDutySchema,
  AttestationsRewardsSchema,
  AttesterDutySchema,
  BeaconCommitteeSelectionSchema,
  BellatrixBeaconBlockSchema,
  BellatrixBeaconStateSchema,
  BellatrixBlindedBeaconBlockSchema,
  BellatrixSignedBeaconBlockSchema,
  BellatrixSignedBlindedBeaconBlockSchema,
  BlobsSchema,
  BlockRewardsSchema,
  BuilderResponseSchema,
  BuilderStatusSchema,
  CapellaBeaconBlockSchema,
  CapellaBeaconStateSchema,
  CapellaBlindedBeaconBlockSchema,
  CapellaLightClientBootstrapSchema,
  CapellaLightClientFinalityUpdateSchema,
  CapellaLightClientOptimisticUpdateSchema,
  CapellaLightClientUpdateSchema,
  CapellaSignedBLSToExecutionChangeSchema,
  CapellaSignedBeaconBlockSchema,
  CapellaSignedBlindedBeaconBlockSchema,
  CheckpointSchema,
  ClientVersionV1Schema,
  CommitteeSchema,
  ConsensusVersionSchema,
  DenebBeaconStateSchema,
  DenebBlindedBeaconBlockSchema,
  DenebBlockContentsSchema,
  DenebLightClientBootstrapSchema,
  DenebLightClientFinalityUpdateSchema,
  DenebLightClientOptimisticUpdateSchema,
  DenebLightClientUpdateSchema,
  DenebSignedBeaconBlockSchema,
  DenebSignedBlindedBeaconBlockSchema,
  DenebSignedBlockContentsSchema,
  DependentRootSchema,
  ElectraAttestationSchema,
  ElectraAttesterSlashingSchema,
  ElectraBeaconStateSchema,
  ElectraBlindedBeaconBlockSchema,
  ElectraBlockContentsSchema,
  ElectraLightClientBootstrapSchema,
  ElectraLightClientFinalityUpdateSchema,
  ElectraLightClientOptimisticUpdateSchema,
  ElectraLightClientUpdateSchema,
  ElectraPendingConsolidationsSchema,
  ElectraPendingDepositsSchema,
  ElectraPendingPartialWithdrawalsSchema,
  ElectraSignedAggregateAndProofSchema,
  ElectraSignedBeaconBlockSchema,
  ElectraSignedBlindedBeaconBlockSchema,
  ElectraSignedBlockContentsSchema,
  ElectraSingleAttestationSchema,
  ExecutionAddressSchema,
  ExecutionOptimisticSchema,
  ExtraDataSchema,
  FinalizedSchema,
  ForkSchema,
  ForkVersionSchema,
  FuluBeaconStateSchema,
  FuluBlockContentsSchema,
  FuluDataColumnSidecarsSchema,
  FuluSignedBlockContentsSchema,
  GenesisTimeSchema,
  GloasAttestationSchema,
  GloasAttesterSlashingSchema,
  GloasBeaconBlockSchema,
  GloasBeaconStateSchema,
  GloasBlockContentsSchema,
  GloasBuilderPendingPaymentsSchema,
  GloasBuilderPendingWithdrawalsSchema,
  GloasBuilderPreferencesEntrySchema,
  GloasDataColumnSidecarsSchema,
  GloasExecutionPayloadEnvelopeSchema,
  GloasLightClientBootstrapSchema,
  GloasLightClientFinalityUpdateSchema,
  GloasLightClientOptimisticUpdateSchema,
  GloasLightClientUpdateSchema,
  GloasPayloadAttestationSchema,
  GloasPayloadAttestationDataSchema,
  GloasPayloadAttestationMessageSchema,
  GloasPayloadTimelinessCommitteeSchema,
  GloasPendingConsolidationsSchema,
  GloasPendingDepositsSchema,
  GloasPendingPartialWithdrawalsSchema,
  GloasSignedAggregateAndProofSchema,
  GloasSignedBeaconBlockSchema,
  GloasSignedExecutionPayloadEnvelopeSchema,
  GloasSignedExecutionPayloadEnvelopeContentsSchema,
  GloasSignedProposerPreferencesSchema,
  NetworkIdentitySchema,
  NodeSchema,
  NodeV2Schema,
  PeerSchema,
  Phase0AttestationSchema,
  Phase0AttestationDataSchema,
  Phase0AttesterSlashingSchema,
  Phase0BeaconBlockSchema,
  Phase0BeaconStateSchema,
  Phase0ProposerSlashingSchema,
  Phase0SignedAggregateAndProofSchema,
  Phase0SignedBeaconBlockSchema,
  Phase0SignedBeaconBlockHeaderSchema,
  Phase0SignedVoluntaryExitSchema,
  ProposerDutySchema,
  PtcDutySchema,
  RootSchema,
  SignedValidatorRegistrationSchema,
  SyncCommitteeRewardsSchema,
  SyncCommitteeSelectionSchema,
  Uint64Schema,
  ValidatorBalanceResponseSchema,
  ValidatorIdentityResponseSchema,
  ValidatorResponseSchema,
  ValidatorStatusSchema,
  VersionSchema,
} from '../../components/schemas'

export const EthModel = {
  getGenesisResponse200: t.Object(
    {
      data: t.Object({
        genesis_time: GenesisTimeSchema,
        genesis_validators_root: RootSchema,
        genesis_fork_version: ForkVersionSchema,
      }),
    },
    { title: 'GetGenesisResponse' },
  ),
  getGenesisResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateRootParams: t.Object({ state_id: t.String() }),
  getStateRootResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Object({ root: RootSchema }),
    },
    { title: 'GetStateRootResponse' },
  ),
  getStateRootResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateForkParams: t.Object({ state_id: t.String() }),
  getStateForkResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ForkSchema,
    },
    { title: 'GetStateForkResponse' },
  ),
  getStateForkResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateFinalityCheckpointsParams: t.Object({ state_id: t.String() }),
  getStateFinalityCheckpointsResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Object({
        previous_justified: CheckpointSchema,
        current_justified: CheckpointSchema,
        finalized: CheckpointSchema,
      }),
    },
    { title: 'GetStateFinalityCheckpointsResponse' },
  ),
  getStateFinalityCheckpointsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateValidatorsParams: t.Object({ state_id: t.String() }),
  getStateValidatorsQuery: t.Object({
    id: t.Optional(
      t.Array(
        t.String({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
        { maxItems: 64, uniqueItems: true },
      ),
    ),
    status: t.Optional(
      t.Array(
        t.Union([
          t.UnionEnum(
            [
              'pending_initialized',
              'pending_queued',
              'active_ongoing',
              'active_exiting',
              'active_slashed',
              'exited_unslashed',
              'exited_slashed',
              'withdrawal_possible',
              'withdrawal_done',
            ],
            {
              example: 'active_ongoing',
              description:
                "Possible statuses, where `current_epoch` is the epoch of the state and `balance` is `state.balances[index]`:\n- **pending_initialized** - When the first deposit is processed, but not enough funds are available (or not yet the end of the first epoch) to get validator into the activation queue; `validator.activation_eligibility_epoch == FAR_FUTURE_EPOCH`.\n- **pending_queued** - When validator is waiting to get activated, and have enough funds etc. while in the queue, validator activation epoch keeps changing until it gets to the front and make it through (finalization is a requirement here too); `validator.activation_eligibility_epoch < FAR_FUTURE_EPOCH` and `validator.activation_epoch > current_epoch`.\n- **active_ongoing** - When validator must be attesting, and have not initiated any exit; `validator.activation_epoch <= current_epoch` and `validator.exit_epoch == FAR_FUTURE_EPOCH`.\n- **active_exiting** - When validator is still active, but filed a voluntary request to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `not validator.slashed`.\n- **active_slashed** - When validator is still active, but have a slashed status and is scheduled to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `validator.slashed`.\n- **exited_unslashed** - When validator has reached regular exit epoch, not being slashed, and doesn't have to attest any more, but cannot withdraw yet; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `not validator.slashed`.\n- **exited_slashed** - When validator has reached regular exit epoch, but was slashed, have to wait for a longer withdrawal period; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `validator.slashed`.\n- **withdrawal_possible** - After validator has exited, a while later is permitted to move funds, and is truly out of the system; `validator.withdrawable_epoch <= current_epoch` and `balance != 0`.\n- **withdrawal_done** - (not possible in phase0, except slashing full balance) - actually having moved funds away; `validator.withdrawable_epoch <= current_epoch` and `balance == 0`.\n",
              default: undefined,
            },
          ),
          t.UnionEnum(['active', 'pending', 'exited', 'withdrawal'], { default: undefined }),
        ]),
        { uniqueItems: true },
      ),
    ),
  }),
  getStateValidatorsResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(ValidatorResponseSchema),
    },
    { title: 'GetStateValidatorsResponse' },
  ),
  getStateValidatorsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  postStateValidatorsParams: t.Object({ state_id: t.String() }),
  postStateValidatorsBody: t.Object({
    ids: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
      }),
    ),
    statuses: t.Optional(
      t.Array(
        t.Union([
          ValidatorStatusSchema,
          t.UnionEnum(['active', 'pending', 'exited', 'withdrawal'], { default: undefined }),
        ]),
        {
          uniqueItems: true,
          description:
            'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
        },
      ),
    ),
  }),
  postStateValidatorsResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(ValidatorResponseSchema),
    },
    { title: 'GetStateValidatorsResponse' },
  ),
  postStateValidatorsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateValidatorParams: t.Object({ state_id: t.String(), validator_id: t.String() }),
  getStateValidatorResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ValidatorResponseSchema,
    },
    { title: 'GetStateValidatorResponse' },
  ),
  getStateValidatorResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateValidatorBalancesParams: t.Object({ state_id: t.String() }),
  getStateValidatorBalancesQuery: t.Object({
    id: t.Optional(
      t.Array(
        t.String({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
        { maxItems: 64, uniqueItems: true },
      ),
    ),
  }),
  getStateValidatorBalancesResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(ValidatorBalanceResponseSchema),
    },
    { title: 'GetStateValidatorBalancesResponse' },
  ),
  getStateValidatorBalancesResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateValidatorBalancesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  postStateValidatorBalancesParams: t.Object({ state_id: t.String() }),
  postStateValidatorBalancesBody: t.Array(
    t.String({
      description: 'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
    }),
    { uniqueItems: true },
  ),
  postStateValidatorBalancesResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(ValidatorBalanceResponseSchema),
    },
    { title: 'GetStateValidatorBalancesResponse' },
  ),
  postStateValidatorBalancesResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  postStateValidatorBalancesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  postStateValidatorIdentitiesParams: t.Object({ state_id: t.String() }),
  postStateValidatorIdentitiesBody: t.Array(
    t.String({
      description: 'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
    }),
    { uniqueItems: true },
  ),
  postStateValidatorIdentitiesResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(ValidatorIdentityResponseSchema),
    },
    { title: 'PostStateValidatorIdentitiesResponse' },
  ),
  postStateValidatorIdentitiesResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  postStateValidatorIdentitiesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateBuildersParams: t.Object({ state_id: t.String() }),
  getStateBuildersBody: t.Object({
    ids: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
      }),
    ),
    statuses: t.Optional(
      t.Array(BuilderStatusSchema, {
        uniqueItems: true,
        description:
          'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
      }),
    ),
  }),
  getStateBuildersResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(BuilderResponseSchema),
    },
    { title: 'GetStateBuildersResponse' },
  ),
  getStateBuildersResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getEpochCommitteesParams: t.Object({ state_id: t.String() }),
  getEpochCommitteesQuery: t.Object({
    epoch: t.Optional(t.String({ example: '1' })),
    index: t.Optional(t.String({ example: '1' })),
    slot: t.Optional(t.String({ example: '1' })),
  }),
  getEpochCommitteesResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(CommitteeSchema),
    },
    { title: 'GetEpochCommitteesResponse' },
  ),
  getEpochCommitteesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getEpochSyncCommitteesParams: t.Object({ state_id: t.String() }),
  getEpochSyncCommitteesQuery: t.Object({ epoch: t.Optional(t.String({ example: '1' })) }),
  getEpochSyncCommitteesResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AltairSyncCommitteeSchema,
    },
    { title: 'GetEpochSyncCommitteesResponse' },
  ),
  getEpochSyncCommitteesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStatePtcParams: t.Object({ state_id: t.String() }),
  getStatePtcQuery: t.Object({ slot: t.Optional(t.String({ example: '1' })) }),
  getStatePtcResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Object({ slot: Uint64Schema, validators: GloasPayloadTimelinessCommitteeSchema }),
    },
    { title: 'GetStatePtcResponse' },
  ),
  getStatePtcResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStatePtcResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStatePtcResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateRandaoParams: t.Object({ state_id: t.String() }),
  getStateRandaoQuery: t.Object({ epoch: t.Optional(t.String({ example: '1' })) }),
  getStateRandaoResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Object({ randao: RootSchema }),
    },
    { title: 'GetStateRandaoResponse' },
  ),
  getStateRandaoResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingConsolidationsParams: t.Object({ state_id: t.String() }),
  getPendingConsolidationsResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([GloasPendingConsolidationsSchema, ElectraPendingConsolidationsSchema]),
    },
    { title: 'GetPendingConsolidationsResponse' },
  ),
  getPendingConsolidationsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingConsolidationsResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingConsolidationsResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingConsolidationsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingDepositsParams: t.Object({ state_id: t.String() }),
  getPendingDepositsResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
    },
    { title: 'GetPendingDepositsResponse' },
  ),
  getPendingDepositsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingDepositsResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingDepositsResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingDepositsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingPartialWithdrawalsParams: t.Object({ state_id: t.String() }),
  getPendingPartialWithdrawalsResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([GloasPendingPartialWithdrawalsSchema, ElectraPendingPartialWithdrawalsSchema]),
    },
    { title: 'GetPendingPartialWithdrawalsResponse' },
  ),
  getPendingPartialWithdrawalsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingPartialWithdrawalsResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingPartialWithdrawalsResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPendingPartialWithdrawalsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerLookaheadParams: t.Object({ state_id: t.String() }),
  getProposerLookaheadResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(Uint64Schema, { minItems: 64, maxItems: 64 }),
    },
    { title: 'GetProposerLookaheadResponse' },
  ),
  getProposerLookaheadResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerLookaheadResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerLookaheadResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerLookaheadResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingWithdrawalsParams: t.Object({ state_id: t.String() }),
  getBuilderPendingWithdrawalsResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingWithdrawalsSchema,
    },
    { title: 'GetBuilderPendingWithdrawalsResponse' },
  ),
  getBuilderPendingWithdrawalsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingWithdrawalsResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingWithdrawalsResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingWithdrawalsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingPaymentsParams: t.Object({ state_id: t.String() }),
  getBuilderPendingPaymentsResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingPaymentsSchema,
    },
    { title: 'GetBuilderPendingPaymentsResponse' },
  ),
  getBuilderPendingPaymentsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingPaymentsResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingPaymentsResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBuilderPendingPaymentsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlockHeadersQuery: t.Object({
    slot: t.Optional(t.String({ example: '1' })),
    parent_root: t.Optional(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
        example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
      }),
    ),
  }),
  getBlockHeadersResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Array(
        t.Object({
          root: RootSchema,
          canonical: t.Boolean(),
          header: Phase0SignedBeaconBlockHeaderSchema,
        }),
      ),
    },
    { title: 'GetBlockHeadersResponse' },
  ),
  getBlockHeadersResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlockHeaderParams: t.Object({ block_id: t.String() }),
  getBlockHeaderResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Object({
        root: RootSchema,
        canonical: t.Boolean(),
        header: Phase0SignedBeaconBlockHeaderSchema,
      }),
    },
    { title: 'GetBlockHeaderResponse' },
  ),
  getBlockHeaderResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishBlindedBlockV2Query: t.Object({
    broadcast_validation: t.Optional(
      t.UnionEnum(['gossip', 'consensus', 'consensus_and_equivocation'], {
        description: 'Level of validation that must be applied to a block before it is broadcast.',
        default: undefined,
      }),
    ),
  }),
  publishBlindedBlockV2Headers: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'],
      { example: 'fulu', default: undefined },
    ),
  }),
  publishBlindedBlockV2Body: t.Union([
    ElectraSignedBlindedBeaconBlockSchema,
    DenebSignedBlindedBeaconBlockSchema,
    CapellaSignedBlindedBeaconBlockSchema,
    BellatrixSignedBlindedBeaconBlockSchema,
    AltairSignedBeaconBlockSchema,
    Phase0SignedBeaconBlockSchema,
  ]),
  publishBlindedBlockV2Response415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishBlindedBlockV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishBlindedBlockV2Response503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishBlockV2Query: t.Object({
    broadcast_validation: t.Optional(
      t.UnionEnum(['gossip', 'consensus', 'consensus_and_equivocation'], {
        description: 'Level of validation that must be applied to a block before it is broadcast.',
        default: undefined,
      }),
    ),
  }),
  publishBlockV2Headers: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
    'eth-builder-url': t.Optional(
      t.String({ format: 'uri', example: 'https://builder.example.com' }),
    ),
  }),
  publishBlockV2Body: t.Union([
    GloasSignedBeaconBlockSchema,
    FuluSignedBlockContentsSchema,
    ElectraSignedBlockContentsSchema,
    DenebSignedBlockContentsSchema,
    CapellaSignedBeaconBlockSchema,
    BellatrixSignedBeaconBlockSchema,
    AltairSignedBeaconBlockSchema,
    Phase0SignedBeaconBlockSchema,
  ]),
  publishBlockV2Response415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishBlockV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishBlockV2Response503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishExecutionPayloadBidHeaders: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  publishExecutionPayloadBidResponse415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishExecutionPayloadBidResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishExecutionPayloadEnvelopeQuery: t.Object({
    broadcast_validation: t.Optional(
      t.UnionEnum(['gossip', 'consensus', 'consensus_and_equivocation'], {
        description: 'Level of validation that must be applied to a block before it is broadcast.',
        default: undefined,
      }),
    ),
  }),
  publishExecutionPayloadEnvelopeHeaders: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
    'eth-blob-data-included': t.Boolean(),
  }),
  publishExecutionPayloadEnvelopeBody: t.Union([
    GloasSignedExecutionPayloadEnvelopeContentsSchema,
    GloasSignedExecutionPayloadEnvelopeSchema,
  ]),
  publishExecutionPayloadEnvelopeResponse415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishExecutionPayloadEnvelopeResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishExecutionPayloadEnvelopeResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getSignedExecutionPayloadEnvelopeParams: t.Object({ block_id: t.String() }),
  getSignedExecutionPayloadEnvelopeResponse200: t.Object(
    {
      version: t.Literal('gloas', { example: 'gloas' }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasSignedExecutionPayloadEnvelopeSchema,
    },
    { title: 'GetExecutionPayloadEnvelopeResponse' },
  ),
  getSignedExecutionPayloadEnvelopeResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getSignedExecutionPayloadEnvelopeResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerPreferencesQuery: t.Object({
    slot: t.Optional(t.String({ example: '1' })),
    dependent_root: t.Optional(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
        example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
      }),
    ),
  }),
  getProposerPreferencesResponse200: t.Object(
    {
      version: t.Literal('gloas', { example: 'gloas' }),
      data: t.Array(GloasSignedProposerPreferencesSchema),
    },
    { title: 'GetProposerPreferencesResponse' },
  ),
  getProposerPreferencesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlockV2Params: t.Object({ block_id: t.String() }),
  getBlockV2Response200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
        { example: 'gloas', default: undefined },
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([
        GloasSignedBeaconBlockSchema,
        ElectraSignedBeaconBlockSchema,
        DenebSignedBeaconBlockSchema,
        CapellaSignedBeaconBlockSchema,
        BellatrixSignedBeaconBlockSchema,
        AltairSignedBeaconBlockSchema,
        Phase0SignedBeaconBlockSchema,
      ]),
    },
    { title: 'GetBlockV2Response' },
  ),
  getBlockV2Response406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlockV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlockRootParams: t.Object({ block_id: t.String() }),
  getBlockRootResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Object({ root: RootSchema }),
    },
    { title: 'GetBlockRootResponse' },
  ),
  getBlockRootResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlockAttestationsV2Params: t.Object({ block_id: t.String() }),
  getBlockAttestationsV2Response200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
        { example: 'gloas', default: undefined },
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([
        t.Array(GloasAttestationSchema),
        t.Array(ElectraAttestationSchema),
        t.Array(Phase0AttestationSchema),
      ]),
    },
    { title: 'GetBlockAttestationsV2Response' },
  ),
  getBlockAttestationsV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlobsParams: t.Object({ block_id: t.String() }),
  getBlobsQuery: t.Object({
    versioned_hashes: t.Optional(
      t.Array(
        t.String({
          pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
          example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
          description: 'A versioned hash used to identify a Blob.',
        }),
        { uniqueItems: true },
      ),
    ),
  }),
  getBlobsResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlobsSchema,
    },
    { title: 'GetBlobsResponse' },
  ),
  getBlobsResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlobsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getDebugDataColumnSidecarsParams: t.Object({ block_id: t.String() }),
  getDebugDataColumnSidecarsQuery: t.Object({
    indices: t.Optional(t.Array(t.String({ example: '1' }), { uniqueItems: true })),
  }),
  getDebugDataColumnSidecarsResponse200: t.Object(
    {
      version: t.UnionEnum(['fulu', 'gloas'], { example: 'gloas', default: undefined }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([GloasDataColumnSidecarsSchema, FuluDataColumnSidecarsSchema]),
    },
    { title: 'GetDebugDataColumnSidecarsResponse' },
  ),
  getDebugDataColumnSidecarsResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getDebugDataColumnSidecarsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getSyncCommitteeRewardsParams: t.Object({ block_id: t.String() }),
  getSyncCommitteeRewardsBody: t.Array(
    t.String({
      description: 'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
    }),
    { uniqueItems: true },
  ),
  getSyncCommitteeRewardsResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: SyncCommitteeRewardsSchema,
    },
    { title: 'GetSyncCommitteeRewardsResponse' },
  ),
  getSyncCommitteeRewardsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlockRewardsParams: t.Object({ block_id: t.String() }),
  getBlockRewardsResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlockRewardsSchema,
    },
    { title: 'GetBlockRewardsResponse' },
  ),
  getBlockRewardsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAttestationsRewardsParams: t.Object({ epoch: t.String({ example: '1' }) }),
  getAttestationsRewardsBody: t.Array(
    t.String({
      description: 'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
    }),
    { uniqueItems: true },
  ),
  getAttestationsRewardsResponse200: t.Object(
    {
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AttestationsRewardsSchema,
    },
    { title: 'GetAttestationsRewardsResponse' },
  ),
  getAttestationsRewardsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlindedBlockParams: t.Object({ block_id: t.String() }),
  getBlindedBlockResponse200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'],
        { example: 'fulu', default: undefined },
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([
        ElectraSignedBlindedBeaconBlockSchema,
        DenebSignedBlindedBeaconBlockSchema,
        CapellaSignedBlindedBeaconBlockSchema,
        BellatrixSignedBlindedBeaconBlockSchema,
        AltairSignedBeaconBlockSchema,
        Phase0SignedBeaconBlockSchema,
      ]),
    },
    { title: 'GetBlindedBlockResponse' },
  ),
  getBlindedBlockResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getBlindedBlockResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientBootstrapParams: t.Object({
    block_root: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
      example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
    }),
  }),
  getLightClientBootstrapResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      data: t.Union([
        GloasLightClientBootstrapSchema,
        ElectraLightClientBootstrapSchema,
        DenebLightClientBootstrapSchema,
        CapellaLightClientBootstrapSchema,
        AltairLightClientBootstrapSchema,
      ]),
    },
    { title: 'GetLightClientBootstrapResponse' },
  ),
  getLightClientBootstrapResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientBootstrapResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientUpdatesByRangeQuery: t.Object({
    start_period: t.String({ example: '1' }),
    count: t.String({ example: '1' }),
  }),
  getLightClientUpdatesByRangeResponse200: t.Array(
    t.Object({
      version: ConsensusVersionSchema,
      data: t.Union([
        GloasLightClientUpdateSchema,
        ElectraLightClientUpdateSchema,
        DenebLightClientUpdateSchema,
        CapellaLightClientUpdateSchema,
        AltairLightClientUpdateSchema,
      ]),
    }),
    { title: 'GetLightClientUpdatesByRangeResponse' },
  ),
  getLightClientUpdatesByRangeResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientUpdatesByRangeResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientFinalityUpdateResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      data: t.Union([
        GloasLightClientFinalityUpdateSchema,
        ElectraLightClientFinalityUpdateSchema,
        DenebLightClientFinalityUpdateSchema,
        CapellaLightClientFinalityUpdateSchema,
        AltairLightClientFinalityUpdateSchema,
      ]),
    },
    { title: 'GetLightClientFinalityUpdateResponse' },
  ),
  getLightClientFinalityUpdateResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientFinalityUpdateResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientOptimisticUpdateResponse200: t.Object(
    {
      version: ConsensusVersionSchema,
      data: t.Union([
        GloasLightClientOptimisticUpdateSchema,
        ElectraLightClientOptimisticUpdateSchema,
        DenebLightClientOptimisticUpdateSchema,
        CapellaLightClientOptimisticUpdateSchema,
        AltairLightClientOptimisticUpdateSchema,
      ]),
    },
    { title: 'GetLightClientOptimisticUpdateResponse' },
  ),
  getLightClientOptimisticUpdateResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLightClientOptimisticUpdateResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPoolAttestationsV2Query: t.Object({
    slot: t.Optional(t.String({ example: '1' })),
    committee_index: t.Optional(t.String({ example: '1' })),
  }),
  getPoolAttestationsV2Response200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
        { example: 'gloas', default: undefined },
      ),
      data: t.Union([
        t.Array(GloasAttestationSchema),
        t.Array(ElectraAttestationSchema),
        t.Array(Phase0AttestationSchema),
      ]),
    },
    { title: 'GetPoolAttestationsV2Response' },
  ),
  getPoolAttestationsV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPoolAttestationsV2Headers: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  submitPoolAttestationsV2Body: t.Union([
    t.Array(ElectraSingleAttestationSchema),
    t.Array(Phase0AttestationSchema),
  ]),
  submitPoolAttestationsV2Response415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPoolAttestationsV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPoolPayloadAttestationsQuery: t.Object({ slot: t.Optional(t.String({ example: '1' })) }),
  getPoolPayloadAttestationsResponse200: t.Object(
    {
      version: t.Literal('gloas', { example: 'gloas' }),
      data: t.Array(GloasPayloadAttestationSchema),
    },
    { title: 'GetPoolPayloadAttestationsResponse' },
  ),
  getPoolPayloadAttestationsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPayloadAttestationMessagesHeaders: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  submitPayloadAttestationMessagesBody: t.Array(GloasPayloadAttestationMessageSchema),
  submitPayloadAttestationMessagesResponse415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPayloadAttestationMessagesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPoolAttesterSlashingsV2Response200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
        { example: 'gloas', default: undefined },
      ),
      data: t.Union([
        t.Array(GloasAttesterSlashingSchema),
        t.Array(ElectraAttesterSlashingSchema),
        t.Array(Phase0AttesterSlashingSchema),
      ]),
    },
    { title: 'GetPoolAttesterSlashingsV2Response' },
  ),
  getPoolAttesterSlashingsV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPoolAttesterSlashingsV2Headers: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  submitPoolAttesterSlashingsV2Body: t.Union([
    GloasAttesterSlashingSchema,
    ElectraAttesterSlashingSchema,
    Phase0AttesterSlashingSchema,
  ]),
  submitPoolAttesterSlashingsV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPoolProposerSlashingsResponse200: t.Object(
    { data: t.Array(Phase0ProposerSlashingSchema) },
    { title: 'GetPoolProposerSlashingsResponse' },
  ),
  getPoolProposerSlashingsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPoolProposerSlashingsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPoolSyncCommitteeSignaturesBody: t.Array(AltairSyncCommitteeSignatureSchema),
  submitPoolSyncCommitteeSignaturesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPoolVoluntaryExitsResponse200: t.Object(
    { data: t.Array(Phase0SignedVoluntaryExitSchema) },
    { title: 'GetPoolVoluntaryExitsResponse' },
  ),
  getPoolVoluntaryExitsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPoolVoluntaryExitResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPoolBLSToExecutionChangesResponse200: t.Object(
    { data: t.Array(CapellaSignedBLSToExecutionChangeSchema) },
    { title: 'GetPoolBLSToExecutionChangesResponse' },
  ),
  getPoolBLSToExecutionChangesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitPoolBLSToExecutionChangeBody: t.Array(CapellaSignedBLSToExecutionChangeSchema),
  submitPoolBLSToExecutionChangeResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateV2Params: t.Object({ state_id: t.String() }),
  getStateV2Response200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
        { example: 'gloas', default: undefined },
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: t.Union([
        GloasBeaconStateSchema,
        FuluBeaconStateSchema,
        ElectraBeaconStateSchema,
        DenebBeaconStateSchema,
        CapellaBeaconStateSchema,
        BellatrixBeaconStateSchema,
        AltairBeaconStateSchema,
        Phase0BeaconStateSchema,
      ]),
    },
    { title: 'GetStateV2Response' },
  ),
  getStateV2Response406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getStateV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getDebugChainHeadsV2Response200: t.Object(
    {
      data: t.Array(
        t.Object({
          root: RootSchema,
          slot: Uint64Schema,
          execution_optimistic: ExecutionOptimisticSchema,
          payload_status: t.Optional(
            t.UnionEnum(['empty', 'full'], {
              description:
                '- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n',
              default: undefined,
            }),
          ),
        }),
      ),
    },
    { title: 'GetDebugChainHeadsResponse' },
  ),
  getDebugChainHeadsV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getDebugForkChoiceResponse200: t.Object(
    {
      justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      fork_choice_nodes: t.Array(NodeSchema, { minItems: 1, description: 'Fork choice nodes' }),
      extra_data: t.Optional(ExtraDataSchema),
    },
    { title: 'GetForkChoiceResponse', description: 'Debugging context of fork choice' },
  ),
  getDebugForkChoiceResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getDebugForkChoiceV2Response200: t.Object(
    {
      data: t.Object({
        justified_checkpoint: CheckpointSchema,
        finalized_checkpoint: CheckpointSchema,
        fork_choice_nodes: t.Array(NodeV2Schema, { minItems: 1 }),
        extra_data: ExtraDataSchema,
      }),
    },
    { title: 'GetForkChoiceResponseV2' },
  ),
  getDebugForkChoiceV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getNetworkIdentityResponse200: t.Object(
    { data: NetworkIdentitySchema },
    { title: 'GetNetworkIdentityResponse' },
  ),
  getNetworkIdentityResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPeersQuery: t.Object({
    state: t.Optional(
      t.Array(
        t.UnionEnum(['disconnected', 'connecting', 'connected', 'disconnecting'], {
          default: undefined,
        }),
        { uniqueItems: true },
      ),
    ),
    direction: t.Optional(
      t.Array(t.UnionEnum(['inbound', 'outbound'], { default: undefined }), { uniqueItems: true }),
    ),
  }),
  getPeersResponse200: t.Object(
    {
      data: t.Array(PeerSchema),
      meta: t.Object({ count: t.Number({ example: 1, description: 'Total number of items' }) }),
    },
    { title: 'GetPeersResponse' },
  ),
  getPeersResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPeerParams: t.Object({
    peer_id: t.String({
      example: 'QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N',
      description:
        'Cryptographic hash of a peer’s public key. [Read more](https://docs.libp2p.io/concepts/peer-id/)',
    }),
  }),
  getPeerResponse200: t.Object({ data: PeerSchema }, { title: 'GetPeerResponse' }),
  getPeerResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPeerCountResponse200: t.Object(
    {
      data: t.Object({
        disconnected: Uint64Schema,
        connecting: Uint64Schema,
        connected: Uint64Schema,
        disconnecting: Uint64Schema,
      }),
    },
    { title: 'GetPeerCountResponse' },
  ),
  getPeerCountResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getNodeVersionResponse200: t.Object(
    { data: t.Object({ version: VersionSchema }) },
    { title: 'GetVersionResponse' },
  ),
  getNodeVersionResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getNodeVersionV2Response200: t.Object(
    {
      data: t.Object({
        beacon_node: ClientVersionV1Schema,
        execution_client: t.Optional(ClientVersionV1Schema),
      }),
    },
    { title: 'GetVersionV2Response' },
  ),
  getNodeVersionV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getSyncingStatusResponse200: t.Object(
    {
      data: t.Object({
        head_slot: Uint64Schema,
        sync_distance: Uint64Schema,
        is_syncing: t.Boolean({
          description: 'Set to true if the node is syncing, false if the node is synced.',
        }),
        is_optimistic: t.Boolean({
          description: 'Set to true if the node is optimistically tracking head.',
        }),
        el_offline: t.Boolean({ description: 'Set to true if the execution client is offline.' }),
      }),
    },
    { title: 'GetSyncingStatusResponse' },
  ),
  getSyncingStatusResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getHealthQuery: t.Object({
    syncing_status: t.Optional(t.Integer({ minimum: 100, maximum: 599 })),
  }),
  getForkScheduleResponse200: t.Object(
    { data: t.Array(ForkSchema) },
    { title: 'GetForkScheduleResponse' },
  ),
  getForkScheduleResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getSpecResponse200: t.Object(
    {
      data: t.Object(
        {},
        {
          example: {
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
          description:
            'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
        },
      ),
    },
    { title: 'GetSpecResponse' },
  ),
  getSpecResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getDepositContractResponse200: t.Object(
    { data: t.Object({ chain_id: Uint64Schema, address: ExecutionAddressSchema }) },
    { title: 'GetDepositContractResponse' },
  ),
  getDepositContractResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAttesterDutiesParams: t.Object({ epoch: t.String({ example: '1' }) }),
  getAttesterDutiesBody: t.Array(Uint64Schema, { minItems: 1, title: 'GetAttesterDutiesBody' }),
  getAttesterDutiesResponse200: t.Object(
    {
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: t.Array(AttesterDutySchema),
    },
    { title: 'GetAttesterDutiesResponse' },
  ),
  getAttesterDutiesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAttesterDutiesResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerDutiesParams: t.Object({ epoch: t.String({ example: '1' }) }),
  getProposerDutiesResponse200: t.Object(
    {
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: t.Array(ProposerDutySchema),
    },
    { title: 'GetProposerDutiesResponse' },
  ),
  getProposerDutiesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerDutiesResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerDutiesV2Params: t.Object({ epoch: t.String({ example: '1' }) }),
  getProposerDutiesV2Response200: t.Object(
    {
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: t.Array(ProposerDutySchema),
    },
    { title: 'GetProposerDutiesResponse' },
  ),
  getProposerDutiesV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getProposerDutiesV2Response503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getSyncCommitteeDutiesParams: t.Object({ epoch: t.String({ example: '1' }) }),
  getSyncCommitteeDutiesBody: t.Array(Uint64Schema, {
    minItems: 1,
    title: 'GetSyncCommitteeDutiesBody',
  }),
  getSyncCommitteeDutiesResponse200: t.Object(
    { execution_optimistic: ExecutionOptimisticSchema, data: t.Array(AltairSyncDutySchema) },
    { title: 'GetSyncCommitteeDutiesResponse' },
  ),
  getSyncCommitteeDutiesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getSyncCommitteeDutiesResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPtcDutiesParams: t.Object({ epoch: t.String({ example: '1' }) }),
  getPtcDutiesBody: t.Array(Uint64Schema, {
    minItems: 1,
    uniqueItems: true,
    title: 'GetPtcDutiesBody',
  }),
  getPtcDutiesResponse200: t.Object(
    {
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: t.Array(PtcDutySchema),
    },
    { title: 'GetPtcDutiesResponse' },
  ),
  getPtcDutiesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getPtcDutiesResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceBlockV3Params: t.Object({ slot: t.String({ example: '1' }) }),
  produceBlockV3Query: t.Object({
    randao_reveal: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{192}$)',
      example:
        '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
    }),
    graffiti: t.Optional(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
        example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
      }),
    ),
    skip_randao_verification: t.Optional(t.String({ minLength: 0, maxLength: 0 })),
    builder_boost_factor: t.Optional(t.String({ example: '1' })),
  }),
  produceBlockV3Response200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'],
        { example: 'fulu', default: undefined },
      ),
      execution_payload_blinded: t.Boolean({ example: false }),
      execution_payload_value: t.String({ example: '12345' }),
      consensus_block_value: t.String({ example: '12345' }),
      data: t.Union([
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
    },
    { title: 'ProduceBlockV3Response' },
  ),
  produceBlockV3Response406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceBlockV3Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceBlockV3Response503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceBlockV4Params: t.Object({ slot: t.String({ example: '1' }) }),
  produceBlockV4Query: t.Object({
    randao_reveal: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{192}$)',
      example:
        '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
    }),
    graffiti: t.Optional(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
        example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
      }),
    ),
    skip_randao_verification: t.Optional(t.String({ minLength: 0, maxLength: 0 })),
    include_payload: t.Boolean(),
  }),
  produceBlockV4Headers: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  produceBlockV4Response200: t.Object(
    {
      version: t.Literal('gloas', { example: 'gloas' }),
      consensus_block_value: t.String({
        example: '12345',
        description: 'Consensus rewards for this block in Wei',
      }),
      execution_payload_value: t.String({
        example: '12345',
        description:
          'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
      }),
      execution_payload_included: t.Boolean({
        example: false,
        description:
          'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
      }),
      data: t.Union([GloasBeaconBlockSchema, GloasBlockContentsSchema]),
    },
    { title: 'ProduceBlockV4Response' },
  ),
  produceBlockV4Response406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceBlockV4Response415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceBlockV4Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceBlockV4Response503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceAttestationDataQuery: t.Object({
    slot: t.String({ example: '1' }),
    committee_index: t.Optional(t.String({ example: '1' })),
  }),
  produceAttestationDataResponse200: t.Object(
    { data: Phase0AttestationDataSchema },
    { title: 'ProduceAttestationDataResponse' },
  ),
  produceAttestationDataResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceAttestationDataResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceAttestationDataResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceAttestationDataResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  producePayloadAttestationDataQuery: t.Object({ slot: t.String({ example: '1' }) }),
  producePayloadAttestationDataResponse200: t.Object(
    { version: t.Literal('gloas', { example: 'gloas' }), data: GloasPayloadAttestationDataSchema },
    { title: 'ProducePayloadAttestationDataResponse' },
  ),
  producePayloadAttestationDataResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  producePayloadAttestationDataResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  producePayloadAttestationDataResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  producePayloadAttestationDataResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAggregatedAttestationV2Query: t.Object({
    attestation_data_root: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
      example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
    }),
    slot: t.String({ example: '1' }),
    committee_index: t.String({ example: '1' }),
  }),
  getAggregatedAttestationV2Response200: t.Object(
    {
      version: t.UnionEnum(
        ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
        { example: 'gloas', default: undefined },
      ),
      data: t.Union([GloasAttestationSchema, ElectraAttestationSchema, Phase0AttestationSchema]),
    },
    { title: 'GetAggregatedAttestationV2Response' },
  ),
  getAggregatedAttestationV2Response400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAggregatedAttestationV2Response404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAggregatedAttestationV2Response406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAggregatedAttestationV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getAggregatedAttestationV2Response503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishAggregateAndProofsV2Headers: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  publishAggregateAndProofsV2Body: t.Union([
    t.Array(GloasSignedAggregateAndProofSchema),
    t.Array(ElectraSignedAggregateAndProofSchema),
    t.Array(Phase0SignedAggregateAndProofSchema),
  ]),
  publishAggregateAndProofsV2Response415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishAggregateAndProofsV2Response500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  prepareBeaconCommitteeSubnetBody: t.Array(
    t.Object({
      validator_index: Uint64Schema,
      committee_index: Uint64Schema,
      committees_at_slot: Uint64Schema,
      slot: Uint64Schema,
      is_aggregator: t.Boolean({
        description:
          'Signals to BN that a validator on the VC has been chosen for aggregator role.',
      }),
    }),
    { title: 'SubscribeToBeaconCommitteeSubnetRequestBody' },
  ),
  prepareBeaconCommitteeSubnetResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  prepareBeaconCommitteeSubnetResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  prepareBeaconCommitteeSubnetResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  prepareSyncCommitteeSubnetsBody: t.Array(AltairSyncCommitteeSubscriptionSchema),
  prepareSyncCommitteeSubnetsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  prepareSyncCommitteeSubnetsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitBeaconCommitteeSelectionsBody: t.Array(BeaconCommitteeSelectionSchema, {
    title: 'BeaconCommitteeSelectionRequest',
  }),
  submitBeaconCommitteeSelectionsResponse200: t.Object(
    { data: t.Array(BeaconCommitteeSelectionSchema) },
    { title: 'BeaconCommitteeSelectionResponse' },
  ),
  submitBeaconCommitteeSelectionsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitBeaconCommitteeSelectionsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitBeaconCommitteeSelectionsResponse501: t.Object({
    code: t.Number({
      example: 501,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitBeaconCommitteeSelectionsResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceSyncCommitteeContributionQuery: t.Object({
    slot: t.String({ example: '1' }),
    subcommittee_index: t.String({ example: '1' }),
    beacon_block_root: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
      example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
    }),
  }),
  produceSyncCommitteeContributionResponse200: t.Object(
    { data: AltairSyncCommitteeContributionSchema },
    { title: 'produceSyncCommitteeContributionResponse' },
  ),
  produceSyncCommitteeContributionResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceSyncCommitteeContributionResponse404: t.Object({
    code: t.Number({
      example: 404,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceSyncCommitteeContributionResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  produceSyncCommitteeContributionResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitSyncCommitteeSelectionsBody: t.Array(SyncCommitteeSelectionSchema, {
    title: 'SyncCommitteeSelectionRequest',
  }),
  submitSyncCommitteeSelectionsResponse200: t.Object(
    { data: t.Array(SyncCommitteeSelectionSchema) },
    { title: 'SyncCommitteeSelectionResponse' },
  ),
  submitSyncCommitteeSelectionsResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitSyncCommitteeSelectionsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitSyncCommitteeSelectionsResponse501: t.Object({
    code: t.Number({
      example: 501,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitSyncCommitteeSelectionsResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  publishContributionAndProofsBody: t.Array(AltairSignedContributionAndProofSchema),
  publishContributionAndProofsResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  prepareBeaconProposerBody: t.Array(
    t.Object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema }),
  ),
  prepareBeaconProposerResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  prepareBeaconProposerResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  registerValidatorBody: t.Array(SignedValidatorRegistrationSchema),
  registerValidatorResponse400: t.Object({
    code: t.Number({
      example: 400,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  registerValidatorResponse415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  registerValidatorResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitProposerPreferencesHeaders: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  submitProposerPreferencesBody: t.Array(GloasSignedProposerPreferencesSchema),
  submitProposerPreferencesResponse415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitProposerPreferencesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitBuilderPreferencesHeaders: t.Object({
    'eth-consensus-version': t.UnionEnum(
      ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
      { example: 'gloas', default: undefined },
    ),
  }),
  submitBuilderPreferencesBody: t.Array(GloasBuilderPreferencesEntrySchema, { maxItems: 4096 }),
  submitBuilderPreferencesResponse415: t.Object({
    code: t.Number({
      example: 415,
      description:
        'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitBuilderPreferencesResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  submitBuilderPreferencesResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLivenessParams: t.Object({ epoch: t.String({ example: '1' }) }),
  getLivenessBody: t.Array(Uint64Schema, { minItems: 1, title: 'PostLivenessRequestBody' }),
  getLivenessResponse200: t.Object(
    { data: t.Array(t.Object({ index: Uint64Schema, is_live: t.Boolean() })) },
    { title: 'PostLivenessResponseBody' },
  ),
  getLivenessResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getLivenessResponse503: t.Object({
    code: t.Number({
      example: 503,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getExecutionPayloadEnvelopeParams: t.Object({
    slot: t.String({ example: '1' }),
    beacon_block_root: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
      example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
    }),
  }),
  getExecutionPayloadEnvelopeResponse200: t.Object(
    {
      version: t.Literal('gloas', { example: 'gloas' }),
      data: GloasExecutionPayloadEnvelopeSchema,
    },
    { title: 'GetExecutionPayloadEnvelopeResponse' },
  ),
  getExecutionPayloadEnvelopeResponse406: t.Object({
    code: t.Number({
      example: 406,
      description:
        'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  getExecutionPayloadEnvelopeResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
  eventstreamQuery: t.Object({
    topics: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { uniqueItems: true },
    ),
  }),
  eventstreamResponse500: t.Object({
    code: t.Number({
      example: 500,
      description: 'Either specific error code in case of invalid request or http status code',
    }),
    message: t.String({ description: 'Message describing error' }),
    stacktraces: t.Optional(
      t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
    ),
  }),
} as const

export type EthModel = { [k in keyof typeof EthModel]: UnwrapSchema<(typeof EthModel)[k]> }
