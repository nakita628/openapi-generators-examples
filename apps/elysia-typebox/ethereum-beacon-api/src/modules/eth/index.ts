import { Elysia, t } from 'elysia'
import {
  AltairBeaconBlockSchema,
  AltairBeaconStateSchema,
  AltairContributionAndProofSchema,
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
  BlobSchema,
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
  CapellaWithdrawalSchema,
  CheckpointSchema,
  ClientVersionV1Schema,
  CommitteeSchema,
  ConsensusVersionSchema,
  DenebBeaconBlockSchema,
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
  ElectraPendingConsolidationSchema,
  ElectraPendingConsolidationsSchema,
  ElectraPendingDepositSchema,
  ElectraPendingDepositsSchema,
  ElectraPendingPartialWithdrawalSchema,
  ElectraPendingPartialWithdrawalsSchema,
  ElectraSignedAggregateAndProofSchema,
  ElectraSignedBeaconBlockSchema,
  ElectraSignedBlindedBeaconBlockSchema,
  ElectraSignedBlockContentsSchema,
  ElectraSingleAttestationSchema,
  ErrorMessageSchema,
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
  GloasBuilderSchema,
  GloasBuilderConfigSchema,
  GloasBuilderEntrySchema,
  GloasBuilderPendingPaymentSchema,
  GloasBuilderPendingPaymentsSchema,
  GloasBuilderPendingWithdrawalSchema,
  GloasBuilderPendingWithdrawalsSchema,
  GloasBuilderPreferencesEntrySchema,
  GloasBuilderRequestAuthSchema,
  GloasDataColumnSidecarsSchema,
  GloasExecutionPayloadSchema,
  GloasExecutionPayloadBidSchema,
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
  GloasProposerPreferencesSchema,
  GloasSignedAggregateAndProofSchema,
  GloasSignedBeaconBlockSchema,
  GloasSignedBuilderRequestAuthSchema,
  GloasSignedExecutionPayloadBidSchema,
  GloasSignedExecutionPayloadEnvelopeSchema,
  GloasSignedExecutionPayloadEnvelopeContentsSchema,
  GloasSignedProposerPreferencesSchema,
  GraffitiSchema,
  IndexedErrorMessageSchema,
  NetworkIdentitySchema,
  NodeSchema,
  NodeV2Schema,
  PeerSchema,
  PeerConnectionDirectionSchema,
  PeerConnectionStateSchema,
  PeerIdSchema,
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
  SignatureSchema,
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
import { EthModel } from './model'

export const eth = new Elysia()
  .model({
    AltairBeaconBlock: AltairBeaconBlockSchema,
    AltairBeaconState: AltairBeaconStateSchema,
    AltairContributionAndProof: AltairContributionAndProofSchema,
    AltairLightClientBootstrap: AltairLightClientBootstrapSchema,
    AltairLightClientFinalityUpdate: AltairLightClientFinalityUpdateSchema,
    AltairLightClientOptimisticUpdate: AltairLightClientOptimisticUpdateSchema,
    AltairLightClientUpdate: AltairLightClientUpdateSchema,
    AltairSignedBeaconBlock: AltairSignedBeaconBlockSchema,
    AltairSignedContributionAndProof: AltairSignedContributionAndProofSchema,
    AltairSyncCommittee: AltairSyncCommitteeSchema,
    AltairSyncCommitteeContribution: AltairSyncCommitteeContributionSchema,
    AltairSyncCommitteeSignature: AltairSyncCommitteeSignatureSchema,
    AltairSyncCommitteeSubscription: AltairSyncCommitteeSubscriptionSchema,
    AltairSyncDuty: AltairSyncDutySchema,
    AttestationsRewards: AttestationsRewardsSchema,
    AttesterDuty: AttesterDutySchema,
    BeaconCommitteeSelection: BeaconCommitteeSelectionSchema,
    BellatrixBeaconBlock: BellatrixBeaconBlockSchema,
    BellatrixBeaconState: BellatrixBeaconStateSchema,
    BellatrixBlindedBeaconBlock: BellatrixBlindedBeaconBlockSchema,
    BellatrixSignedBeaconBlock: BellatrixSignedBeaconBlockSchema,
    BellatrixSignedBlindedBeaconBlock: BellatrixSignedBlindedBeaconBlockSchema,
    Blob: BlobSchema,
    Blobs: BlobsSchema,
    BlockRewards: BlockRewardsSchema,
    BuilderResponse: BuilderResponseSchema,
    BuilderStatus: BuilderStatusSchema,
    CapellaBeaconBlock: CapellaBeaconBlockSchema,
    CapellaBeaconState: CapellaBeaconStateSchema,
    CapellaBlindedBeaconBlock: CapellaBlindedBeaconBlockSchema,
    CapellaLightClientBootstrap: CapellaLightClientBootstrapSchema,
    CapellaLightClientFinalityUpdate: CapellaLightClientFinalityUpdateSchema,
    CapellaLightClientOptimisticUpdate: CapellaLightClientOptimisticUpdateSchema,
    CapellaLightClientUpdate: CapellaLightClientUpdateSchema,
    CapellaSignedBLSToExecutionChange: CapellaSignedBLSToExecutionChangeSchema,
    CapellaSignedBeaconBlock: CapellaSignedBeaconBlockSchema,
    CapellaSignedBlindedBeaconBlock: CapellaSignedBlindedBeaconBlockSchema,
    CapellaWithdrawal: CapellaWithdrawalSchema,
    Checkpoint: CheckpointSchema,
    ClientVersionV1: ClientVersionV1Schema,
    Committee: CommitteeSchema,
    ConsensusVersion: ConsensusVersionSchema,
    DenebBeaconBlock: DenebBeaconBlockSchema,
    DenebBeaconState: DenebBeaconStateSchema,
    DenebBlindedBeaconBlock: DenebBlindedBeaconBlockSchema,
    DenebBlockContents: DenebBlockContentsSchema,
    DenebLightClientBootstrap: DenebLightClientBootstrapSchema,
    DenebLightClientFinalityUpdate: DenebLightClientFinalityUpdateSchema,
    DenebLightClientOptimisticUpdate: DenebLightClientOptimisticUpdateSchema,
    DenebLightClientUpdate: DenebLightClientUpdateSchema,
    DenebSignedBeaconBlock: DenebSignedBeaconBlockSchema,
    DenebSignedBlindedBeaconBlock: DenebSignedBlindedBeaconBlockSchema,
    DenebSignedBlockContents: DenebSignedBlockContentsSchema,
    DependentRoot: DependentRootSchema,
    ElectraAttestation: ElectraAttestationSchema,
    ElectraAttesterSlashing: ElectraAttesterSlashingSchema,
    ElectraBeaconState: ElectraBeaconStateSchema,
    ElectraBlindedBeaconBlock: ElectraBlindedBeaconBlockSchema,
    ElectraBlockContents: ElectraBlockContentsSchema,
    ElectraLightClientBootstrap: ElectraLightClientBootstrapSchema,
    ElectraLightClientFinalityUpdate: ElectraLightClientFinalityUpdateSchema,
    ElectraLightClientOptimisticUpdate: ElectraLightClientOptimisticUpdateSchema,
    ElectraLightClientUpdate: ElectraLightClientUpdateSchema,
    ElectraPendingConsolidation: ElectraPendingConsolidationSchema,
    ElectraPendingConsolidations: ElectraPendingConsolidationsSchema,
    ElectraPendingDeposit: ElectraPendingDepositSchema,
    ElectraPendingDeposits: ElectraPendingDepositsSchema,
    ElectraPendingPartialWithdrawal: ElectraPendingPartialWithdrawalSchema,
    ElectraPendingPartialWithdrawals: ElectraPendingPartialWithdrawalsSchema,
    ElectraSignedAggregateAndProof: ElectraSignedAggregateAndProofSchema,
    ElectraSignedBeaconBlock: ElectraSignedBeaconBlockSchema,
    ElectraSignedBlindedBeaconBlock: ElectraSignedBlindedBeaconBlockSchema,
    ElectraSignedBlockContents: ElectraSignedBlockContentsSchema,
    ElectraSingleAttestation: ElectraSingleAttestationSchema,
    ErrorMessage: ErrorMessageSchema,
    ExecutionAddress: ExecutionAddressSchema,
    ExecutionOptimistic: ExecutionOptimisticSchema,
    ExtraData: ExtraDataSchema,
    Finalized: FinalizedSchema,
    Fork: ForkSchema,
    ForkVersion: ForkVersionSchema,
    FuluBeaconState: FuluBeaconStateSchema,
    FuluBlockContents: FuluBlockContentsSchema,
    FuluDataColumnSidecars: FuluDataColumnSidecarsSchema,
    FuluSignedBlockContents: FuluSignedBlockContentsSchema,
    GenesisTime: GenesisTimeSchema,
    GloasAttestation: GloasAttestationSchema,
    GloasAttesterSlashing: GloasAttesterSlashingSchema,
    GloasBeaconBlock: GloasBeaconBlockSchema,
    GloasBeaconState: GloasBeaconStateSchema,
    GloasBlockContents: GloasBlockContentsSchema,
    GloasBuilder: GloasBuilderSchema,
    GloasBuilderConfig: GloasBuilderConfigSchema,
    GloasBuilderEntry: GloasBuilderEntrySchema,
    GloasBuilderPendingPayment: GloasBuilderPendingPaymentSchema,
    GloasBuilderPendingPayments: GloasBuilderPendingPaymentsSchema,
    GloasBuilderPendingWithdrawal: GloasBuilderPendingWithdrawalSchema,
    GloasBuilderPendingWithdrawals: GloasBuilderPendingWithdrawalsSchema,
    GloasBuilderPreferencesEntry: GloasBuilderPreferencesEntrySchema,
    GloasBuilderRequestAuth: GloasBuilderRequestAuthSchema,
    GloasDataColumnSidecars: GloasDataColumnSidecarsSchema,
    GloasExecutionPayload: GloasExecutionPayloadSchema,
    GloasExecutionPayloadBid: GloasExecutionPayloadBidSchema,
    GloasExecutionPayloadEnvelope: GloasExecutionPayloadEnvelopeSchema,
    GloasLightClientBootstrap: GloasLightClientBootstrapSchema,
    GloasLightClientFinalityUpdate: GloasLightClientFinalityUpdateSchema,
    GloasLightClientOptimisticUpdate: GloasLightClientOptimisticUpdateSchema,
    GloasLightClientUpdate: GloasLightClientUpdateSchema,
    GloasPayloadAttestation: GloasPayloadAttestationSchema,
    GloasPayloadAttestationData: GloasPayloadAttestationDataSchema,
    GloasPayloadAttestationMessage: GloasPayloadAttestationMessageSchema,
    GloasPayloadTimelinessCommittee: GloasPayloadTimelinessCommitteeSchema,
    GloasPendingConsolidations: GloasPendingConsolidationsSchema,
    GloasPendingDeposits: GloasPendingDepositsSchema,
    GloasPendingPartialWithdrawals: GloasPendingPartialWithdrawalsSchema,
    GloasProposerPreferences: GloasProposerPreferencesSchema,
    GloasSignedAggregateAndProof: GloasSignedAggregateAndProofSchema,
    GloasSignedBeaconBlock: GloasSignedBeaconBlockSchema,
    GloasSignedBuilderRequestAuth: GloasSignedBuilderRequestAuthSchema,
    GloasSignedExecutionPayloadBid: GloasSignedExecutionPayloadBidSchema,
    GloasSignedExecutionPayloadEnvelope: GloasSignedExecutionPayloadEnvelopeSchema,
    GloasSignedExecutionPayloadEnvelopeContents: GloasSignedExecutionPayloadEnvelopeContentsSchema,
    GloasSignedProposerPreferences: GloasSignedProposerPreferencesSchema,
    Graffiti: GraffitiSchema,
    IndexedErrorMessage: IndexedErrorMessageSchema,
    NetworkIdentity: NetworkIdentitySchema,
    Node: NodeSchema,
    NodeV2: NodeV2Schema,
    Peer: PeerSchema,
    PeerConnectionDirection: PeerConnectionDirectionSchema,
    PeerConnectionState: PeerConnectionStateSchema,
    PeerId: PeerIdSchema,
    Phase0Attestation: Phase0AttestationSchema,
    Phase0AttestationData: Phase0AttestationDataSchema,
    Phase0AttesterSlashing: Phase0AttesterSlashingSchema,
    Phase0BeaconBlock: Phase0BeaconBlockSchema,
    Phase0BeaconState: Phase0BeaconStateSchema,
    Phase0ProposerSlashing: Phase0ProposerSlashingSchema,
    Phase0SignedAggregateAndProof: Phase0SignedAggregateAndProofSchema,
    Phase0SignedBeaconBlock: Phase0SignedBeaconBlockSchema,
    Phase0SignedBeaconBlockHeader: Phase0SignedBeaconBlockHeaderSchema,
    Phase0SignedVoluntaryExit: Phase0SignedVoluntaryExitSchema,
    ProposerDuty: ProposerDutySchema,
    PtcDuty: PtcDutySchema,
    Root: RootSchema,
    Signature: SignatureSchema,
    SignedValidatorRegistration: SignedValidatorRegistrationSchema,
    SyncCommitteeRewards: SyncCommitteeRewardsSchema,
    SyncCommitteeSelection: SyncCommitteeSelectionSchema,
    Uint64: Uint64Schema,
    ValidatorBalanceResponse: ValidatorBalanceResponseSchema,
    ValidatorIdentityResponse: ValidatorIdentityResponseSchema,
    ValidatorResponse: ValidatorResponseSchema,
    ValidatorStatus: ValidatorStatusSchema,
    Version: VersionSchema,
  })
  .get('/eth/v1/beacon/genesis', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getGenesisResponse200,
      404: 'ErrorMessage',
      500: EthModel.getGenesisResponse500,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: "Retrieve details of the chain's genesis.",
      description: "Retrieve details of the chain's genesis which can be used to identify chain.",
      operationId: 'getGenesis',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/root', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateRootParams,
    response: {
      200: EthModel.getStateRootResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getStateRootResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get state SSZ HashTreeRoot',
      description:
        "Calculates HashTreeRoot for state with given 'stateId'. If stateId is root, same value will be returned.",
      operationId: 'getStateRoot',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/fork', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateForkParams,
    response: {
      200: EthModel.getStateForkResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getStateForkResponse500,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Get Fork object for requested state',
      description:
        "Returns [Fork](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object for state with given 'stateId'.",
      operationId: 'getStateFork',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/finality_checkpoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateFinalityCheckpointsParams,
    response: {
      200: EthModel.getStateFinalityCheckpointsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getStateFinalityCheckpointsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get state finality checkpoints',
      description:
        "Returns finality checkpoints for state with given 'stateId'.\nIn case finality is not yet achieved, checkpoint should return epoch 0 and ZERO_HASH as root.\n",
      operationId: 'getStateFinalityCheckpoints',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/validators', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateValidatorsParams,
    query: EthModel.getStateValidatorsQuery,
    response: {
      200: EthModel.getStateValidatorsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      414: 'ErrorMessage',
      500: EthModel.getStateValidatorsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get validators from state',
      description:
        'Returns filterable list of validators with their balance, status and index.\n\nInformation will be returned for all indices or public key that match known validators.  If an index or public key does not\nmatch any known validator, no information will be returned but this will not cause an error.  There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each validator, and can be used to confirm\nfor which inputs a response has been returned.\n',
      operationId: 'getStateValidators',
    },
  })
  .post('/eth/v1/beacon/states/:state_id/validators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.postStateValidatorsParams,
    body: EthModel.postStateValidatorsBody,
    response: {
      200: EthModel.postStateValidatorsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.postStateValidatorsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get validators from state',
      description:
        'Returns filterable list of validators with their balance, status and index.\n\nInformation will be returned for all indices or public key that match known validators.  If an index or public key does not\nmatch any known validator, no information will be returned but this will not cause an error.  There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each validator, and can be used to confirm\nfor which inputs a response has been returned.\n\nThe POST variant of this endpoint has the same semantics as the GET endpoint but passes\nthe lists of IDs and statuses via a POST body in order to enable larger requests.\n',
      operationId: 'postStateValidators',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/validators/:validator_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateValidatorParams,
    response: {
      200: EthModel.getStateValidatorResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getStateValidatorResponse500,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Get validator from state by id',
      description:
        'Returns validator specified by state and id or public key along with status and balance.',
      operationId: 'getStateValidator',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/validator_balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateValidatorBalancesParams,
    query: EthModel.getStateValidatorBalancesQuery,
    response: {
      200: EthModel.getStateValidatorBalancesResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getStateValidatorBalancesResponse406,
      414: 'ErrorMessage',
      500: EthModel.getStateValidatorBalancesResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get validator balances from state',
      description:
        'Returns filterable list of validators balances.\n\nBalances will be returned for all indices or public key that match known validators. If an index or public key does not\nmatch any known validator, no balance will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; the index is returned for each balance, and can be used to confirm for which inputs a\nresponse has been returned.\n\nDepending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
      operationId: 'getStateValidatorBalances',
    },
  })
  .post('/eth/v1/beacon/states/:state_id/validator_balances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.postStateValidatorBalancesParams,
    body: EthModel.postStateValidatorBalancesBody,
    response: {
      200: EthModel.postStateValidatorBalancesResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.postStateValidatorBalancesResponse406,
      500: EthModel.postStateValidatorBalancesResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get validator balances from state',
      description:
        'Returns filterable list of validators balances.\n\nBalances will be returned for all indices or public keys that match known validators. If an index or public key does not\nmatch any known validator, no balance will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; the index is returned for each balance, and can be used to confirm for which inputs a\nresponse has been returned.\n\nDepending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
      operationId: 'postStateValidatorBalances',
    },
  })
  .post('/eth/v1/beacon/states/:state_id/validator_identities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.postStateValidatorIdentitiesParams,
    body: EthModel.postStateValidatorIdentitiesBody,
    response: {
      200: EthModel.postStateValidatorIdentitiesResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.postStateValidatorIdentitiesResponse406,
      500: EthModel.postStateValidatorIdentitiesResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get validator identities from state',
      description:
        'Returns filterable list of validators identities.\n\nIdentities will be returned for all indices or public keys that match known validators. If an index or public key does not\nmatch any known validator, no identity will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering.\n\n Depending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
      operationId: 'postStateValidatorIdentities',
    },
  })
  .post('/eth/v1/beacon/states/:state_id/builders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateBuildersParams,
    body: EthModel.getStateBuildersBody,
    response: {
      200: EthModel.getStateBuildersResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getStateBuildersResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get builders from state',
      description:
        'Returns filterable list of builders with their status and index.\n\nInformation will be returned for all indices or public keys that match known builders. If an index or public key does not\nmatch any known builder, no information will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each builder, and can be used to confirm\nfor which inputs a response has been returned.\n\nReturns 400 if the requested state is prior to Gloas.\n',
      operationId: 'getStateBuilders',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/committees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getEpochCommitteesParams,
    query: EthModel.getEpochCommitteesQuery,
    response: {
      200: EthModel.getEpochCommitteesResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getEpochCommitteesResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get all committees for a state.',
      description: 'Retrieves the committees for the given state.',
      operationId: 'getEpochCommittees',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/sync_committees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getEpochSyncCommitteesParams,
    query: EthModel.getEpochSyncCommitteesQuery,
    response: {
      200: EthModel.getEpochSyncCommitteesResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getEpochSyncCommitteesResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get sync committees for a state.',
      description:
        'Retrieves the sync committee of the requested epoch for the given state, which is the current or the next sync committee of the state. Also returns the subcommittee assignments.',
      operationId: 'getEpochSyncCommittees',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/ptc', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStatePtcParams,
    query: EthModel.getStatePtcQuery,
    response: {
      200: EthModel.getStatePtcResponse200,
      400: 'ErrorMessage',
      404: EthModel.getStatePtcResponse404,
      406: EthModel.getStatePtcResponse406,
      500: EthModel.getStatePtcResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get the payload timeliness committee for a slot.',
      description:
        'Returns the [payload timeliness committee](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-get_ptc) for the requested slot from the state with the given `state_id`.\nShould return 400 if the state retrieved or the requested slot is prior to Gloas.\n',
      operationId: 'getStatePtc',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/randao', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateRandaoParams,
    query: EthModel.getStateRandaoQuery,
    response: {
      200: EthModel.getStateRandaoResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getStateRandaoResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get the RANDAO mix for some epoch in a specified state.',
      description:
        "Fetch the RANDAO mix for the requested epoch from the state identified by `state_id`.\n\nIf an epoch is not specified then the RANDAO mix for the state's current epoch will be returned.\n\nBy adjusting the `state_id` parameter you can query for any historic value of the RANDAO mix.\nOrdinarily states from the same epoch will mutate the RANDAO mix for that epoch as blocks are\napplied.\n",
      operationId: 'getStateRandao',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/pending_consolidations', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getPendingConsolidationsParams,
    response: {
      200: EthModel.getPendingConsolidationsResponse200,
      400: EthModel.getPendingConsolidationsResponse400,
      404: EthModel.getPendingConsolidationsResponse404,
      406: EthModel.getPendingConsolidationsResponse406,
      500: EthModel.getPendingConsolidationsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get State Pending Consolidations',
      description:
        "Returns pending consolidations for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
      operationId: 'getPendingConsolidations',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/pending_deposits', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getPendingDepositsParams,
    response: {
      200: EthModel.getPendingDepositsResponse200,
      400: EthModel.getPendingDepositsResponse400,
      404: EthModel.getPendingDepositsResponse404,
      406: EthModel.getPendingDepositsResponse406,
      500: EthModel.getPendingDepositsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get State Pending Deposits',
      description:
        "Returns pending deposits for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
      operationId: 'getPendingDeposits',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/pending_partial_withdrawals', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getPendingPartialWithdrawalsParams,
    response: {
      200: EthModel.getPendingPartialWithdrawalsResponse200,
      400: EthModel.getPendingPartialWithdrawalsResponse400,
      404: EthModel.getPendingPartialWithdrawalsResponse404,
      406: EthModel.getPendingPartialWithdrawalsResponse406,
      500: EthModel.getPendingPartialWithdrawalsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get State Pending Partial Withdrawals',
      description:
        "Returns pending partial withdrawals for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
      operationId: 'getPendingPartialWithdrawals',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/proposer_lookahead', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getProposerLookaheadParams,
    response: {
      200: EthModel.getProposerLookaheadResponse200,
      400: EthModel.getProposerLookaheadResponse400,
      404: EthModel.getProposerLookaheadResponse404,
      406: EthModel.getProposerLookaheadResponse406,
      500: EthModel.getProposerLookaheadResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get State Proposer Lookahead',
      description:
        'Returns [proposer lookahead](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/fulu/beacon-chain.md#new-proposerlookahead) for the state with the given `state_id`.\nShould return 400 if the state retrieved is prior to Fulu.\n',
      operationId: 'getProposerLookahead',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/builder_pending_withdrawals', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBuilderPendingWithdrawalsParams,
    response: {
      200: EthModel.getBuilderPendingWithdrawalsResponse200,
      400: EthModel.getBuilderPendingWithdrawalsResponse400,
      404: EthModel.getBuilderPendingWithdrawalsResponse404,
      406: EthModel.getBuilderPendingWithdrawalsResponse406,
      500: EthModel.getBuilderPendingWithdrawalsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get State Builder Pending Withdrawals',
      description:
        "Returns pending builder withdrawals for state with given 'stateId'. Should return 400 if the state retrieved is prior to Gloas.\n",
      operationId: 'getBuilderPendingWithdrawals',
    },
  })
  .get('/eth/v1/beacon/states/:state_id/builder_pending_payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBuilderPendingPaymentsParams,
    response: {
      200: EthModel.getBuilderPendingPaymentsResponse200,
      400: EthModel.getBuilderPendingPaymentsResponse400,
      404: EthModel.getBuilderPendingPaymentsResponse404,
      406: EthModel.getBuilderPendingPaymentsResponse406,
      500: EthModel.getBuilderPendingPaymentsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get State Builder Pending Payments',
      description:
        "Returns pending builder payments for state with given 'stateId'. Should return 400 if the state retrieved is prior to Gloas.\n",
      operationId: 'getBuilderPendingPayments',
    },
  })
  .get('/eth/v1/beacon/headers', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getBlockHeadersQuery,
    response: {
      200: EthModel.getBlockHeadersResponse200,
      400: 'ErrorMessage',
      500: EthModel.getBlockHeadersResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get block headers',
      description:
        'Retrieves block headers matching given query. By default it will fetch current head slot blocks.',
      operationId: 'getBlockHeaders',
    },
  })
  .get('/eth/v1/beacon/headers/:block_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBlockHeaderParams,
    response: {
      200: EthModel.getBlockHeaderResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getBlockHeaderResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get block header',
      description: 'Retrieves block header for given block id.',
      operationId: 'getBlockHeader',
    },
  })
  .post('/eth/v2/beacon/blinded_blocks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: EthModel.publishBlindedBlockV2Query,
    headers: EthModel.publishBlindedBlockV2Headers,
    body: EthModel.publishBlindedBlockV2Body,
    response: {
      200: t.Void(),
      202: t.Void(),
      400: 'ErrorMessage',
      415: EthModel.publishBlindedBlockV2Response415,
      500: EthModel.publishBlindedBlockV2Response500,
      503: EthModel.publishBlindedBlockV2Response503,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Publish a signed block.',
      description:
        'Instructs the beacon node to use the components of the `SignedBlindedBeaconBlock` to construct and publish a \n`SignedBeaconBlock` by swapping out the `transactions_root` for the corresponding full list of `transactions`.\nThe beacon node should broadcast a newly constructed `SignedBeaconBlock` to the beacon network,\nto be included in the beacon chain. The beacon node is not required to validate the signed\n`BeaconBlock`, and a successful response (20X) only indicates that the broadcast has been\nsuccessful. The beacon node is expected to integrate the new block into its state, and\ntherefore validate the block internally, however blocks which fail the validation are still\nbroadcast but a different status code is returned (202). Before Bellatrix, this endpoint will accept \na `SignedBeaconBlock`. The broadcast behaviour may be adjusted via the `broadcast_validation`\nquery parameter.\n\nThis endpoint only supports forks through Fulu. Gloas blocks do not have a blinded form and\nMUST be published through `POST /eth/v2/beacon/blocks`.\n',
      operationId: 'publishBlindedBlockV2',
    },
  })
  .post('/eth/v2/beacon/blocks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: EthModel.publishBlockV2Query,
    headers: EthModel.publishBlockV2Headers,
    body: EthModel.publishBlockV2Body,
    response: {
      200: t.Void(),
      202: t.Void(),
      400: 'ErrorMessage',
      415: EthModel.publishBlockV2Response415,
      500: EthModel.publishBlockV2Response500,
      503: EthModel.publishBlockV2Response503,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Publish a signed block.',
      description:
        'Instructs the beacon node to broadcast a newly signed beacon block to the beacon network,\nto be included in the beacon chain. A success response (20x) indicates that the block\npassed gossip validation and was successfully broadcast onto the network.\nThe beacon node is also expected to integrate the block into the state, but may broadcast it\nbefore doing so, so as to aid timely delivery of the block. Should the block fail full\nvalidation, a separate success response code (202) is used to indicate that the block was\nsuccessfully broadcast but failed integration. For Deneb/Electra/Fulu, this additionally instructs\nthe beacon node to broadcast all given blobs. For Gloas and later, blobs are broadcast as part\nof the `ExecutionPayloadEnvelope` and are not submitted with the block. The broadcast behaviour\nmay be adjusted via the `broadcast_validation` query parameter.\n',
      operationId: 'publishBlockV2',
    },
  })
  .post('/eth/v1/beacon/execution_payload_bids', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EthModel.publishExecutionPayloadBidHeaders,
    body: 'GloasSignedExecutionPayloadBid',
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      415: EthModel.publishExecutionPayloadBidResponse415,
      500: EthModel.publishExecutionPayloadBidResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Publish signed execution payload bid',
      description:
        'Instructs the beacon node to broadcast a signed execution payload bid to the network,\nto be gossiped for potential inclusion in block building. The beacon node SHOULD run gossip\nvalidation on the bid before broadcasting it, but MAY skip validation for bids submitted by a\nlocally configured builder to reduce publishing latency. A success response (20x) indicates\nthat the bid was successfully broadcast onto the network.\n',
      operationId: 'publishExecutionPayloadBid',
    },
  })
  .post('/eth/v1/beacon/execution_payload_envelopes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: EthModel.publishExecutionPayloadEnvelopeQuery,
    headers: EthModel.publishExecutionPayloadEnvelopeHeaders,
    body: EthModel.publishExecutionPayloadEnvelopeBody,
    response: {
      200: t.Void(),
      202: t.Void(),
      400: 'ErrorMessage',
      415: EthModel.publishExecutionPayloadEnvelopeResponse415,
      500: EthModel.publishExecutionPayloadEnvelopeResponse500,
      503: EthModel.publishExecutionPayloadEnvelopeResponse503,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Publish signed execution payload envelope',
      description:
        'Instructs the beacon node to broadcast a signed execution payload envelope to the network,\nto be gossiped for payload validation. A success response (20x) indicates\nthat the envelope passed gossip validation and was successfully broadcast onto the network.\nThe beacon node is also expected to integrate the envelope into the state, but may broadcast it\nbefore doing so, so as to aid timely delivery of the envelope. Should the envelope fail full\nvalidation, a separate success response code (202) is used to indicate that the envelope was\nsuccessfully broadcast but failed integration. The broadcast behaviour may be adjusted via\nthe `broadcast_validation` query parameter.\n\nThe request body can be either form, distinguished by the `Eth-Blob-Data-Included`\nheader:\n- A `SignedExecutionPayloadEnvelopeContents` object (header `true`) containing the signed\n  envelope along with blobs and KZG proofs. This is used in stateless operation (multi-BN\n  setups, distributed validators, failover) where the receiving beacon node does not have\n  the blobs cached.\n- A `SignedExecutionPayloadEnvelope` object (header `false`) containing only the signed\n  envelope. This is used in stateful operation where the beacon node has the blobs and\n  KZG proofs cached from block production and attaches them before broadcasting.\n',
      operationId: 'publishExecutionPayloadEnvelope',
    },
  })
  .get('/eth/v1/beacon/execution_payload_envelopes/:block_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getSignedExecutionPayloadEnvelopeParams,
    response: {
      200: EthModel.getSignedExecutionPayloadEnvelopeResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getSignedExecutionPayloadEnvelopeResponse406,
      500: EthModel.getSignedExecutionPayloadEnvelopeResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get signed execution payload envelope',
      description:
        'Retrieves signed execution payload envelope for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n',
      operationId: 'getSignedExecutionPayloadEnvelope',
    },
  })
  .get('/eth/v1/beacon/proposer_preferences', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getProposerPreferencesQuery,
    response: {
      200: EthModel.getProposerPreferencesResponse200,
      400: 'ErrorMessage',
      500: EthModel.getProposerPreferencesResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get signed proposer preferences',
      description:
        'Retrieves signed proposer preferences known by the node for upcoming proposal slots.\n\nSigned proposer preferences are only broadcast once per proposal slot and dependent root.\nThis allows builders to retrieve the ones that were broadcast before they subscribed to the\n`proposer_preferences` event.\n',
      operationId: 'getProposerPreferences',
    },
  })
  .get('/eth/v2/beacon/blocks/:block_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBlockV2Params,
    response: {
      200: EthModel.getBlockV2Response200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getBlockV2Response406,
      500: EthModel.getBlockV2Response500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get block',
      description:
        'Retrieves block details for given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ\n',
      operationId: 'getBlockV2',
    },
  })
  .get('/eth/v1/beacon/blocks/:block_id/root', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBlockRootParams,
    response: {
      200: EthModel.getBlockRootResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getBlockRootResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get block root',
      description: 'Retrieves hashTreeRoot of BeaconBlock/BeaconBlockHeader',
      operationId: 'getBlockRoot',
    },
  })
  .get('/eth/v2/beacon/blocks/:block_id/attestations', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBlockAttestationsV2Params,
    response: {
      200: EthModel.getBlockAttestationsV2Response200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getBlockAttestationsV2Response500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get block attestations',
      description: 'Retrieves attestation included in requested block.',
      operationId: 'getBlockAttestationsV2',
    },
  })
  .get('/eth/v1/beacon/blobs/:block_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBlobsParams,
    query: EthModel.getBlobsQuery,
    response: {
      200: EthModel.getBlobsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getBlobsResponse406,
      500: EthModel.getBlobsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get blobs',
      description:
        'Retrieves blobs for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n\nIf the `versioned_hashes` parameter is specified, only the blobs for the specified versioned hashes will be returned.\nThe response contains one blob for each requested versioned hash that matches a KZG commitment in the block, also\nwhen the block contains that commitment at more than one index. Blobs are returned as an ordered list matching the\norder of the first occurrence of their corresponding KZG commitments in the block.\n\nAfter the Fulu fork, only supernodes (which custody all data columns) are required to return blobs. Clients may implement\nblob reconstruction logic for non-super nodes.\n',
      operationId: 'getBlobs',
    },
  })
  .get('/eth/v1/debug/beacon/data_column_sidecars/:block_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.getDebugDataColumnSidecarsParams,
    query: EthModel.getDebugDataColumnSidecarsQuery,
    response: {
      200: EthModel.getDebugDataColumnSidecarsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getDebugDataColumnSidecarsResponse406,
      500: EthModel.getDebugDataColumnSidecarsResponse500,
    },
    detail: {
      tags: ['Debug'],
      summary: 'Get data column sidecars',
      description:
        'Retrieves data column sidecars for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n\nIf the `indices` parameter is specified, only the data column sidecars with the specified indices will be returned. There are no guarantees\nfor the returned data column sidecars in terms of ordering.\n',
      operationId: 'getDebugDataColumnSidecars',
    },
  })
  .post('/eth/v1/beacon/rewards/sync_committee/:block_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.getSyncCommitteeRewardsParams,
    body: EthModel.getSyncCommitteeRewardsBody,
    response: {
      200: EthModel.getSyncCommitteeRewardsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getSyncCommitteeRewardsResponse500,
    },
    detail: {
      tags: ['Beacon', 'Rewards'],
      summary: 'Get sync committee rewards',
      description:
        'Retrieves rewards info for sync committee members specified by array of public keys or validator index. If no array is provided, return reward info for every committee member.',
      operationId: 'getSyncCommitteeRewards',
    },
  })
  .get('/eth/v1/beacon/rewards/blocks/:block_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBlockRewardsParams,
    response: {
      200: EthModel.getBlockRewardsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getBlockRewardsResponse500,
    },
    detail: {
      tags: ['Beacon', 'Rewards'],
      summary: 'Get block rewards',
      description:
        'Retrieve block reward info for a single block. The rewards value is the sum\nof values of the proposer rewards from attestations, sync committees and\nslashings included in the proposal.\n',
      operationId: 'getBlockRewards',
    },
  })
  .post('/eth/v1/beacon/rewards/attestations/:epoch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.getAttestationsRewardsParams,
    body: EthModel.getAttestationsRewardsBody,
    response: {
      200: EthModel.getAttestationsRewardsResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getAttestationsRewardsResponse500,
    },
    detail: {
      tags: ['Beacon', 'Rewards'],
      summary: 'Get attestations rewards',
      description:
        'Retrieve attestation reward info for validators specified by array of public keys or validator index. If no array is provided, return reward info for every validator.',
      operationId: 'getAttestationsRewards',
    },
  })
  .get('/eth/v1/beacon/blinded_blocks/:block_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getBlindedBlockParams,
    response: {
      200: EthModel.getBlindedBlockResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getBlindedBlockResponse406,
      500: EthModel.getBlindedBlockResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get blinded block',
      description:
        'Retrieves blinded block for given block ID.\nDepending on `Accept` header it can be returned either as JSON or as bytes serialized by SSZ.\n\nThis endpoint only supports forks through Fulu. Gloas blocks do not have a blinded form.\nUse `GET /eth/v2/beacon/blocks/{block_id}` instead.\n',
      operationId: 'getBlindedBlock',
    },
  })
  .get('/eth/v1/beacon/light_client/bootstrap/:block_root', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getLightClientBootstrapParams,
    response: {
      200: EthModel.getLightClientBootstrapResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getLightClientBootstrapResponse406,
      500: EthModel.getLightClientBootstrapResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get `LightClientBootstrap` structure for a requested block root',
      description:
        "Requests the [`LightClientBootstrap`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientbootstrap) structure corresponding to a given post-Altair beacon block root.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_bootstrap`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_bootstrap). To fulfill a request, the requested block's post state needs to be known.\n",
      operationId: 'getLightClientBootstrap',
    },
  })
  .get('/eth/v1/beacon/light_client/updates', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getLightClientUpdatesByRangeQuery,
    response: {
      200: EthModel.getLightClientUpdatesByRangeResponse200,
      400: 'ErrorMessage',
      406: EthModel.getLightClientUpdatesByRangeResponse406,
      500: EthModel.getLightClientUpdatesByRangeResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get `LightClientUpdate` instances in a requested sync committee period range',
      description:
        'Requests the [`LightClientUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientupdate) instances in the sync committee period range `[start_period, start_period + count)`, leading up to the current head sync committee period as selected by fork choice.\nDepending on the `Accept` header they can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_update). They MUST respond with at least the earliest known result within the requested range, and MUST send results in consecutive order (by period). The response MUST NOT contain more than [`min(MAX_REQUEST_LIGHT_CLIENT_UPDATES, count)`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/p2p-interface.md#configuration) results.\n',
      operationId: 'getLightClientUpdatesByRange',
    },
  })
  .get('/eth/v1/beacon/light_client/finality_update', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getLightClientFinalityUpdateResponse200,
      404: 'ErrorMessage',
      406: EthModel.getLightClientFinalityUpdateResponse406,
      500: EthModel.getLightClientFinalityUpdateResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get the latest known `LightClientFinalityUpdate`',
      description:
        'Requests the latest [`LightClientFinalityUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientfinalityupdate) known by the server.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_finality_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_finality_update).\n',
      operationId: 'getLightClientFinalityUpdate',
    },
  })
  .get('/eth/v1/beacon/light_client/optimistic_update', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getLightClientOptimisticUpdateResponse200,
      404: 'ErrorMessage',
      406: EthModel.getLightClientOptimisticUpdateResponse406,
      500: EthModel.getLightClientOptimisticUpdateResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get the latest known `LightClientOptimisticUpdate`',
      description:
        'Requests the latest [`LightClientOptimisticUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientoptimisticupdate) known by the server.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_optimistic_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_optimistic_update).\n',
      operationId: 'getLightClientOptimisticUpdate',
    },
  })
  .get('/eth/v2/beacon/pool/attestations', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getPoolAttestationsV2Query,
    response: {
      200: EthModel.getPoolAttestationsV2Response200,
      400: 'ErrorMessage',
      500: EthModel.getPoolAttestationsV2Response500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get attestations from operations pool',
      description:
        'Retrieves attestations known by the node but not necessarily incorporated into any block',
      operationId: 'getPoolAttestationsV2',
    },
  })
  .post('/eth/v2/beacon/pool/attestations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EthModel.submitPoolAttestationsV2Headers,
    body: EthModel.submitPoolAttestationsV2Body,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      415: EthModel.submitPoolAttestationsV2Response415,
      500: EthModel.submitPoolAttestationsV2Response500,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Submit Attestation objects to node',
      description:
        'Submits attestations to the node. Each attestation in the request body is processed individually.\n\nIf an attestation is validated successfully, the node MUST publish that attestation on the appropriate subnet.\n\nIf one or more attestations fail validation, the node MUST return a 400 error with details of which attestations have failed, and why.\n\nPrior to the Electra hard fork, this endpoint MUST be sent Attestation objects only.  At and after the Electra hard fork, this endpoint MUST be sent SingleAttestation objects only.\n',
      operationId: 'submitPoolAttestationsV2',
    },
  })
  .get('/eth/v1/beacon/pool/payload_attestations', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getPoolPayloadAttestationsQuery,
    response: {
      200: EthModel.getPoolPayloadAttestationsResponse200,
      400: 'ErrorMessage',
      500: EthModel.getPoolPayloadAttestationsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get payload attestations from operations pool',
      description:
        'Retrieves payload attestations known by the node but not necessarily incorporated into any block',
      operationId: 'getPoolPayloadAttestations',
    },
  })
  .post('/eth/v1/beacon/pool/payload_attestations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EthModel.submitPayloadAttestationMessagesHeaders,
    body: EthModel.submitPayloadAttestationMessagesBody,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      415: EthModel.submitPayloadAttestationMessagesResponse415,
      500: EthModel.submitPayloadAttestationMessagesResponse500,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Submit payload attestation messages',
      description:
        'Submits payload attestation messages to the beacon node.\n\nThe beacon node will validate each payload attestation message according to the gossip validation rules\nand, if valid, store it in the pool and broadcast it globally to the network.\n\nA success response indicates that the payload attestation message passed validation and was\nsuccessfully stored and broadcast.\n\nIf one or more payload attestation messages fail validation, the node MUST return a 400 error with details of which messages have failed, and why.\n',
      operationId: 'submitPayloadAttestationMessages',
    },
  })
  .get('/eth/v2/beacon/pool/attester_slashings', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getPoolAttesterSlashingsV2Response200,
      500: EthModel.getPoolAttesterSlashingsV2Response500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get attester slashings from operations pool',
      description:
        'Retrieves attester slashings known by the node but not necessarily incorporated into any block',
      operationId: 'getPoolAttesterSlashingsV2',
    },
  })
  .post('/eth/v2/beacon/pool/attester_slashings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EthModel.submitPoolAttesterSlashingsV2Headers,
    body: EthModel.submitPoolAttesterSlashingsV2Body,
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      500: EthModel.submitPoolAttesterSlashingsV2Response500,
    },
    detail: {
      tags: ['Beacon'],
      summary: "Submit AttesterSlashing object to node's pool",
      description:
        "Submits AttesterSlashing object to node's pool. Upon successful validation the node MUST broadcast it to network.",
      operationId: 'submitPoolAttesterSlashingsV2',
    },
  })
  .get('/eth/v1/beacon/pool/proposer_slashings', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getPoolProposerSlashingsResponse200,
      500: EthModel.getPoolProposerSlashingsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get ProposerSlashings from operations pool',
      description:
        'Retrieves proposer slashings known by the node but not necessarily incorporated into any block',
      operationId: 'getPoolProposerSlashings',
    },
  })
  .post('/eth/v1/beacon/pool/proposer_slashings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Phase0ProposerSlashing',
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      500: EthModel.submitPoolProposerSlashingsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: "Submit ProposerSlashing object to node's pool",
      description:
        "Submits ProposerSlashing object to node's pool and if passes validation  node MUST broadcast it to network.",
      operationId: 'submitPoolProposerSlashings',
    },
  })
  .post('/eth/v1/beacon/pool/sync_committees', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.submitPoolSyncCommitteeSignaturesBody,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      500: EthModel.submitPoolSyncCommitteeSignaturesResponse500,
    },
    detail: {
      tags: ['Beacon', 'ValidatorRequiredApi'],
      summary: 'Submit sync committee signatures to node',
      description:
        'Submits sync committee signature objects to the node.\n\nSync committee signatures are not present in phase0, but are required for Altair networks.\n\nIf a sync committee signature is validated successfully the node MUST publish that sync committee signature on all applicable subnets.\n\nIf one or more sync committee signatures fail validation the node MUST return a 400 error with details of which sync committee signatures have failed, and why.\n',
      operationId: 'submitPoolSyncCommitteeSignatures',
    },
  })
  .get('/eth/v1/beacon/pool/voluntary_exits', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getPoolVoluntaryExitsResponse200,
      500: EthModel.getPoolVoluntaryExitsResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get SignedVoluntaryExit from operations pool',
      description:
        'Retrieves voluntary exits known by the node but not necessarily incorporated into any block',
      operationId: 'getPoolVoluntaryExits',
    },
  })
  .post('/eth/v1/beacon/pool/voluntary_exits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Phase0SignedVoluntaryExit',
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      500: EthModel.submitPoolVoluntaryExitResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: "Submit SignedVoluntaryExit object to node's pool",
      description:
        "Submits SignedVoluntaryExit object to node's pool and if passes validation node MUST broadcast it to network.",
      operationId: 'submitPoolVoluntaryExit',
    },
  })
  .get('/eth/v1/beacon/pool/bls_to_execution_changes', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getPoolBLSToExecutionChangesResponse200,
      500: EthModel.getPoolBLSToExecutionChangesResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: 'Get SignedBLSToExecutionChange from operations pool',
      description:
        'Retrieves BLS to execution changes known by the node but not necessarily incorporated into any block',
      operationId: 'getPoolBLSToExecutionChanges',
    },
  })
  .post('/eth/v1/beacon/pool/bls_to_execution_changes', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.submitPoolBLSToExecutionChangeBody,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      500: EthModel.submitPoolBLSToExecutionChangeResponse500,
    },
    detail: {
      tags: ['Beacon'],
      summary: "Submit SignedBLSToExecutionChange object to node's pool",
      description:
        "Submits a list of SignedBLSToExecutionChange objects to node's pool. Any that pass validation MUST be broadcast to the network.",
      operationId: 'submitPoolBLSToExecutionChange',
    },
  })
  .get('/eth/v2/debug/beacon/states/:state_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getStateV2Params,
    response: {
      200: EthModel.getStateV2Response200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      406: EthModel.getStateV2Response406,
      500: EthModel.getStateV2Response500,
    },
    detail: {
      tags: ['Debug'],
      summary: 'Get full BeaconState object',
      description:
        'Returns full BeaconState object for given stateId.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ\n',
      operationId: 'getStateV2',
    },
  })
  .get('/eth/v2/debug/beacon/heads', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getDebugChainHeadsV2Response200,
      500: EthModel.getDebugChainHeadsV2Response500,
    },
    detail: {
      tags: ['Debug'],
      summary: 'Get fork choice leaves',
      description:
        'Retrieves all possible chain heads (leaves of fork choice tree).\n\nFrom Gloas onwards, a leaf is a `(root, payload_status)` node, so a block can be returned twice,\nonce as its `empty` and once as its `full` node. `payload_status` is optional for compatibility\nwith existing implementations, but beacon nodes should include it. If present, it must be `full`\nfor pre-Gloas leaves.\n',
      operationId: 'getDebugChainHeadsV2',
    },
  })
  .get('/eth/v1/debug/fork_choice', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getDebugForkChoiceResponse200,
      500: EthModel.getDebugForkChoiceResponse500,
    },
    detail: {
      tags: ['Debug'],
      summary: 'Get fork choice array',
      description:
        'Retrieves all current fork choice context.\n\nUse `GET /eth/v2/debug/fork_choice` for Gloas and later forks.\n',
      operationId: 'getDebugForkChoice',
    },
  })
  .get('/eth/v2/debug/fork_choice', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getDebugForkChoiceV2Response200,
      500: EthModel.getDebugForkChoiceV2Response500,
    },
    detail: {
      tags: ['Debug'],
      summary: 'Get fork choice array',
      description:
        'Retrieves all current fork choice context, with one node per `(block_root, payload_status)` pair.\nParent links follow the [fork choice tree](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/fork-choice.md#modified-get_node_children).\nEach pre-Gloas block has a single `full` node.\n\nPayload Timeliness Committee (PTC) counts are per committee position, including repeated validator\nindices, and are the same for all nodes of a block. They are zero for pre-Gloas blocks.\n',
      operationId: 'getDebugForkChoiceV2',
    },
  })
  .get('/eth/v1/node/identity', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getNetworkIdentityResponse200,
      500: EthModel.getNetworkIdentityResponse500,
    },
    detail: {
      tags: ['Node'],
      summary: 'Get node network identity',
      description: "Retrieves data about the node's network presence",
      operationId: 'getNetworkIdentity',
    },
  })
  .get('/eth/v1/node/peers', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getPeersQuery,
    response: { 200: EthModel.getPeersResponse200, 500: EthModel.getPeersResponse500 },
    detail: {
      tags: ['Node'],
      summary: 'Get node network peers',
      description:
        "Retrieves data about the node's network peers. By default this returns all peers. Multiple query params are combined using AND conditions",
      operationId: 'getPeers',
    },
  })
  .get('/eth/v1/node/peers/:peer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getPeerParams,
    response: {
      200: EthModel.getPeerResponse200,
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      500: EthModel.getPeerResponse500,
    },
    detail: {
      tags: ['Node'],
      summary: 'Get peer',
      description: 'Retrieves data about the given peer',
      operationId: 'getPeer',
    },
  })
  .get('/eth/v1/node/peer_count', () => { throw new Error('Not implemented') }, {
    response: { 200: EthModel.getPeerCountResponse200, 500: EthModel.getPeerCountResponse500 },
    detail: {
      tags: ['Node'],
      summary: 'Get peer count',
      description: 'Retrieves number of known peers.',
      operationId: 'getPeerCount',
    },
  })
  .get('/eth/v1/node/version', () => { throw new Error('Not implemented') }, {
    response: { 200: EthModel.getNodeVersionResponse200, 500: EthModel.getNodeVersionResponse500 },
    detail: {
      tags: ['Node'],
      summary: 'Get version string of the running beacon node.',
      description:
        'Requests that the beacon node identify information about its implementation in a format similar to a  [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3) field.',
      operationId: 'getNodeVersion',
    },
  })
  .get('/eth/v2/node/version', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getNodeVersionV2Response200,
      500: EthModel.getNodeVersionV2Response500,
    },
    detail: {
      tags: ['Node'],
      summary: 'Get version information for the beacon node and execution client.',
      description:
        'Retrieves structured information about the version of the beacon node\nand its attached execution client in the same format as used on the\n[Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).\n\nVersion information about the execution client may not be available\nat all times and is therefore optional.\n\nIf the beacon node receives multiple values from `engine_getClientVersionV1`, the\nfirst value should be returned on this endpoint.\n',
      operationId: 'getNodeVersionV2',
    },
  })
  .get('/eth/v1/node/syncing', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getSyncingStatusResponse200,
      500: EthModel.getSyncingStatusResponse500,
    },
    detail: {
      tags: ['Node', 'ValidatorRequiredApi'],
      summary: 'Get node syncing status',
      description:
        "Requests the beacon node to describe if it's currently syncing or not, and if it is, what block it is up to.",
      operationId: 'getSyncingStatus',
    },
  })
  .get('/eth/v1/node/health', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getHealthQuery,
    response: { 200: t.Void(), 206: t.Void(), 400: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Node'],
      summary: 'Get health check',
      description: 'Returns node health status in http status codes. Useful for load balancers.',
      operationId: 'getHealth',
    },
  })
  .get('/eth/v1/config/fork_schedule', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getForkScheduleResponse200,
      500: EthModel.getForkScheduleResponse500,
    },
    detail: {
      tags: ['Config'],
      summary: 'Get scheduled upcoming forks.',
      description: 'Retrieve all forks, past present and future, of which this node is aware.',
      operationId: 'getForkSchedule',
    },
  })
  .get('/eth/v1/config/spec', () => { throw new Error('Not implemented') }, {
    response: { 200: EthModel.getSpecResponse200, 500: EthModel.getSpecResponse500 },
    detail: {
      tags: ['Config', 'ValidatorRequiredApi'],
      summary: 'Get spec params.',
      description:
        'Retrieve specification configuration used on this node.  The configuration should include:\n  - Constants for all hard forks known by the beacon node, for example the [phase 0](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#constants) and [altair](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#constants) values\n  - Presets for all hard forks supplied to the beacon node, for example the [phase 0](https://github.com/ethereum/consensus-specs/blob/v1.3.0/presets/mainnet/phase0.yaml) and [altair](https://github.com/ethereum/consensus-specs/blob/v1.3.0/presets/mainnet/altair.yaml) values\n  - Configuration for the beacon node, for example the [mainnet](https://github.com/ethereum/consensus-specs/blob/v1.3.0/configs/mainnet.yaml) values\n\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n  - array values are returned as a JSON array\n',
      operationId: 'getSpec',
    },
  })
  .get('/eth/v1/config/deposit_contract', () => { throw new Error('Not implemented') }, {
    response: {
      200: EthModel.getDepositContractResponse200,
      500: EthModel.getDepositContractResponse500,
    },
    detail: {
      tags: ['Config'],
      summary: 'Get deposit contract address.',
      description: 'Retrieve Eth1 deposit contract address and chain ID.',
      operationId: 'getDepositContract',
    },
  })
  .post('/eth/v1/validator/duties/attester/:epoch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.getAttesterDutiesParams,
    body: EthModel.getAttesterDutiesBody,
    response: {
      200: EthModel.getAttesterDutiesResponse200,
      400: 'ErrorMessage',
      500: EthModel.getAttesterDutiesResponse500,
      503: EthModel.getAttesterDutiesResponse503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get attester duties',
      description:
        'Requests the beacon node to provide a set of attestation duties, which should be performed by validators, for a particular epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization (of > MIN_SEED_LOOKAHEAD epochs) could occur, resulting in a change of duties. For full safety, you should monitor head_v2 events and confirm the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.',
      operationId: 'getAttesterDuties',
    },
  })
  .get('/eth/v1/validator/duties/proposer/:epoch', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getProposerDutiesParams,
    response: {
      200: EthModel.getProposerDutiesResponse200,
      400: 'ErrorMessage',
      500: EthModel.getProposerDutiesResponse500,
      503: EthModel.getProposerDutiesResponse503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get block proposers duties',
      description:
        'Request beacon node to provide all validators that are scheduled to propose a block in the given epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization could occur that results in a change of duties. For full safety, you should monitor head events and confirm the dependent root in this response matches:\n- event.current_duty_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.block otherwise\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch) - 1)` or the genesis block root in the case of underflow.',
      operationId: 'getProposerDuties',
    },
  })
  .get('/eth/v2/validator/duties/proposer/:epoch', ({ params }) => { throw new Error('Not implemented') }, {
    params: EthModel.getProposerDutiesV2Params,
    response: {
      200: EthModel.getProposerDutiesV2Response200,
      400: 'ErrorMessage',
      500: EthModel.getProposerDutiesV2Response500,
      503: EthModel.getProposerDutiesV2Response503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get block proposers duties',
      description:
        'Request beacon node to provide all validators that are scheduled to propose a block in the given epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization could occur that results in a change of duties. For full safety, you should monitor head_v2 events and confirm the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.',
      operationId: 'getProposerDutiesV2',
    },
  })
  .post('/eth/v1/validator/duties/sync/:epoch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.getSyncCommitteeDutiesParams,
    body: EthModel.getSyncCommitteeDutiesBody,
    response: {
      200: EthModel.getSyncCommitteeDutiesResponse200,
      400: 'ErrorMessage',
      500: EthModel.getSyncCommitteeDutiesResponse500,
      503: EthModel.getSyncCommitteeDutiesResponse503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get sync committee duties',
      description:
        'Requests the beacon node to provide a set of sync committee duties for a particular epoch.',
      operationId: 'getSyncCommitteeDuties',
    },
  })
  .post('/eth/v1/validator/duties/ptc/:epoch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.getPtcDutiesParams,
    body: EthModel.getPtcDutiesBody,
    response: {
      200: EthModel.getPtcDutiesResponse200,
      400: 'ErrorMessage',
      500: EthModel.getPtcDutiesResponse500,
      503: EthModel.getPtcDutiesResponse503,
    },
    detail: {
      tags: ['Validator', 'ValidatorRequiredApi'],
      summary: 'Get PTC duties',
      description:
        'Requests the beacon node to provide a set of Payload Timeliness Committee (PTC) duties, which should be performed by validators, for a particular epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization (of > MIN_SEED_LOOKAHEAD epochs) could occur, resulting in a change of duties. For full safety, you should monitor head_v2 events and confirm that, for `epoch > GLOAS_FORK_EPOCH`, the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nFor `epoch > GLOAS_FORK_EPOCH`, the dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.\n\nThe PTC of `GLOAS_FORK_EPOCH` is computed at the fork from effective balances that are updated at the end of the previous epoch, so its duties can change until the last slot before the fork. For `epoch == GLOAS_FORK_EPOCH`, the dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch) - 1)` or the genesis block root in the case of underflow, and matches event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`. Duties for this epoch are not available before the fork.',
      operationId: 'getPtcDuties',
    },
  })
  .get('/eth/v3/validator/blocks/:slot', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EthModel.produceBlockV3Params,
    query: EthModel.produceBlockV3Query,
    response: {
      200: EthModel.produceBlockV3Response200,
      400: 'ErrorMessage',
      406: EthModel.produceBlockV3Response406,
      500: EthModel.produceBlockV3Response500,
      503: EthModel.produceBlockV3Response503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Produce a new block, without signature.',
      description:
        'Requests a beacon node to produce a valid block, which can then be signed by a validator. The\nreturned block may be blinded or unblinded, depending on the current state of the network as\ndecided by the execution and beacon nodes.\n\nThe beacon node must return an unblinded block if it obtains the execution payload from its\npaired execution node. It must only return a blinded block if it obtains the execution payload\nheader from an MEV relay.\n\nMetadata in the response indicates the type of block produced.\n\nThis endpoint only supports forks through Fulu. Use `POST /eth/v4/validator/blocks/{slot}`\nfor Gloas and later forks.\n',
      operationId: 'produceBlockV3',
    },
  })
  .post('/eth/v4/validator/blocks/:slot', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.produceBlockV4Params,
    query: EthModel.produceBlockV4Query,
    headers: EthModel.produceBlockV4Headers,
    body: 'GloasBuilderConfig',
    response: {
      200: EthModel.produceBlockV4Response200,
      400: 'ErrorMessage',
      406: EthModel.produceBlockV4Response406,
      415: EthModel.produceBlockV4Response415,
      500: EthModel.produceBlockV4Response500,
      503: EthModel.produceBlockV4Response503,
    },
    detail: {
      tags: ['Validator', 'ValidatorRequiredApi'],
      summary: 'Produce a new block, without signature.',
      description:
        "Requests a beacon node to produce a valid block, which the validator then signs.\n\nThe beacon node always builds a local payload and MAY consider a p2p bid, so a block is returned\neven when no builder bid is available. The validator client supplies a `BuilderConfig` in the\nrequest body: a list of `BuilderEntry` objects in its `builders` field, one per bid request,\nplus a top-level `min_bid` and `builder_boost_factor` that apply to p2p bids. Each entry\nrequests a bid from its `url`, and the entry applies to the bid that request returns; an empty\n`builder_pubkeys` list accepts any builder, and a bid MUST NOT be accepted unless signed by\none of a non-empty list.\n\nA bid's total payment counts its `execution_payment` at most at the `max_execution_payment`\nthat applies to it; payment above that cap adds nothing to the bid's chances, though the\nproposer still receives it if the builder honors the bid. A builder bid, over the builder API\nor p2p, is rejected if its total payment falls below the `min_bid` that applies to it. Every\nsurviving bid is then weighted by the `builder_boost_factor` that applies to it, and the\nhighest weighted value competes with the local build's value weighted by `100`. The local\nbuild wins a tie.\n\nThe response carries the full block contents only when the beacon node self-built the block and\n`include_payload` is `true`; in every other case, including any builder bid win, it carries\nonly the `BeaconBlock`.\n\nEvery block is published via `POST /eth/v2/beacon/blocks`. A self-built block carries\n`BUILDER_INDEX_SELF_BUILD` as its `builder_index`, and the validator client publishes its\nexecution payload envelope via `POST /eth/v1/beacon/execution_payload_envelopes`. When a\nbuilder bid won, the winning builder releases the envelope instead, and the validator client\nechoes `Eth-Builder-Url` if one was returned.\n\nThis endpoint is specific to the post-Gloas forks and is not backwards compatible with previous\nforks.\n",
      operationId: 'produceBlockV4',
    },
  })
  .get('/eth/v1/validator/attestation_data', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.produceAttestationDataQuery,
    response: {
      200: EthModel.produceAttestationDataResponse200,
      400: EthModel.produceAttestationDataResponse400,
      406: EthModel.produceAttestationDataResponse406,
      500: EthModel.produceAttestationDataResponse500,
      503: EthModel.produceAttestationDataResponse503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Produce an attestation data',
      description:
        'Requests that the beacon node produce an `AttestationData`.\n\nFor `slot`s in Electra and Fulu, this `AttestationData` must have an `index` of `0`.\n\nFor `slot`s in Gloas and later, the `index` in `AttestationData` is used to signal\npayload availability which is determined and set by the beacon node.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the attestation attests to a block\nthat has not been fully verified by an execution engine).\n',
      operationId: 'produceAttestationData',
    },
  })
  .get('/eth/v1/validator/payload_attestation_data', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.producePayloadAttestationDataQuery,
    response: {
      200: EthModel.producePayloadAttestationDataResponse200,
      204: t.Void(),
      400: EthModel.producePayloadAttestationDataResponse400,
      406: EthModel.producePayloadAttestationDataResponse406,
      500: EthModel.producePayloadAttestationDataResponse500,
      503: EthModel.producePayloadAttestationDataResponse503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Produce payload attestation data',
      description:
        'Requests that the beacon node produce a `PayloadAttestationData`.\n\nThis endpoint is used by PTC validators to obtain the data structure they need to attest to\nregarding payload presence and blob data availability for a specific slot.\n\nA 503 error must be returned if the beacon node is currently syncing.\n',
      operationId: 'producePayloadAttestationData',
    },
  })
  .get('/eth/v2/validator/aggregate_attestation', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.getAggregatedAttestationV2Query,
    response: {
      200: EthModel.getAggregatedAttestationV2Response200,
      400: EthModel.getAggregatedAttestationV2Response400,
      404: EthModel.getAggregatedAttestationV2Response404,
      406: EthModel.getAggregatedAttestationV2Response406,
      500: EthModel.getAggregatedAttestationV2Response500,
      503: EthModel.getAggregatedAttestationV2Response503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Get aggregated attestation',
      description:
        'Aggregates all attestations matching given attestation data root, slot and committee index.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the aggregated attestation attests\nto a block that has not been fully verified by an execution engine).\n\nA 404 error must be returned if no attestation is available for the requested\n`attestation_data_root`.\n',
      operationId: 'getAggregatedAttestationV2',
    },
  })
  .post('/eth/v2/validator/aggregate_and_proofs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EthModel.publishAggregateAndProofsV2Headers,
    body: EthModel.publishAggregateAndProofsV2Body,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      415: EthModel.publishAggregateAndProofsV2Response415,
      500: EthModel.publishAggregateAndProofsV2Response500,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Publish multiple aggregate and proofs',
      description:
        'Verifies given aggregate and proofs and publishes them on appropriate gossipsub topic.',
      operationId: 'publishAggregateAndProofsV2',
    },
  })
  .post('/eth/v1/validator/beacon_committee_subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.prepareBeaconCommitteeSubnetBody,
    response: {
      200: t.Void(),
      400: EthModel.prepareBeaconCommitteeSubnetResponse400,
      500: EthModel.prepareBeaconCommitteeSubnetResponse500,
      503: EthModel.prepareBeaconCommitteeSubnetResponse503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Signal beacon node to prepare for a committee subnet',
      description:
        "After beacon node receives this request,\nsearch using discv5 for peers related to this subnet\nand replace current peers with those ones if necessary\nIf validator `is_aggregator`, beacon node must:\n- announce subnet topic subscription on gossipsub\n- aggregate attestations received on that subnet\n\nBeacon nodes SHOULD use the set of validators that have submitted subscriptions via this\nendpoint to determine which validators are using the node for duties and to calculate the\nnode's required custody group count (CGC). Validator clients SHOULD submit one entry per\nattached active validator per attestation duty, including when multiple validators share\nthe same `(slot, committee_index)`, so the beacon node tracks every attached validator\nrather than only one per subnet.\n",
      operationId: 'prepareBeaconCommitteeSubnet',
    },
  })
  .post('/eth/v1/validator/sync_committee_subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.prepareSyncCommitteeSubnetsBody,
    response: {
      200: t.Void(),
      400: EthModel.prepareSyncCommitteeSubnetsResponse400,
      500: EthModel.prepareSyncCommitteeSubnetsResponse500,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Subscribe to sync committee subnets',
      description:
        'Subscribe to a number of sync committee subnets\n\nSync committees are not present in phase0, but are required for Altair networks.\n\nSubscribing to sync committee subnets is an action performed by VC to enable network participation in Altair networks, and only required if the VC has an active validator in an active sync committee.\n',
      operationId: 'prepareSyncCommitteeSubnets',
    },
  })
  .post('/eth/v1/validator/beacon_committee_selections', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.submitBeaconCommitteeSelectionsBody,
    response: {
      200: EthModel.submitBeaconCommitteeSelectionsResponse200,
      400: EthModel.submitBeaconCommitteeSelectionsResponse400,
      500: EthModel.submitBeaconCommitteeSelectionsResponse500,
      501: EthModel.submitBeaconCommitteeSelectionsResponse501,
      503: EthModel.submitBeaconCommitteeSelectionsResponse503,
    },
    detail: {
      tags: ['Validator'],
      summary: 'Determine if a distributed validator has been selected to aggregate attestations',
      description:
        'This endpoint should be used by a validator client running as part of a distributed validator cluster, and is \nimplemented by a distributed validator middleware client. This endpoint is used to exchange partial \nselection proofs for combined/aggregated selection proofs to allow a validator client \nto correctly determine if any of its validators has been selected to perform an attestation aggregation duty in a slot. \nValidator clients running in a distributed validator cluster must query this endpoint at the start of an epoch either for all slots of \nthe current epoch or for all slots of the current and all slots of the next epoch in two separate requests. In both cases it should be for \nall validators that have attester duties in the respective epoch. Consensus clients need not support this endpoint and may return a 501.\n',
      operationId: 'submitBeaconCommitteeSelections',
    },
  })
  .get('/eth/v1/validator/sync_committee_contribution', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.produceSyncCommitteeContributionQuery,
    response: {
      200: EthModel.produceSyncCommitteeContributionResponse200,
      400: EthModel.produceSyncCommitteeContributionResponse400,
      404: EthModel.produceSyncCommitteeContributionResponse404,
      500: EthModel.produceSyncCommitteeContributionResponse500,
      503: EthModel.produceSyncCommitteeContributionResponse503,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Produce a sync committee contribution',
      description:
        'Requests that the beacon node produce a sync committee contribution.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the sync committee contribution\nrefers to a block that has not been fully verified by an execution engine).\n\nA 404 error must be returned if no sync committee contribution is available\nfor the requested `beacon_block_root`.\n',
      operationId: 'produceSyncCommitteeContribution',
    },
  })
  .post('/eth/v1/validator/sync_committee_selections', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.submitSyncCommitteeSelectionsBody,
    response: {
      200: EthModel.submitSyncCommitteeSelectionsResponse200,
      400: EthModel.submitSyncCommitteeSelectionsResponse400,
      500: EthModel.submitSyncCommitteeSelectionsResponse500,
      501: EthModel.submitSyncCommitteeSelectionsResponse501,
      503: EthModel.submitSyncCommitteeSelectionsResponse503,
    },
    detail: {
      tags: ['Validator'],
      summary:
        'Determine if a distributed validator has been selected to make a sync committee contribution',
      description:
        'Submit sync committee selections to a DVT middleware client. It returns the threshold aggregated sync \ncommittee selection. This endpoint should be used by a validator client running as part of a distributed \nvalidator cluster, and is implemented by a distributed validator middleware client. This endpoint is \nused to exchange partial selection proofs (slot signatures) for combined/aggregated selection proofs to \nallow a validator client to correctly determine if any of its validators has been selected to perform a \nsync committee contribution (sync aggregation) duty in a slot. Validator clients running in a distributed validator cluster must query this endpoint\nat the start of each slot for all validators that are included in the current sync committee. The request\nmust only contain selections for the current slot. Consensus clients need not support this endpoint and\nmay return a 501.\n',
      operationId: 'submitSyncCommitteeSelections',
    },
  })
  .post('/eth/v1/validator/contribution_and_proofs', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.publishContributionAndProofsBody,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      500: EthModel.publishContributionAndProofsResponse500,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Publish multiple contribution and proofs',
      description: 'Publish multiple signed sync committee contribution and proofs',
      operationId: 'publishContributionAndProofs',
    },
  })
  .post('/eth/v1/validator/prepare_beacon_proposer', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.prepareBeaconProposerBody,
    response: {
      200: t.Void(),
      400: EthModel.prepareBeaconProposerResponse400,
      500: EthModel.prepareBeaconProposerResponse500,
    },
    detail: {
      tags: ['ValidatorRequiredApi', 'Validator'],
      summary: 'Provide beacon node with proposals for the given validators.',
      description:
        'Deprecated from Gloas onwards in favor of\n`POST /eth/v1/validator/proposer_preferences`, which supersedes both fee recipient and\ngas limit preferences. Beacon node support for this endpoint pre-Gloas is REQUIRED;\npost-Gloas support is OPTIONAL and the endpoint MAY be removed.\n\nPrepares the beacon node for potential proposers by supplying information\nrequired when proposing blocks for the given validators.  The information\nsupplied for each validator index will persist through the epoch in which\nthe call is submitted and for a further two epochs after that, or until the\nbeacon node restarts.  It is expected that validator clients will send this\ninformation periodically, for example each epoch, to ensure beacon nodes have\ncorrect and timely fee recipient information.\n\nNote that there is no guarantee that the beacon node will use the supplied fee\nrecipient when creating a block proposal, so on receipt of a proposed block the\nvalidator should confirm that it finds the fee recipient within the block\nacceptable before signing it.\n\nAlso note that requests containing currently inactive or unknown validator\nindices will be accepted, as they may become active at a later epoch.\n',
      operationId: 'prepareBeaconProposer',
    },
  })
  .post('/eth/v1/validator/register_validator', ({ body }) => { throw new Error('Not implemented') }, {
    body: EthModel.registerValidatorBody,
    response: {
      200: t.Void(),
      400: EthModel.registerValidatorResponse400,
      415: EthModel.registerValidatorResponse415,
      500: EthModel.registerValidatorResponse500,
    },
    detail: {
      tags: ['Validator'],
      summary:
        'Provide beacon node with registrations for the given validators to the external builder network.',
      description:
        'Deprecated from Gloas onwards. Under Gloas, proposer fee recipient and gas limit preferences\nare expressed via `POST /eth/v1/validator/proposer_preferences` instead. Beacon node support\nfor this endpoint pre-Gloas is REQUIRED; post-Gloas support is OPTIONAL and the endpoint\nMAY be removed.\n\nPrepares the beacon node for engaging with external builders. The\ninformation must be sent by the beacon node to the builder network. It is\nexpected that the validator client will send this information periodically\nto ensure the beacon node has correct and timely registration information\nto provide to builders.\n\nNote that only registrations for active or pending validators must be sent to the builder network.\nRegistrations for unknown or exited validators must be filtered out and not sent to the builder network.\n',
      operationId: 'registerValidator',
    },
  })
  .post('/eth/v1/validator/proposer_preferences', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EthModel.submitProposerPreferencesHeaders,
    body: EthModel.submitProposerPreferencesBody,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      415: EthModel.submitProposerPreferencesResponse415,
      500: EthModel.submitProposerPreferencesResponse500,
    },
    detail: {
      tags: ['Validator', 'ValidatorRequiredApi'],
      summary: 'Submit signed proposer preferences',
      description:
        "Verifies given signed proposer preferences and publishes them on the `proposer_preferences`\ngossipsub topic.\n\nNotes:\n- Validator clients SHOULD begin submitting signed proposer preferences one epoch before the\n  Gloas fork activates, so the proposer preference caches kept by both beacon nodes and\n  builders are warm at the fork boundary, letting builders prepare valid bids for the first\n  Gloas slots.\n- Until the Gloas fork activates, beacon nodes MUST continue to honor fee recipient and gas\n  limit information supplied via `POST /eth/v1/validator/prepare_beacon_proposer` and\n  `POST /eth/v1/validator/register_validator`. From the Gloas fork onwards, signed proposer\n  preferences supersede both endpoints as the source of proposer fee recipient and gas\n  limit preferences.\n- For validators served by the beacon node, if no signed proposer preferences are available\n  for a given proposal slot, the beacon node SHOULD fall back to the parent block's gas limit\n  when preparing the local payload or accepting bids for that validator. On the p2p network,\n  bids whose fee recipient or gas limit do not match a validator's preferences are rejected at\n  gossip validation, while bids for a slot with no available preferences are ignored; applying\n  sensible defaults reduces missed proposals during the transition.\n",
      operationId: 'submitProposerPreferences',
    },
  })
  .post('/eth/v1/validator/builder_preferences', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EthModel.submitBuilderPreferencesHeaders,
    body: EthModel.submitBuilderPreferencesBody,
    response: {
      200: t.Void(),
      400: 'IndexedErrorMessage',
      415: EthModel.submitBuilderPreferencesResponse415,
      500: EthModel.submitBuilderPreferencesResponse500,
      503: EthModel.submitBuilderPreferencesResponse503,
    },
    detail: {
      tags: ['Validator'],
      summary: 'Submit builder preferences',
      description:
        "Submits per-builder preferences for one or more proposers. The request body is a flat list of\n`BuilderPreferencesEntry` objects, each naming the proposer in `proposer_pubkey`; the beacon\nnode submits each to the builder-API `submitBuilderPreferences` endpoint at the entry's `url`.\nApplicable from the Gloas fork onwards.\n\nNotes:\n- Each entry targets one builder `url`, to which the beacon node makes one submission.\n- Entries are identified by `proposer_pubkey`, so several proposers MAY submit to the same `url`.\n- The beacon node routes each entry by its `url` and submits to that builder's\n  `submitBuilderPreferences` for the entry's `proposer_pubkey`, forwarding the `auth` and\n  `max_execution_payment`.\n- Validators MAY submit in the epoch prior to proposing (from `state.proposer_lookahead`), so\n  builders hold the preferences before the bid request arrives.\n",
      operationId: 'submitBuilderPreferences',
    },
  })
  .post('/eth/v1/validator/liveness/:epoch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EthModel.getLivenessParams,
    body: EthModel.getLivenessBody,
    response: {
      200: EthModel.getLivenessResponse200,
      400: 'ErrorMessage',
      500: EthModel.getLivenessResponse500,
      503: EthModel.getLivenessResponse503,
    },
    detail: {
      tags: ['Validator'],
      summary: 'Indicates if a validator has been observed on the network',
      description:
        'Requests the beacon node to indicate if a validator has been observed to be live in a given epoch. The beacon node might detect liveness by observing messages from the validator on the network, in the beacon chain, from its API or from any other source. A beacon node SHOULD support the current and previous epoch, however it MAY support earlier epoch. It is important to note that the values returned by the beacon node are not canonical; they are best-effort and based upon a subjective view of the network. A beacon node that was recently started or suffered a network partition may indicate that a validator is not live when it actually is.',
      operationId: 'getLiveness',
    },
  })
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: EthModel.getExecutionPayloadEnvelopeParams,
      response: {
        200: EthModel.getExecutionPayloadEnvelopeResponse200,
        400: 'ErrorMessage',
        404: 'ErrorMessage',
        406: EthModel.getExecutionPayloadEnvelopeResponse406,
        500: EthModel.getExecutionPayloadEnvelopeResponse500,
      },
      detail: {
        tags: ['Validator', 'ValidatorRequiredApi'],
        summary: 'Get execution payload envelope',
        description:
          "Retrieves the cached execution payload envelope for the current proposer's slot, to be\nsigned and published via `publishExecutionPayloadEnvelope`.\n\nThe beacon node only caches the envelope for the current slot's locally built payload.\nRequests for older slots or slots where no envelope has been cached will return a 404\nerror. This endpoint does not fetch payloads from the execution layer.\n\nDepending on `Accept` header, the response can be returned either as JSON or as bytes serialized by SSZ.\n",
        operationId: 'getExecutionPayloadEnvelope',
      },
    },
  )
  .get('/eth/v1/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EthModel.eventstreamQuery,
    response: { 200: t.Void(), 400: 'ErrorMessage', 500: EthModel.eventstreamResponse500 },
    detail: {
      tags: ['Events', 'ValidatorRequiredApi'],
      summary: 'Subscribe to beacon node events',
      description:
        'Provides endpoint to subscribe to beacon node Server-Sent-Events stream.\nConsumers should use [eventsource](https://html.spec.whatwg.org/multipage/server-sent-events.html#the-eventsource-interface)\nimplementation to listen on those events.\n\nServers _may_ send SSE comments beginning with `:` for any purpose, including to keep the\nevent stream connection alive in the presence of proxy servers.\n',
      operationId: 'eventstream',
    },
  })
