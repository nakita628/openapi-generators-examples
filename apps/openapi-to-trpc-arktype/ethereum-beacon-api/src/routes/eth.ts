import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AltairBeaconBlockSchema,
  AltairBeaconStateSchema,
  AltairLightClientBootstrapSchema,
  AltairLightClientFinalityUpdateSchema,
  AltairLightClientOptimisticUpdateSchema,
  AltairLightClientUpdateSchema,
  AltairSignedBeaconBlockSchema,
  AltairSignedContributionAndProofSchema,
  AltairSyncCommitteeContributionSchema,
  AltairSyncCommitteeSchema,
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
  BroadcastValidationSchema,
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
  GloasBuilderEntrySchema,
  GloasBuilderPendingPaymentsSchema,
  GloasBuilderPendingWithdrawalsSchema,
  GloasBuilderPreferencesEntrySchema,
  GloasDataColumnSidecarsSchema,
  GloasExecutionPayloadEnvelopeSchema,
  GloasLightClientBootstrapSchema,
  GloasLightClientFinalityUpdateSchema,
  GloasLightClientOptimisticUpdateSchema,
  GloasLightClientUpdateSchema,
  GloasPayloadAttestationDataSchema,
  GloasPayloadAttestationMessageSchema,
  GloasPayloadAttestationSchema,
  GloasPayloadTimelinessCommitteeSchema,
  GloasPendingConsolidationsSchema,
  GloasPendingDepositsSchema,
  GloasPendingPartialWithdrawalsSchema,
  GloasSignedAggregateAndProofSchema,
  GloasSignedBeaconBlockSchema,
  GloasSignedExecutionPayloadBidSchema,
  GloasSignedExecutionPayloadEnvelopeContentsSchema,
  GloasSignedExecutionPayloadEnvelopeSchema,
  GloasSignedProposerPreferencesSchema,
  GraffitiSchema,
  NetworkIdentitySchema,
  NodeSchema,
  NodeV2Schema,
  PeerConnectionDirectionSchema,
  PeerConnectionStateSchema,
  PeerIdSchema,
  PeerSchema,
  Phase0AttestationDataSchema,
  Phase0AttestationSchema,
  Phase0AttesterSlashingSchema,
  Phase0BeaconBlockSchema,
  Phase0BeaconStateSchema,
  Phase0ProposerSlashingSchema,
  Phase0SignedAggregateAndProofSchema,
  Phase0SignedBeaconBlockHeaderSchema,
  Phase0SignedBeaconBlockSchema,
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
  VersionedHashSchema,
} from '../components'

const t = initTRPC.create()

export const ethRouter = t.router({
  getEthV1BeaconGenesis: t.procedure
    .output(
      type({
        data: type({
          genesis_time: GenesisTimeSchema,
          genesis_validators_root: RootSchema,
          genesis_fork_version: ForkVersionSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdRoot: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type({ root: RootSchema.describe('HashTreeRoot of BeaconState object') }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFork: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: ForkSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFinalityCheckpoints: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type({
          previous_justified: CheckpointSchema,
          current_justified: CheckpointSchema,
          finalized: CheckpointSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidators: t.procedure
    .input(
      type({
        state_id: 'string',
        'id?': type(
          type(
            type('string').describe(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'status?': type(
          type(ValidatorStatusSchema).or("'active' | 'pending' | 'exited' | 'withdrawal'"),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(ValidatorResponseSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidators: t.procedure
    .input(
      type({
        state_id: 'string',
        'ids?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
          ),
        'statuses?': type(
          type(ValidatorStatusSchema).or("'active' | 'pending' | 'exited' | 'withdrawal'"),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
          ),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(ValidatorResponseSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidatorsValidatorId: t.procedure
    .input(type({ state_id: 'string', validator_id: 'string' }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: ValidatorResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidatorBalances: t.procedure
    .input(
      type({
        state_id: 'string',
        'id?': type(
          type(
            type('string').describe(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(ValidatorBalanceResponseSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorBalances: t.procedure
    .input(
      type({
        state_id: 'string',
        body: type(
          type('string').describe(
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(ValidatorBalanceResponseSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorIdentities: t.procedure
    .input(
      type({
        state_id: 'string',
        body: type(
          type('string').describe(
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(ValidatorIdentityResponseSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdBuilders: t.procedure
    .input(
      type({
        state_id: 'string',
        'ids?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
          ),
        'statuses?': type(BuilderStatusSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
          ),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(BuilderResponseSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdCommittees: t.procedure
    .input(
      type({
        state_id: 'string',
        'epoch?': Uint64Schema,
        'index?': Uint64Schema,
        'slot?': Uint64Schema,
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(CommitteeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdSyncCommittees: t.procedure
    .input(type({ state_id: 'string', 'epoch?': Uint64Schema }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: AltairSyncCommitteeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPtc: t.procedure
    .input(type({ state_id: 'string', 'slot?': Uint64Schema }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type({ slot: Uint64Schema, validators: GloasPayloadTimelinessCommitteeSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdRandao: t.procedure
    .input(type({ state_id: 'string', 'epoch?': Uint64Schema }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type({ randao: RootSchema.describe('RANDAO mix for requested epoch in state.') }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingConsolidations: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        version: ConsensusVersionSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(GloasPendingConsolidationsSchema).or(ElectraPendingConsolidationsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingDeposits: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        version: ConsensusVersionSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(GloasPendingDepositsSchema).or(ElectraPendingDepositsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingPartialWithdrawals: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        version: ConsensusVersionSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(GloasPendingPartialWithdrawalsSchema).or(ElectraPendingPartialWithdrawalsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdProposerLookahead: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        version: ConsensusVersionSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(type(Uint64Schema).array()).and(type('unknown[] == 64')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingWithdrawals: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        version: ConsensusVersionSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasBuilderPendingWithdrawalsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingPayments: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        version: ConsensusVersionSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasBuilderPendingPaymentsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeaders: t.procedure
    .input(type({ 'slot?': Uint64Schema, 'parent_root?': RootSchema }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(
          type({
            root: RootSchema,
            canonical: 'boolean',
            header: Phase0SignedBeaconBlockHeaderSchema,
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeadersBlockId: t.procedure
    .input(type({ block_id: 'string' }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type({
          root: RootSchema,
          canonical: 'boolean',
          header: Phase0SignedBeaconBlockHeaderSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconBlindedBlocks: t.procedure
    .input(
      type({
        'broadcast_validation?': BroadcastValidationSchema,
        body: type(
          type(
            type(
              type(
                type(ElectraSignedBlindedBeaconBlockSchema).or(DenebSignedBlindedBeaconBlockSchema),
              ).or(CapellaSignedBlindedBeaconBlockSchema),
            ).or(BellatrixSignedBlindedBeaconBlockSchema),
          ).or(AltairSignedBeaconBlockSchema),
        ).or(Phase0SignedBeaconBlockSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconBlocks: t.procedure
    .input(
      type({
        'broadcast_validation?': BroadcastValidationSchema,
        body: type(
          type(
            type(
              type(
                type(
                  type(type(GloasSignedBeaconBlockSchema).or(FuluSignedBlockContentsSchema)).or(
                    ElectraSignedBlockContentsSchema,
                  ),
                ).or(DenebSignedBlockContentsSchema),
              ).or(CapellaSignedBeaconBlockSchema),
            ).or(BellatrixSignedBeaconBlockSchema),
          ).or(AltairSignedBeaconBlockSchema),
        ).or(Phase0SignedBeaconBlockSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconExecutionPayloadBids: t.procedure
    .input(GloasSignedExecutionPayloadBidSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconExecutionPayloadEnvelopes: t.procedure
    .input(
      type({
        'broadcast_validation?': BroadcastValidationSchema,
        body: type(GloasSignedExecutionPayloadEnvelopeContentsSchema).or(
          GloasSignedExecutionPayloadEnvelopeSchema,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconExecutionPayloadEnvelopesBlockId: t.procedure
    .input(type({ block_id: 'string' }))
    .output(
      type({
        version: "'gloas'",
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasSignedExecutionPayloadEnvelopeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconProposerPreferences: t.procedure
    .input(type({ 'slot?': Uint64Schema, 'dependent_root?': RootSchema }))
    .output(type({ version: "'gloas'", data: type(GloasSignedProposerPreferencesSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockId: t.procedure
    .input(type({ block_id: 'string' }))
    .output(
      type({
        version:
          "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(
          type(
            type(
              type(
                type(type(GloasSignedBeaconBlockSchema).or(ElectraSignedBeaconBlockSchema)).or(
                  DenebSignedBeaconBlockSchema,
                ),
              ).or(CapellaSignedBeaconBlockSchema),
            ).or(BellatrixSignedBeaconBlockSchema),
          ).or(AltairSignedBeaconBlockSchema),
        ).or(Phase0SignedBeaconBlockSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlocksBlockIdRoot: t.procedure
    .input(type({ block_id: 'string' }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type({
          root: RootSchema.describe('HashTreeRoot of BeaconBlock/BeaconBlockHeader object'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockIdAttestations: t.procedure
    .input(type({ block_id: 'string' }))
    .output(
      type({
        version:
          "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(
          type(type(GloasAttestationSchema).array()).or(type(ElectraAttestationSchema).array()),
        ).or(type(Phase0AttestationSchema).array()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlobsBlockId: t.procedure
    .input(
      type({
        block_id: 'string',
        'versioned_hashes?': type(VersionedHashSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: BlobsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1DebugBeaconDataColumnSidecarsBlockId: t.procedure
    .input(
      type({
        block_id: 'string',
        'indices?': type(Uint64Schema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        version: "'fulu' | 'gloas'",
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(GloasDataColumnSidecarsSchema).or(FuluDataColumnSidecarsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconRewardsSyncCommitteeBlockId: t.procedure
    .input(
      type({
        block_id: 'string',
        body: type(
          type('string').describe(
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: SyncCommitteeRewardsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconRewardsBlocksBlockId: t.procedure
    .input(type({ block_id: 'string' }))
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: BlockRewardsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconRewardsAttestationsEpoch: t.procedure
    .input(
      type({
        epoch: Uint64Schema,
        body: type(
          type('string').describe(
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: AttestationsRewardsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlindedBlocksBlockId: t.procedure
    .input(type({ block_id: 'string' }))
    .output(
      type({
        version: "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu'",
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(
          type(
            type(
              type(
                type(ElectraSignedBlindedBeaconBlockSchema).or(DenebSignedBlindedBeaconBlockSchema),
              ).or(CapellaSignedBlindedBeaconBlockSchema),
            ).or(BellatrixSignedBlindedBeaconBlockSchema),
          ).or(AltairSignedBeaconBlockSchema),
        ).or(Phase0SignedBeaconBlockSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientBootstrapBlockRoot: t.procedure
    .input(type({ block_root: RootSchema }))
    .output(
      type({
        version: ConsensusVersionSchema,
        data: type(
          type(
            type(type(GloasLightClientBootstrapSchema).or(ElectraLightClientBootstrapSchema)).or(
              DenebLightClientBootstrapSchema,
            ),
          ).or(CapellaLightClientBootstrapSchema),
        ).or(AltairLightClientBootstrapSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientUpdates: t.procedure
    .input(type({ start_period: Uint64Schema, count: Uint64Schema }))
    .output(
      type(
        type({
          version: ConsensusVersionSchema,
          data: type(
            type(
              type(type(GloasLightClientUpdateSchema).or(ElectraLightClientUpdateSchema)).or(
                DenebLightClientUpdateSchema,
              ),
            ).or(CapellaLightClientUpdateSchema),
          ).or(AltairLightClientUpdateSchema),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientFinalityUpdate: t.procedure
    .output(
      type({
        version: ConsensusVersionSchema,
        data: type(
          type(
            type(
              type(GloasLightClientFinalityUpdateSchema).or(ElectraLightClientFinalityUpdateSchema),
            ).or(DenebLightClientFinalityUpdateSchema),
          ).or(CapellaLightClientFinalityUpdateSchema),
        ).or(AltairLightClientFinalityUpdateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientOptimisticUpdate: t.procedure
    .output(
      type({
        version: ConsensusVersionSchema,
        data: type(
          type(
            type(
              type(GloasLightClientOptimisticUpdateSchema).or(
                ElectraLightClientOptimisticUpdateSchema,
              ),
            ).or(DenebLightClientOptimisticUpdateSchema),
          ).or(CapellaLightClientOptimisticUpdateSchema),
        ).or(AltairLightClientOptimisticUpdateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconPoolAttestations: t.procedure
    .input(type({ 'slot?': Uint64Schema, 'committee_index?': Uint64Schema }))
    .output(
      type({
        version:
          "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
        data: type(
          type(type(GloasAttestationSchema).array()).or(type(ElectraAttestationSchema).array()),
        ).or(type(Phase0AttestationSchema).array()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttestations: t.procedure
    .input(
      type(type(ElectraSingleAttestationSchema).array()).or(type(Phase0AttestationSchema).array()),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(type({ 'slot?': Uint64Schema }))
    .output(type({ version: "'gloas'", data: type(GloasPayloadAttestationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(type(GloasPayloadAttestationMessageSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconPoolAttesterSlashings: t.procedure
    .output(
      type({
        version:
          "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
        data: type(
          type(type(GloasAttesterSlashingSchema).array()).or(
            type(ElectraAttesterSlashingSchema).array(),
          ),
        ).or(type(Phase0AttesterSlashingSchema).array()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttesterSlashings: t.procedure
    .input(
      type(type(GloasAttesterSlashingSchema).or(ElectraAttesterSlashingSchema)).or(
        Phase0AttesterSlashingSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolProposerSlashings: t.procedure
    .output(type({ data: type(Phase0ProposerSlashingSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolProposerSlashings: t.procedure
    .input(Phase0ProposerSlashingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolSyncCommittees: t.procedure
    .input(type(AltairSyncCommitteeSignatureSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolVoluntaryExits: t.procedure
    .output(type({ data: type(Phase0SignedVoluntaryExitSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolVoluntaryExits: t.procedure
    .input(Phase0SignedVoluntaryExitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .output(type({ data: type(CapellaSignedBLSToExecutionChangeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .input(type(CapellaSignedBLSToExecutionChangeSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugBeaconStatesStateId: t.procedure
    .input(type({ state_id: 'string' }))
    .output(
      type({
        version:
          "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: type(
          type(
            type(
              type(
                type(
                  type(type(GloasBeaconStateSchema).or(FuluBeaconStateSchema)).or(
                    ElectraBeaconStateSchema,
                  ),
                ).or(DenebBeaconStateSchema),
              ).or(CapellaBeaconStateSchema),
            ).or(BellatrixBeaconStateSchema),
          ).or(AltairBeaconStateSchema),
        ).or(Phase0BeaconStateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugBeaconHeads: t.procedure
    .output(
      type({
        data: type(
          type({
            root: RootSchema,
            slot: Uint64Schema,
            execution_optimistic: ExecutionOptimisticSchema,
            'payload_status?': type("'empty' | 'full'").describe(
              '- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1DebugForkChoice: t.procedure
    .output(
      type({
        justified_checkpoint: CheckpointSchema,
        finalized_checkpoint: CheckpointSchema,
        fork_choice_nodes: type(type(NodeSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Fork choice nodes'),
        'extra_data?': ExtraDataSchema,
      }).describe('Debugging context of fork choice'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugForkChoice: t.procedure
    .output(
      type({
        data: type({
          justified_checkpoint: CheckpointSchema,
          finalized_checkpoint: CheckpointSchema,
          fork_choice_nodes: type(type(NodeV2Schema).array()).and(type('unknown[] >= 1')),
          extra_data: ExtraDataSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeIdentity: t.procedure.output(type({ data: NetworkIdentitySchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEthV1NodePeers: t.procedure
    .input(
      type({
        'state?': type(PeerConnectionStateSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'direction?': type(PeerConnectionDirectionSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        data: type(PeerSchema).array(),
        meta: type({ count: type('number').describe('Total number of items') }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeersPeerId: t.procedure
    .input(type({ peer_id: PeerIdSchema }))
    .output(type({ data: PeerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeerCount: t.procedure
    .output(
      type({
        data: type({
          disconnected: Uint64Schema,
          connecting: Uint64Schema,
          connected: Uint64Schema,
          disconnecting: Uint64Schema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeVersion: t.procedure
    .output(type({ data: type({ version: VersionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2NodeVersion: t.procedure
    .output(
      type({
        data: type({
          beacon_node: ClientVersionV1Schema,
          'execution_client?': ClientVersionV1Schema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeSyncing: t.procedure
    .output(
      type({
        data: type({
          head_slot: Uint64Schema.describe('Head slot node is trying to reach'),
          sync_distance: Uint64Schema.describe(
            'How many slots node needs to process to reach head. 0 if synced.',
          ),
          is_syncing: type('boolean').describe(
            'Set to true if the node is syncing, false if the node is synced.',
          ),
          is_optimistic: type('boolean').describe(
            'Set to true if the node is optimistically tracking head.',
          ),
          el_offline: type('boolean').describe('Set to true if the execution client is offline.'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeHealth: t.procedure
    .input(type({ 'syncing_status?': 'number.integer >= 100 & number.integer <= 599' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigForkSchedule: t.procedure
    .output(type({ data: type(ForkSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigSpec: t.procedure
    .output(
      type({
        data: type({}).describe(
          'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigDepositContract: t.procedure
    .output(
      type({
        data: type({
          chain_id: Uint64Schema.describe('Id of Eth1 chain on which contract is deployed.'),
          address: ExecutionAddressSchema.describe(
            'Hex encoded deposit contract address with 0x prefix',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesAttesterEpoch: t.procedure
    .input(
      type({
        epoch: Uint64Schema,
        body: type(type(Uint64Schema).array()).and(type('unknown[] >= 1')),
      }),
    )
    .output(
      type({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: type(AttesterDutySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorDutiesProposerEpoch: t.procedure
    .input(type({ epoch: Uint64Schema }))
    .output(
      type({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: type(ProposerDutySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorDutiesProposerEpoch: t.procedure
    .input(type({ epoch: Uint64Schema }))
    .output(
      type({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: type(ProposerDutySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesSyncEpoch: t.procedure
    .input(
      type({
        epoch: Uint64Schema,
        body: type(type(Uint64Schema).array()).and(type('unknown[] >= 1')),
      }),
    )
    .output(
      type({
        execution_optimistic: ExecutionOptimisticSchema,
        data: type(AltairSyncDutySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesPtcEpoch: t.procedure
    .input(
      type({
        epoch: Uint64Schema,
        body: type(type(Uint64Schema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: type(PtcDutySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV3ValidatorBlocksSlot: t.procedure
    .input(
      type({
        slot: Uint64Schema,
        randao_reveal: SignatureSchema,
        'graffiti?': GraffitiSchema,
        'skip_randao_verification?': type('string').narrow(
          (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
        ),
        'builder_boost_factor?': Uint64Schema,
      }),
    )
    .output(
      type({
        version: "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu'",
        execution_payload_blinded: 'boolean',
        execution_payload_value: 'string',
        consensus_block_value: 'string',
        data: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(FuluBlockContentsSchema).or(ElectraBlockContentsSchema)).or(
                          ElectraBlindedBeaconBlockSchema,
                        ),
                      ).or(DenebBlockContentsSchema),
                    ).or(DenebBlindedBeaconBlockSchema),
                  ).or(CapellaBeaconBlockSchema),
                ).or(CapellaBlindedBeaconBlockSchema),
              ).or(BellatrixBeaconBlockSchema),
            ).or(BellatrixBlindedBeaconBlockSchema),
          ).or(AltairBeaconBlockSchema),
        ).or(Phase0BeaconBlockSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV4ValidatorBlocksSlot: t.procedure
    .input(
      type({
        slot: Uint64Schema,
        randao_reveal: SignatureSchema,
        'graffiti?': GraffitiSchema,
        'skip_randao_verification?': type('string').narrow(
          (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
        ),
        include_payload: 'boolean',
        min_bid: type(Uint64Schema).and(
          type('unknown').describe(
            'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
          ),
        ),
        builder_boost_factor: type(Uint64Schema).and(
          type('unknown').describe(
            "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
          ),
        ),
        builders: type(type(GloasBuilderEntrySchema).array())
          .and(type('unknown[] <= 64'))
          .describe(
            'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
          ),
      }),
    )
    .output(
      type({
        version: "'gloas'",
        consensus_block_value: type('string').describe('Consensus rewards for this block in Wei'),
        execution_payload_value: type('string').describe(
          'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
        ),
        execution_payload_included: type('boolean').describe(
          'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
        ),
        data: type(GloasBeaconBlockSchema).or(GloasBlockContentsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorAttestationData: t.procedure
    .input(type({ slot: Uint64Schema, 'committee_index?': Uint64Schema }))
    .output(type({ data: Phase0AttestationDataSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPayloadAttestationData: t.procedure
    .input(type({ slot: Uint64Schema }))
    .output(type({ version: "'gloas'", data: GloasPayloadAttestationDataSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorAggregateAttestation: t.procedure
    .input(
      type({
        attestation_data_root: RootSchema,
        slot: Uint64Schema,
        committee_index: Uint64Schema,
      }),
    )
    .output(
      type({
        version:
          "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
        data: type(type(GloasAttestationSchema).or(ElectraAttestationSchema)).or(
          Phase0AttestationSchema,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2ValidatorAggregateAndProofs: t.procedure
    .input(
      type(
        type(type(GloasSignedAggregateAndProofSchema).array()).or(
          type(ElectraSignedAggregateAndProofSchema).array(),
        ),
      ).or(type(Phase0SignedAggregateAndProofSchema).array()),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSubscriptions: t.procedure
    .input(
      type(
        type({
          validator_index: Uint64Schema,
          committee_index: Uint64Schema,
          committees_at_slot: Uint64Schema.describe('Number of committees at the returned slot'),
          slot: Uint64Schema.describe('Should be slot at which validator is assigned to attest'),
          is_aggregator: type('boolean').describe(
            'Signals to BN that a validator on the VC has been chosen for aggregator role.',
          ),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSubscriptions: t.procedure
    .input(type(AltairSyncCommitteeSubscriptionSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSelections: t.procedure
    .input(type(BeaconCommitteeSelectionSchema).array())
    .output(type({ data: type(BeaconCommitteeSelectionSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorSyncCommitteeContribution: t.procedure
    .input(
      type({ slot: Uint64Schema, subcommittee_index: Uint64Schema, beacon_block_root: RootSchema }),
    )
    .output(type({ data: AltairSyncCommitteeContributionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSelections: t.procedure
    .input(type(SyncCommitteeSelectionSchema).array())
    .output(type({ data: type(SyncCommitteeSelectionSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorContributionAndProofs: t.procedure
    .input(type(AltairSignedContributionAndProofSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPrepareBeaconProposer: t.procedure
    .input(
      type(type({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorRegisterValidator: t.procedure
    .input(type(SignedValidatorRegistrationSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorProposerPreferences: t.procedure
    .input(type(GloasSignedProposerPreferencesSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBuilderPreferences: t.procedure
    .input(type(type(GloasBuilderPreferencesEntrySchema).array()).and(type('unknown[] <= 4096')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorLivenessEpoch: t.procedure
    .input(
      type({
        epoch: Uint64Schema,
        body: type(type(Uint64Schema).array()).and(type('unknown[] >= 1')),
      }),
    )
    .output(type({ data: type(type({ index: Uint64Schema, is_live: 'boolean' })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot: t.procedure
    .input(type({ slot: Uint64Schema, beacon_block_root: RootSchema }))
    .output(type({ version: "'gloas'", data: GloasExecutionPayloadEnvelopeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Events: t.procedure
    .input(
      type({
        topics: type(
          type.enumerated(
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
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
