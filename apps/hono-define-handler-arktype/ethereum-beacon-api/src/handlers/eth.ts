import { Hono } from 'hono'
import {
  getEthV1BeaconGenesisHandler,
  getEthV1BeaconStatesStateIdRootHandler,
  getEthV1BeaconStatesStateIdForkHandler,
  getEthV1BeaconStatesStateIdFinalityCheckpointsHandler,
  getEthV1BeaconStatesStateIdValidatorsHandler,
  postEthV1BeaconStatesStateIdValidatorsHandler,
  getEthV1BeaconStatesStateIdValidatorsValidatorIdHandler,
  getEthV1BeaconStatesStateIdValidatorBalancesHandler,
  postEthV1BeaconStatesStateIdValidatorBalancesHandler,
  postEthV1BeaconStatesStateIdValidatorIdentitiesHandler,
  postEthV1BeaconStatesStateIdBuildersHandler,
  getEthV1BeaconStatesStateIdCommitteesHandler,
  getEthV1BeaconStatesStateIdSyncCommitteesHandler,
  getEthV1BeaconStatesStateIdPtcHandler,
  getEthV1BeaconStatesStateIdRandaoHandler,
  getEthV1BeaconStatesStateIdPendingConsolidationsHandler,
  getEthV1BeaconStatesStateIdPendingDepositsHandler,
  getEthV1BeaconStatesStateIdPendingPartialWithdrawalsHandler,
  getEthV1BeaconStatesStateIdProposerLookaheadHandler,
  getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsHandler,
  getEthV1BeaconStatesStateIdBuilderPendingPaymentsHandler,
  getEthV1BeaconHeadersHandler,
  getEthV1BeaconHeadersBlockIdHandler,
  postEthV2BeaconBlindedBlocksHandler,
  postEthV2BeaconBlocksHandler,
  postEthV1BeaconExecutionPayloadBidsHandler,
  postEthV1BeaconExecutionPayloadEnvelopesHandler,
  getEthV1BeaconExecutionPayloadEnvelopesBlockIdHandler,
  getEthV1BeaconProposerPreferencesHandler,
  getEthV2BeaconBlocksBlockIdHandler,
  getEthV1BeaconBlocksBlockIdRootHandler,
  getEthV2BeaconBlocksBlockIdAttestationsHandler,
  getEthV1BeaconBlobsBlockIdHandler,
  getEthV1DebugBeaconDataColumnSidecarsBlockIdHandler,
  postEthV1BeaconRewardsSyncCommitteeBlockIdHandler,
  getEthV1BeaconRewardsBlocksBlockIdHandler,
  postEthV1BeaconRewardsAttestationsEpochHandler,
  getEthV1BeaconBlindedBlocksBlockIdHandler,
  getEthV1BeaconLightClientBootstrapBlockRootHandler,
  getEthV1BeaconLightClientUpdatesHandler,
  getEthV1BeaconLightClientFinalityUpdateHandler,
  getEthV1BeaconLightClientOptimisticUpdateHandler,
  getEthV2BeaconPoolAttestationsHandler,
  postEthV2BeaconPoolAttestationsHandler,
  getEthV1BeaconPoolPayloadAttestationsHandler,
  postEthV1BeaconPoolPayloadAttestationsHandler,
  getEthV2BeaconPoolAttesterSlashingsHandler,
  postEthV2BeaconPoolAttesterSlashingsHandler,
  getEthV1BeaconPoolProposerSlashingsHandler,
  postEthV1BeaconPoolProposerSlashingsHandler,
  postEthV1BeaconPoolSyncCommitteesHandler,
  getEthV1BeaconPoolVoluntaryExitsHandler,
  postEthV1BeaconPoolVoluntaryExitsHandler,
  getEthV1BeaconPoolBlsToExecutionChangesHandler,
  postEthV1BeaconPoolBlsToExecutionChangesHandler,
  getEthV2DebugBeaconStatesStateIdHandler,
  getEthV2DebugBeaconHeadsHandler,
  getEthV1DebugForkChoiceHandler,
  getEthV2DebugForkChoiceHandler,
  getEthV1NodeIdentityHandler,
  getEthV1NodePeersHandler,
  getEthV1NodePeersPeerIdHandler,
  getEthV1NodePeerCountHandler,
  getEthV1NodeVersionHandler,
  getEthV2NodeVersionHandler,
  getEthV1NodeSyncingHandler,
  getEthV1NodeHealthHandler,
  getEthV1ConfigForkScheduleHandler,
  getEthV1ConfigSpecHandler,
  getEthV1ConfigDepositContractHandler,
  postEthV1ValidatorDutiesAttesterEpochHandler,
  getEthV1ValidatorDutiesProposerEpochHandler,
  getEthV2ValidatorDutiesProposerEpochHandler,
  postEthV1ValidatorDutiesSyncEpochHandler,
  postEthV1ValidatorDutiesPtcEpochHandler,
  getEthV3ValidatorBlocksSlotHandler,
  postEthV4ValidatorBlocksSlotHandler,
  getEthV1ValidatorAttestationDataHandler,
  getEthV1ValidatorPayloadAttestationDataHandler,
  getEthV2ValidatorAggregateAttestationHandler,
  postEthV2ValidatorAggregateAndProofsHandler,
  postEthV1ValidatorBeaconCommitteeSubscriptionsHandler,
  postEthV1ValidatorSyncCommitteeSubscriptionsHandler,
  postEthV1ValidatorBeaconCommitteeSelectionsHandler,
  getEthV1ValidatorSyncCommitteeContributionHandler,
  postEthV1ValidatorSyncCommitteeSelectionsHandler,
  postEthV1ValidatorContributionAndProofsHandler,
  postEthV1ValidatorPrepareBeaconProposerHandler,
  postEthV1ValidatorRegisterValidatorHandler,
  postEthV1ValidatorProposerPreferencesHandler,
  postEthV1ValidatorBuilderPreferencesHandler,
  postEthV1ValidatorLivenessEpochHandler,
  getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootHandler,
  getEthV1EventsHandler,
} from '../routes'

export const ethHandler = new Hono()
  .get(
    '/eth/v1/beacon/genesis',
    getEthV1BeaconGenesisHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/root',
    getEthV1BeaconStatesStateIdRootHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/fork',
    getEthV1BeaconStatesStateIdForkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/finality_checkpoints',
    getEthV1BeaconStatesStateIdFinalityCheckpointsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators',
    getEthV1BeaconStatesStateIdValidatorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validators',
    postEthV1BeaconStatesStateIdValidatorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators/:validator_id',
    getEthV1BeaconStatesStateIdValidatorsValidatorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    getEthV1BeaconStatesStateIdValidatorBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    postEthV1BeaconStatesStateIdValidatorBalancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_identities',
    postEthV1BeaconStatesStateIdValidatorIdentitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/states/:state_id/builders',
    postEthV1BeaconStatesStateIdBuildersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/committees',
    getEthV1BeaconStatesStateIdCommitteesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/sync_committees',
    getEthV1BeaconStatesStateIdSyncCommitteesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/ptc',
    getEthV1BeaconStatesStateIdPtcHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/randao',
    getEthV1BeaconStatesStateIdRandaoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_consolidations',
    getEthV1BeaconStatesStateIdPendingConsolidationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_deposits',
    getEthV1BeaconStatesStateIdPendingDepositsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_partial_withdrawals',
    getEthV1BeaconStatesStateIdPendingPartialWithdrawalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/proposer_lookahead',
    getEthV1BeaconStatesStateIdProposerLookaheadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_withdrawals',
    getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_payments',
    getEthV1BeaconStatesStateIdBuilderPendingPaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/headers',
    getEthV1BeaconHeadersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/headers/:block_id',
    getEthV1BeaconHeadersBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v2/beacon/blinded_blocks',
    postEthV2BeaconBlindedBlocksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v2/beacon/blocks',
    postEthV2BeaconBlocksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/execution_payload_bids',
    postEthV1BeaconExecutionPayloadBidsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/execution_payload_envelopes',
    postEthV1BeaconExecutionPayloadEnvelopesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/execution_payload_envelopes/:block_id',
    getEthV1BeaconExecutionPayloadEnvelopesBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/proposer_preferences',
    getEthV1BeaconProposerPreferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id',
    getEthV2BeaconBlocksBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/blocks/:block_id/root',
    getEthV1BeaconBlocksBlockIdRootHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id/attestations',
    getEthV2BeaconBlocksBlockIdAttestationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/blobs/:block_id',
    getEthV1BeaconBlobsBlockIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/debug/beacon/data_column_sidecars/:block_id',
    getEthV1DebugBeaconDataColumnSidecarsBlockIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/rewards/sync_committee/:block_id',
    postEthV1BeaconRewardsSyncCommitteeBlockIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/rewards/blocks/:block_id',
    getEthV1BeaconRewardsBlocksBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/rewards/attestations/:epoch',
    postEthV1BeaconRewardsAttestationsEpochHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/blinded_blocks/:block_id',
    getEthV1BeaconBlindedBlocksBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/light_client/bootstrap/:block_root',
    getEthV1BeaconLightClientBootstrapBlockRootHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/light_client/updates',
    getEthV1BeaconLightClientUpdatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/light_client/finality_update',
    getEthV1BeaconLightClientFinalityUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/light_client/optimistic_update',
    getEthV1BeaconLightClientOptimisticUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/beacon/pool/attestations',
    getEthV2BeaconPoolAttestationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v2/beacon/pool/attestations',
    postEthV2BeaconPoolAttestationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/pool/payload_attestations',
    getEthV1BeaconPoolPayloadAttestationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/pool/payload_attestations',
    postEthV1BeaconPoolPayloadAttestationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/beacon/pool/attester_slashings',
    getEthV2BeaconPoolAttesterSlashingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v2/beacon/pool/attester_slashings',
    postEthV2BeaconPoolAttesterSlashingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/pool/proposer_slashings',
    getEthV1BeaconPoolProposerSlashingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/pool/proposer_slashings',
    postEthV1BeaconPoolProposerSlashingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/pool/sync_committees',
    postEthV1BeaconPoolSyncCommitteesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/pool/voluntary_exits',
    getEthV1BeaconPoolVoluntaryExitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/pool/voluntary_exits',
    postEthV1BeaconPoolVoluntaryExitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/beacon/pool/bls_to_execution_changes',
    getEthV1BeaconPoolBlsToExecutionChangesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/beacon/pool/bls_to_execution_changes',
    postEthV1BeaconPoolBlsToExecutionChangesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/debug/beacon/states/:state_id',
    getEthV2DebugBeaconStatesStateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/debug/beacon/heads',
    getEthV2DebugBeaconHeadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/debug/fork_choice',
    getEthV1DebugForkChoiceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/debug/fork_choice',
    getEthV2DebugForkChoiceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/node/identity',
    getEthV1NodeIdentityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/node/peers',
    getEthV1NodePeersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/node/peers/:peer_id',
    getEthV1NodePeersPeerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/node/peer_count',
    getEthV1NodePeerCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/node/version',
    getEthV1NodeVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/node/version',
    getEthV2NodeVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/node/syncing',
    getEthV1NodeSyncingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/node/health',
    getEthV1NodeHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/config/fork_schedule',
    getEthV1ConfigForkScheduleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/config/spec',
    getEthV1ConfigSpecHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/config/deposit_contract',
    getEthV1ConfigDepositContractHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/duties/attester/:epoch',
    postEthV1ValidatorDutiesAttesterEpochHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/duties/proposer/:epoch',
    getEthV1ValidatorDutiesProposerEpochHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/validator/duties/proposer/:epoch',
    getEthV2ValidatorDutiesProposerEpochHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/duties/sync/:epoch',
    postEthV1ValidatorDutiesSyncEpochHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/duties/ptc/:epoch',
    postEthV1ValidatorDutiesPtcEpochHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v3/validator/blocks/:slot',
    getEthV3ValidatorBlocksSlotHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v4/validator/blocks/:slot',
    postEthV4ValidatorBlocksSlotHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/attestation_data',
    getEthV1ValidatorAttestationDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/payload_attestation_data',
    getEthV1ValidatorPayloadAttestationDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v2/validator/aggregate_attestation',
    getEthV2ValidatorAggregateAttestationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v2/validator/aggregate_and_proofs',
    postEthV2ValidatorAggregateAndProofsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/beacon_committee_subscriptions',
    postEthV1ValidatorBeaconCommitteeSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/sync_committee_subscriptions',
    postEthV1ValidatorSyncCommitteeSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/beacon_committee_selections',
    postEthV1ValidatorBeaconCommitteeSelectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/sync_committee_contribution',
    getEthV1ValidatorSyncCommitteeContributionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/sync_committee_selections',
    postEthV1ValidatorSyncCommitteeSelectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/contribution_and_proofs',
    postEthV1ValidatorContributionAndProofsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/prepare_beacon_proposer',
    postEthV1ValidatorPrepareBeaconProposerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/register_validator',
    postEthV1ValidatorRegisterValidatorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/proposer_preferences',
    postEthV1ValidatorProposerPreferencesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/builder_preferences',
    postEthV1ValidatorBuilderPreferencesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eth/v1/validator/liveness/:epoch',
    postEthV1ValidatorLivenessEpochHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/eth/v1/events',
    getEthV1EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
