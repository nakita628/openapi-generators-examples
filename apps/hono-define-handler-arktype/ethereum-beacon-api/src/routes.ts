import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BroadcastValidationSchema = type(
  "'gossip' | 'consensus' | 'consensus_and_equivocation'",
).describe('Level of validation that must be applied to a block before it is broadcast.')

export type BroadcastValidation = typeof BroadcastValidationSchema.infer

export const Uint64Schema = type('string')

export type Uint64 = typeof Uint64Schema.infer

export const ValidatorStatusSchema = type(
  "'pending_initialized' | 'pending_queued' | 'active_ongoing' | 'active_exiting' | 'active_slashed' | 'exited_unslashed' | 'exited_slashed' | 'withdrawal_possible' | 'withdrawal_done'",
).describe(
  "Possible statuses, where `current_epoch` is the epoch of the state and `balance` is `state.balances[index]`:\n- **pending_initialized** - When the first deposit is processed, but not enough funds are available (or not yet the end of the first epoch) to get validator into the activation queue; `validator.activation_eligibility_epoch == FAR_FUTURE_EPOCH`.\n- **pending_queued** - When validator is waiting to get activated, and have enough funds etc. while in the queue, validator activation epoch keeps changing until it gets to the front and make it through (finalization is a requirement here too); `validator.activation_eligibility_epoch < FAR_FUTURE_EPOCH` and `validator.activation_epoch > current_epoch`.\n- **active_ongoing** - When validator must be attesting, and have not initiated any exit; `validator.activation_epoch <= current_epoch` and `validator.exit_epoch == FAR_FUTURE_EPOCH`.\n- **active_exiting** - When validator is still active, but filed a voluntary request to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `not validator.slashed`.\n- **active_slashed** - When validator is still active, but have a slashed status and is scheduled to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `validator.slashed`.\n- **exited_unslashed** - When validator has reached regular exit epoch, not being slashed, and doesn't have to attest any more, but cannot withdraw yet; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `not validator.slashed`.\n- **exited_slashed** - When validator has reached regular exit epoch, but was slashed, have to wait for a longer withdrawal period; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `validator.slashed`.\n- **withdrawal_possible** - After validator has exited, a while later is permitted to move funds, and is truly out of the system; `validator.withdrawable_epoch <= current_epoch` and `balance != 0`.\n- **withdrawal_done** - (not possible in phase0, except slashing full balance) - actually having moved funds away; `validator.withdrawable_epoch <= current_epoch` and `balance == 0`.\n",
)

export type ValidatorStatus = typeof ValidatorStatusSchema.infer

export const RootSchema = type('string.hex').and(/^0x[a-fA-F0-9]{64}$/)

export type Root = typeof RootSchema.infer

export const ValidatorResponseSchema = type({
  index: Uint64Schema.describe('Index of validator in validator registry.'),
  balance: Uint64Schema.describe('Current validator balance in gwei.'),
  status: ValidatorStatusSchema,
  validator: type({
    pubkey: 'unknown',
    withdrawal_credentials: RootSchema.describe('Root of withdrawal credentials'),
    effective_balance: Uint64Schema.describe('Balance at stake in Gwei.'),
    slashed: type('boolean').describe('Was validator slashed (not longer active).'),
    activation_eligibility_epoch: Uint64Schema.describe('When criteria for activation were met.'),
    activation_epoch: Uint64Schema.describe(
      "Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated",
    ),
    exit_epoch: Uint64Schema.describe(
      "Epoch when validator exited. 'FAR_FUTURE_EPOCH' if not exited.",
    ),
    withdrawable_epoch: Uint64Schema.describe(
      "When validator can withdraw or transfer funds. 'FAR_FUTURE_EPOCH' if not defined",
    ),
  }).describe(
    'The [`Validator`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#validator) object from the CL spec.',
  ),
})

export type ValidatorResponse = typeof ValidatorResponseSchema.infer

export const ValidatorBalanceResponseSchema = type({
  index: Uint64Schema.describe('Index of validator in validator registry.'),
  balance: Uint64Schema.describe('Current validator balance in gwei.'),
})

export type ValidatorBalanceResponse = typeof ValidatorBalanceResponseSchema.infer

export const ValidatorIdentityResponseSchema = type({
  index: Uint64Schema.describe('Index of validator in validator registry.'),
  pubkey: type('unknown').describe('Public key of validator.'),
  activation_epoch: Uint64Schema.describe(
    "Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated",
  ),
})

export type ValidatorIdentityResponse = typeof ValidatorIdentityResponseSchema.infer

export const BuilderStatusSchema = type("'pending' | 'active' | 'exited'").describe(
  'Possible statuses:\n- **pending** - When builder has not exited and is not yet active; `builder.withdrawable_epoch == FAR_FUTURE_EPOCH` and `is_active_builder(state, index)` returns `False`.\n- **active** - When builder is active; `is_active_builder(state, index)` returns `True`, i.e. `builder.deposit_epoch < state.finalized_checkpoint.epoch` and `builder.withdrawable_epoch == FAR_FUTURE_EPOCH`.\n- **exited** - When builder has exited; `builder.withdrawable_epoch != FAR_FUTURE_EPOCH`.\n',
)

export type BuilderStatus = typeof BuilderStatusSchema.infer

export const ExecutionAddressSchema = type('string.hex')
  .and(/^0x[a-fA-F0-9]{40}$/)
  .describe('An address on the execution (Ethereum 1) network.')

export type ExecutionAddress = typeof ExecutionAddressSchema.infer

export const GloasBuilderSchema = type({
  pubkey: 'unknown',
  version: type('unknown').describe('Builder version.'),
  execution_address: ExecutionAddressSchema.describe(
    'Execution-layer address that receives builder withdrawals.',
  ),
  balance: Uint64Schema.describe('Current builder balance in gwei.'),
  deposit_epoch: Uint64Schema.describe('Epoch when the builder deposit was processed.'),
  withdrawable_epoch: Uint64Schema.describe(
    "Epoch when the builder can withdraw. 'FAR_FUTURE_EPOCH' if not exiting.",
  ),
}).describe(
  'The [`Builder`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builder) object from the CL Gloas spec.',
)

export type GloasBuilder = typeof GloasBuilderSchema.infer

export const BuilderResponseSchema = type({
  index: Uint64Schema.describe('Index of builder in builder registry.'),
  status: BuilderStatusSchema,
  builder: GloasBuilderSchema,
})

export type BuilderResponse = typeof BuilderResponseSchema.infer

export const CommitteeSchema = type({
  index: Uint64Schema.describe('Committee index at a slot'),
  slot: Uint64Schema,
  validators: type(Uint64Schema)
    .array()
    .describe('List of validator indices assigned to this committee'),
}).describe(
  'Group of validators assigned to attest at specific slot and that have the same committee index (shard in phase 1)',
)

export type Committee = typeof CommitteeSchema.infer

export const AttesterDutySchema = type({
  pubkey: 'unknown',
  validator_index: Uint64Schema.describe('Index of validator in validator registry'),
  committee_index: Uint64Schema.describe('The committee index'),
  committee_length: Uint64Schema.describe('Number of validators in committee'),
  committees_at_slot: Uint64Schema.describe('Number of committees at the provided slot'),
  validator_committee_index: Uint64Schema.describe('Index of validator in committee'),
  slot: Uint64Schema.describe('The slot at which the validator must attest.'),
})

export type AttesterDuty = typeof AttesterDutySchema.infer

export const ProposerDutySchema = type({
  pubkey: 'unknown',
  validator_index: Uint64Schema.describe('Index of validator in validator registry.'),
  slot: Uint64Schema.describe('The slot at which the validator must propose block.'),
})

export type ProposerDuty = typeof ProposerDutySchema.infer

export const PtcDutySchema = type({
  pubkey: 'unknown',
  validator_index: Uint64Schema.describe('Index of validator in validator registry.'),
  slot: Uint64Schema.describe('The slot at which the validator must perform PTC duties.'),
})

export type PtcDuty = typeof PtcDutySchema.infer

export const AltairSyncDutySchema = type({
  pubkey: 'unknown',
  validator_index: Uint64Schema.describe('Index of validator in validator registry.'),
  validator_sync_committee_indices: type(type(Uint64Schema).array())
    .and(type('unknown[] >= 1'))
    .describe('The indices of the validator in the sync committee.'),
})

export type AltairSyncDuty = typeof AltairSyncDutySchema.infer

export const SignatureSchema = type('string.hex').and(/^0x[a-fA-F0-9]{192}$/)

export type Signature = typeof SignatureSchema.infer

export const BeaconCommitteeSelectionSchema = type({
  validator_index: Uint64Schema.describe('Index of the validator'),
  slot: Uint64Schema.describe('The slot at which a validator is assigned to attest'),
  selection_proof: SignatureSchema.describe(
    'The `slot_signature` calculated by the validator for the upcoming attestation slot',
  ),
})

export type BeaconCommitteeSelection = typeof BeaconCommitteeSelectionSchema.infer

export const SyncCommitteeSelectionSchema = type({
  validator_index: Uint64Schema.describe('Index of the validator'),
  slot: Uint64Schema.describe(
    'The slot at which validator is assigned to produce a sync committee contribution',
  ),
  subcommittee_index: Uint64Schema.describe('SubcommitteeIndex to which the validator is assigned'),
  selection_proof: SignatureSchema.describe(
    'The `slot_signature` calculated by the validator for the upcoming sync committee slot',
  ),
})

export type SyncCommitteeSelection = typeof SyncCommitteeSelectionSchema.infer

export const ForkVersionSchema = type('string.hex')
  .and(/^0x[a-fA-F0-9]{8}$/)
  .describe('a fork version number')

export type ForkVersion = typeof ForkVersionSchema.infer

export const ForkSchema = type({
  previous_version: ForkVersionSchema,
  current_version: ForkVersionSchema,
  epoch: Uint64Schema,
}).describe(
  'The [`Fork`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object from the CL spec.',
)

export type Fork = typeof ForkSchema.infer

export const CheckpointSchema = type({ epoch: Uint64Schema, root: RootSchema }).describe(
  'The [`Checkpoint`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#checkpoint) object from the CL spec.',
)

export type Checkpoint = typeof CheckpointSchema.infer

export const PeerIdSchema = type('string').describe(
  'Cryptographic hash of a peer’s public key. [Read more](https://docs.libp2p.io/concepts/peer-id/)',
)

export type PeerId = typeof PeerIdSchema.infer

export const NetworkIdentitySchema = type({
  peer_id: PeerIdSchema,
  enr: type('string').describe(
    'Ethereum node record. [Read more](https://eips.ethereum.org/EIPS/eip-778)',
  ),
  p2p_addresses: type(
    type('string').describe(
      "Node's addresses on which eth2 RPC requests are served. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
    ),
  ).array(),
  discovery_addresses: type(
    type('unknown').describe(
      "Node's addresses on which is listening for discv5 requests. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
    ),
  ).array(),
  metadata: type({
    seq_number: Uint64Schema.describe(
      "Uint64 starting at 0 used to version the node's metadata. If any other field in the local MetaData changes, the node MUST increment seq_number by 1.",
    ),
    attnets: type('unknown').describe(
      "Bitvector representing the node's persistent attestation subnet subscriptions.",
    ),
    'syncnets?': type('unknown').describe(
      "Bitvector representing the node's sync committee subnet subscriptions. This metadata is not present in phase0, but will be present in Altair.",
    ),
    'custody_group_count?': Uint64Schema.describe(
      "Uint64 representing the node's custody group count. The metadata is present from the Fulu fork.",
    ),
  }).describe(
    'Based on eth2 [Metadata object](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/p2p-interface.md#metadata)',
  ),
})

export type NetworkIdentity = typeof NetworkIdentitySchema.infer

export const PeerConnectionStateSchema = type(
  "'disconnected' | 'connecting' | 'connected' | 'disconnecting'",
)

export type PeerConnectionState = typeof PeerConnectionStateSchema.infer

export const PeerConnectionDirectionSchema = type("'inbound' | 'outbound'")

export type PeerConnectionDirection = typeof PeerConnectionDirectionSchema.infer

export const PeerSchema = type({
  peer_id: PeerIdSchema,
  enr: 'null | unknown',
  last_seen_p2p_address: type('unknown').describe('Multiaddrs used in last peer connection.'),
  state: PeerConnectionStateSchema,
  direction: PeerConnectionDirectionSchema,
})

export type Peer = typeof PeerSchema.infer

export const GenesisTimeSchema = type('string').describe(
  'The genesis_time configured for the beacon node, which is the unix time in seconds at which the Eth2.0 chain began.',
)

export type GenesisTime = typeof GenesisTimeSchema.infer

export const VersionSchema = type('string').describe(
  'A string which uniquely identifies the client implementation and its version; similar to [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3).',
)

export type Version = typeof VersionSchema.infer

export const ClientVersionV1Schema = type({
  code: type
    .enumerated(
      'BU',
      'CN',
      'EJ',
      'EG',
      'EX',
      'GE',
      'GR',
      'LA',
      'LH',
      'LS',
      'NM',
      'NB',
      'NE',
      'TE',
      'TK',
      'PM',
      'RH',
    )
    .describe(
      'A two-character client code that uniquely maps to a client name as defined in the [Engine API](https://github.com/ethereum/execution-apis/blob/1ca0818569467cff85b7f41372f22e728d5daa14/src/engine/identification.md#clientcode).',
    ),
  name: type('string').describe(
    'Human-readable name of the client, e.g. `Lighthouse` or `go-ethereum`.',
  ),
  version: type('string').describe(
    'The version string of the current implementation e.g. `v4.6.0` or `1.0.0-alpha.1` or `1.0.0+20130313144700`.',
  ),
  commit: type('string.hex')
    .and(/^0x[a-fA-F0-9]{8}$/)
    .describe(
      '4 bytes - first four bytes of the latest commit hash of this build e.g. `0xfa4ff922`.',
    ),
}).describe(
  'A structure which uniquely identifies a client implementation and its version. Mirrors the client version specification in the [Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).',
)

export type ClientVersionV1 = typeof ClientVersionV1Schema.infer

export const DependentRootSchema = type('string.hex')
  .and(/^0x[a-fA-F0-9]{64}$/)
  .describe('The block root that this response is dependent on.')

export type DependentRoot = typeof DependentRootSchema.infer

export const ExecutionOptimisticSchema = type('boolean').describe(
  'True if the response references an unverified execution payload. Optimistic information may be invalidated at a later time. If the field is not present, assume the False value.',
)

export type ExecutionOptimistic = typeof ExecutionOptimisticSchema.infer

export const FinalizedSchema = type('boolean').describe(
  'True if the response references the finalized history of the chain, as determined by fork choice. If the field is not present, additional calls are necessary to compare the epoch of the requested information with the finalized checkpoint.',
)

export type Finalized = typeof FinalizedSchema.infer

export const GraffitiSchema = type('string.hex').and(/^0x[a-fA-F0-9]{64}$/)

export type Graffiti = typeof GraffitiSchema.infer

export const ErrorMessageSchema = type({
  code: type('number').describe(
    'Either specific error code in case of invalid request or http status code',
  ),
  message: type('string').describe('Message describing error'),
  'stacktraces?': type('string[]').describe(
    'Optional stacktraces, sent when node is in debug mode',
  ),
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const IndexedErrorMessageSchema = type({
  code: type('number').describe(
    'Either specific error code in case of invalid request or http status code',
  ),
  message: type('string').describe('Message describing error'),
  failures: type(
    type({
      index: type('number').describe('Index of item in the request list that caused the error'),
      message: type('string').describe('Message describing error'),
    }),
  )
    .array()
    .describe('List of individual items that have failed'),
})

export type IndexedErrorMessage = typeof IndexedErrorMessageSchema.infer

export const Phase0AttestationDataSchema = type({
  slot: Uint64Schema,
  index: Uint64Schema,
  beacon_block_root: RootSchema.describe('LMD GHOST vote.'),
  source: CheckpointSchema,
  target: CheckpointSchema,
}).describe(
  'The [`AttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestationdata) object from the CL spec.',
)

export type Phase0AttestationData = typeof Phase0AttestationDataSchema.infer

export const Phase0BeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: 'unknown',
  block_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  state_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  historical_roots: type(RootSchema)
    .array()
    .describe('Variable length list, maximum 16777216 items'),
  eth1_data: 'unknown',
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Variable length list, maximum 1099511627776 items'),
  balances: type(Uint64Schema)
    .array()
    .describe('Validator balances in gwei. Variable length list, maximum 1099511627776 items'),
  randao_mixes: type('unknown[]').describe('Fixed length of 65536 items'),
  slashings: type(Uint64Schema)
    .array()
    .describe('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
  previous_epoch_attestations: 'unknown[]',
  current_epoch_attestations: type(
    type({
      aggregation_bits: type('string.hex')
        .and(/^0x[a-fA-F0-9]{2,}$/)
        .describe('Attester aggregation bits.'),
      data: Phase0AttestationDataSchema,
      inclusion_delay: Uint64Schema,
      proposer_index: Uint64Schema,
    }).describe(
      'The [`PendingAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#pendingattestation) object from the CL spec.',
    ),
  ).array(),
  justification_bits: type('unknown').describe('Bit set for every recent justified epoch'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beacon-state) object from the CL spec.',
)

export type Phase0BeaconState = typeof Phase0BeaconStateSchema.infer

export const Phase0SignedBeaconBlockHeaderSchema = type({
  message: 'unknown',
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblockheader) object envelope from the CL spec.',
)

export type Phase0SignedBeaconBlockHeader = typeof Phase0SignedBeaconBlockHeaderSchema.infer

export const Phase0ProposerSlashingSchema = type({
  signed_header_1: Phase0SignedBeaconBlockHeaderSchema,
  signed_header_2: Phase0SignedBeaconBlockHeaderSchema,
}).describe(
  'The [`ProposerSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#proposerslashing) object from the CL spec.',
)

export type Phase0ProposerSlashing = typeof Phase0ProposerSlashingSchema.infer

export const Phase0AttesterSlashingSchema = type({
  attestation_1: type({
    attesting_indices: type(type(Uint64Schema).array())
      .and(type('unknown[] <= 2048'))
      .describe('Attesting validator indices'),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.describe(
      'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
    ),
  }).describe(
    'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#indexedattestation) object from the CL spec.',
  ),
  attestation_2:
    Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf3PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
}).describe(
  'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attesterslashing) object from the CL spec.',
)

export type Phase0AttesterSlashing = typeof Phase0AttesterSlashingSchema.infer

export const Phase0AttestationSchema = type({
  aggregation_bits: type('unknown').describe('Attester aggregation bits.'),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.describe('BLS aggregate signature.'),
}).describe(
  'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestation) object from the CL spec.',
)

export type Phase0Attestation = typeof Phase0AttestationSchema.infer

export const Phase0SignedVoluntaryExitSchema = type({
  message: type({
    epoch: Uint64Schema.describe('Minimum epoch for processing exit.'),
    validator_index: Uint64Schema.describe('Index of the exiting validator.'),
  }).describe(
    'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
  ),
  signature: SignatureSchema,
}).describe(
  'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
)

export type Phase0SignedVoluntaryExit = typeof Phase0SignedVoluntaryExitSchema.infer

export const Phase0BeaconBlockSchema = type(
  type({
    slot: Uint64Schema.describe('The slot to which this block corresponds.'),
    proposer_index: Uint64Schema.describe('Index of validator in validator registry.'),
    parent_root: RootSchema.describe('The signing merkle root of the parent `BeaconBlock`.'),
    state_root: RootSchema.describe(
      'The tree hash merkle root of the `BeaconState` for the `BeaconBlock`.',
    ),
  }),
)
  .and(
    type({
      body: type({
        randao_reveal: SignatureSchema.describe(
          'The RanDAO reveal value provided by the validator.',
        ),
        eth1_data: 'unknown',
        graffiti: GraffitiSchema,
        proposer_slashings: type(Phase0ProposerSlashingSchema).array(),
        attester_slashings: type(Phase0AttesterSlashingSchema).array(),
        attestations: type(Phase0AttestationSchema).array(),
        deposits: 'unknown[]',
        voluntary_exits: type(Phase0SignedVoluntaryExitSchema).array(),
      }).describe(
        'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockbody) object from the CL spec.',
      ),
    }),
  )
  .describe(
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL spec.',
  )

export type Phase0BeaconBlock = typeof Phase0BeaconBlockSchema.infer

export const Phase0SignedBeaconBlockSchema = type({
  message: Phase0BeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL spec.',
)

export type Phase0SignedBeaconBlock = typeof Phase0SignedBeaconBlockSchema.infer

export const Phase0SignedAggregateAndProofSchema = type({
  message: type(
    type({ aggregator_index: Uint64Schema, aggregate: Phase0AttestationSchema }).describe(
      'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#aggregateandproof) without selection_proof',
    ),
  ).and(type({ selection_proof: SignatureSchema })),
  signature: SignatureSchema,
}).describe(
  'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#signedaggregateandproof) object',
)

export type Phase0SignedAggregateAndProof = typeof Phase0SignedAggregateAndProofSchema.infer

export const AltairBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type({
        randao_reveal: SignatureSchema.describe(
          'The RanDAO reveal value provided by the validator.',
        ),
        eth1_data: 'unknown',
        graffiti: GraffitiSchema,
        proposer_slashings: type(Phase0ProposerSlashingSchema).array(),
        attester_slashings: type(Phase0AttesterSlashingSchema).array(),
        attestations: type(Phase0AttestationSchema).array(),
        deposits: 'unknown[]',
        voluntary_exits: type(Phase0SignedVoluntaryExitSchema).array(),
        sync_aggregate: 'unknown',
      }).describe(
        'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconblockbody) object from the CL Altair spec.',
      ),
    }),
  )
  .describe(
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Altair spec.',
  )

export type AltairBeaconBlock = typeof AltairBeaconBlockSchema.infer

export const AltairSignedBeaconBlockSchema = type({
  message: AltairBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Altair spec.',
)

export type AltairSignedBeaconBlock = typeof AltairSignedBeaconBlockSchema.infer

export const AltairLightClientBootstrapSchema = type({
  header: type({ beacon: 'unknown' }),
  current_sync_committee: 'unknown',
  current_sync_committee_branch: 'unknown',
})

export type AltairLightClientBootstrap = typeof AltairLightClientBootstrapSchema.infer

export const AltairLightClientUpdateSchema = type({
  attested_header: 'unknown',
  next_sync_committee: 'unknown',
  next_sync_committee_branch: 'unknown',
  finalized_header: 'unknown',
  finality_branch: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type AltairLightClientUpdate = typeof AltairLightClientUpdateSchema.infer

export const AltairLightClientFinalityUpdateSchema = type({
  attested_header: 'unknown',
  finalized_header: 'unknown',
  finality_branch: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type AltairLightClientFinalityUpdate = typeof AltairLightClientFinalityUpdateSchema.infer

export const AltairLightClientOptimisticUpdateSchema = type({
  attested_header: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type AltairLightClientOptimisticUpdate = typeof AltairLightClientOptimisticUpdateSchema.infer

export const AltairBeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: 'unknown',
  block_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  state_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  historical_roots: type(RootSchema)
    .array()
    .describe('Variable length list, maximum 16777216 items'),
  eth1_data: 'unknown',
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Variable length list, maximum 1099511627776 items'),
  balances: type(Uint64Schema)
    .array()
    .describe('Validator balances in gwei. Variable length list, maximum 1099511627776 items'),
  randao_mixes: type('unknown[]').describe('Fixed length of 65536 items'),
  slashings: type(Uint64Schema)
    .array()
    .describe('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
  previous_epoch_participation: 'unknown',
  current_epoch_participation: 'unknown',
  justification_bits: type('unknown').describe('Bit set for every recent justified epoch'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: type(Uint64Schema)
    .array()
    .describe(
      'Per-validator inactivity scores. New in Altair. Variable length list, maximum 1099511627776 items',
    ),
  current_sync_committee: 'unknown',
  next_sync_committee: 'unknown',
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconstate) object from the CL Altair spec.',
)

export type AltairBeaconState = typeof AltairBeaconStateSchema.infer

export const AltairSyncCommitteeSignatureSchema = type({
  slot: Uint64Schema,
  beacon_block_root: RootSchema,
  validator_index: Uint64Schema,
  signature: SignatureSchema,
})

export type AltairSyncCommitteeSignature = typeof AltairSyncCommitteeSignatureSchema.infer

export const AltairSyncCommitteeSubscriptionSchema = type({
  validator_index: Uint64Schema,
  sync_committee_indices: type(Uint64Schema).array(),
  until_epoch: Uint64Schema.describe(
    'The final epoch (exclusive value) that the specified validator requires the subscription for.',
  ),
})

export type AltairSyncCommitteeSubscription = typeof AltairSyncCommitteeSubscriptionSchema.infer

export const AltairSyncCommitteeContributionSchema = type({
  slot: Uint64Schema.describe(
    'The slot at which the validator is providing a sync committee contribution.',
  ),
  beacon_block_root: RootSchema.describe('Block root for this contribution.'),
  subcommittee_index: Uint64Schema.describe(
    'The index of the subcommittee that the contribution pertains to.',
  ),
  aggregation_bits: type('unknown').describe(
    'A bit is set if a signature from the validator at the corresponding index in the subcommittee is present in the aggregate `signature`.',
  ),
  signature: SignatureSchema.describe(
    'Signature by the validator(s) over the block root of `slot`',
  ),
})

export type AltairSyncCommitteeContribution = typeof AltairSyncCommitteeContributionSchema.infer

export const AltairContributionAndProofSchema = type({
  aggregator_index: Uint64Schema.describe('Index of validator in validator registry.'),
  selection_proof: SignatureSchema,
  contribution: AltairSyncCommitteeContributionSchema,
})

export type AltairContributionAndProof = typeof AltairContributionAndProofSchema.infer

export const AltairSignedContributionAndProofSchema = type({
  message: AltairContributionAndProofSchema,
  signature: SignatureSchema,
})

export type AltairSignedContributionAndProof = typeof AltairSignedContributionAndProofSchema.infer

export const AltairSyncCommitteeSchema = type({
  validators: type(Uint64Schema)
    .array()
    .describe('all of the validator indices in the current sync committee'),
  validator_aggregates: type(
    type('unknown').describe('Subcommittee slices of the current sync committee'),
  ).array(),
})

export type AltairSyncCommittee = typeof AltairSyncCommitteeSchema.infer

export const BellatrixBeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: 'unknown',
  block_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  state_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  historical_roots: type(RootSchema)
    .array()
    .describe('Variable length list, maximum 16777216 items'),
  eth1_data: 'unknown',
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Variable length list, maximum 1099511627776 items'),
  balances: type(Uint64Schema)
    .array()
    .describe('Validator balances in Gwei. Variable length list, maximum 1099511627776 items'),
  randao_mixes: type('unknown[]').describe('Fixed length of 65536 items'),
  slashings: type(Uint64Schema)
    .array()
    .describe('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
  previous_epoch_participation: 'unknown',
  current_epoch_participation: 'unknown',
  justification_bits: type('unknown').describe('Bit set for every recent justified epoch'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: type(Uint64Schema)
    .array()
    .describe(
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    ),
  current_sync_committee: 'unknown',
  next_sync_committee: 'unknown',
  latest_execution_payload_header: type('unknown')
    .and(type({ transactions_root: RootSchema }))
    .describe(
      'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayloadheader) object from the CL Bellatrix spec.',
    ),
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconstate) object from the Eth2.0 Bellatrix spec.',
)

export type BellatrixBeaconState = typeof BellatrixBeaconStateSchema.infer

export const BellatrixBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type(
        type({
          randao_reveal: SignatureSchema.describe(
            'The RanDAO reveal value provided by the validator.',
          ),
          eth1_data: 'unknown',
          graffiti: GraffitiSchema,
          proposer_slashings: type(Phase0ProposerSlashingSchema).array(),
          attester_slashings: type(Phase0AttesterSlashingSchema).array(),
          attestations: type(Phase0AttestationSchema).array(),
          deposits: 'unknown[]',
          voluntary_exits: type(Phase0SignedVoluntaryExitSchema).array(),
          sync_aggregate: 'unknown',
        }).describe(
          'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec.',
        ),
      ).and(
        type({
          execution_payload: type(
            type({
              parent_hash: 'unknown',
              fee_recipient: ExecutionAddressSchema,
              state_root: RootSchema,
              receipts_root: RootSchema,
              logs_bloom: 'unknown',
              prev_randao: 'unknown',
              block_number: Uint64Schema,
              gas_limit: Uint64Schema,
              gas_used: Uint64Schema,
              timestamp: Uint64Schema,
              extra_data: 'unknown',
              base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
              block_hash: 'unknown',
            }).describe(
              'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayload) object from the CL Bellatrix spec.',
            ),
          ).and(type({ transactions: 'unknown' })),
        }),
      ),
    }),
  )
  .describe(
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec.',
  )

export type BellatrixBeaconBlock = typeof BellatrixBeaconBlockSchema.infer

export const BellatrixSignedBeaconBlockSchema = type({
  message: BellatrixBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec.',
)

export type BellatrixSignedBeaconBlock = typeof BellatrixSignedBeaconBlockSchema.infer

export const BellatrixBlindedBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type('unknown')
        .and(type({ execution_payload_header: 'unknown' }))
        .describe(
          'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec, which contains a transactions root rather than a full transactions list.',
        ),
    }),
  )
  .describe(
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  )

export type BellatrixBlindedBeaconBlock = typeof BellatrixBlindedBeaconBlockSchema.infer

export const BellatrixSignedBlindedBeaconBlockSchema = type({
  message: BellatrixBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
)

export type BellatrixSignedBlindedBeaconBlock = typeof BellatrixSignedBlindedBeaconBlockSchema.infer

export const ConsensusVersionSchema = type(
  "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
)

export type ConsensusVersion = typeof ConsensusVersionSchema.infer

export const SignedValidatorRegistrationSchema = type({
  message: type({
    fee_recipient: ExecutionAddressSchema.describe('Address to receive fees from the block.'),
    gas_limit: Uint64Schema.describe('Preferred gas limit of validator.'),
    timestamp: Uint64Schema.describe('Unix timestamp of registration.'),
    pubkey: type('unknown').describe('BLS public key of validator.'),
  }).describe('The `ValidatorRegistration` object from the Builder API specification.'),
  signature: SignatureSchema,
}).describe('The `SignedValidatorRegistration` object from the Builder API specification.')

export type SignedValidatorRegistration = typeof SignedValidatorRegistrationSchema.infer

export const CapellaBeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: 'unknown',
  block_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  state_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  historical_roots: type(RootSchema)
    .array()
    .describe(
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    ),
  eth1_data: 'unknown',
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Variable length list, maximum 1099511627776 items'),
  balances: type(Uint64Schema)
    .array()
    .describe('Validator balances in gwei. Variable length list, maximum 1099511627776 items'),
  randao_mixes: type('unknown[]').describe('Fixed length of 65536 items'),
  slashings: type(Uint64Schema)
    .array()
    .describe('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
  previous_epoch_participation: 'unknown',
  current_epoch_participation: 'unknown',
  justification_bits: type('unknown').describe('Bit set for every recent justified epoch'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: type(Uint64Schema)
    .array()
    .describe(
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    ),
  current_sync_committee: 'unknown',
  next_sync_committee: 'unknown',
  latest_execution_payload_header: type('unknown')
    .and(type({ transactions_root: RootSchema, withdrawals_root: RootSchema }))
    .describe(
      'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayloadheader) object from the CL Capella spec.',
    ),
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: type('unknown[]').describe('Variable length list, maximum 16777216 items'),
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconstate) object from the Eth2.0 Capella spec.',
)

export type CapellaBeaconState = typeof CapellaBeaconStateSchema.infer

export const CapellaSignedBLSToExecutionChangeSchema = type({
  message: type({
    validator_index: Uint64Schema.describe(
      'Index of the validator for which credentials will be changed.',
    ),
    from_bls_pubkey: type('unknown').describe('Public key of existing credentials.'),
    to_execution_address: ExecutionAddressSchema.describe(
      'Execution address to which the credentials will be changed.',
    ),
  }).describe(
    'The [`BLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#blstoexecutionchange) object from the CL spec.',
  ),
  signature: SignatureSchema,
}).describe(
  'The [`SignedBLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#signedblstoexecutionchange) object from the CL spec.',
)

export type CapellaSignedBLSToExecutionChange = typeof CapellaSignedBLSToExecutionChangeSchema.infer

export const CapellaWithdrawalSchema = type({
  index: Uint64Schema.describe('The index of the withdrawal.'),
  validator_index: Uint64Schema.describe('The index of the withdrawing validator.'),
  address: ExecutionAddressSchema.describe('The address to which the withdrawal is credited.'),
  amount: Uint64Schema.describe('The value withdrawn (gwei).'),
})

export type CapellaWithdrawal = typeof CapellaWithdrawalSchema.infer

export const CapellaBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type(
        type({
          randao_reveal: SignatureSchema.describe(
            'The RanDAO reveal value provided by the validator.',
          ),
          eth1_data: 'unknown',
          graffiti: GraffitiSchema,
          proposer_slashings: type(Phase0ProposerSlashingSchema).array(),
          attester_slashings: type(Phase0AttesterSlashingSchema).array(),
          attestations: type(Phase0AttestationSchema).array(),
          deposits: 'unknown[]',
          voluntary_exits: type(Phase0SignedVoluntaryExitSchema).array(),
          sync_aggregate: 'unknown',
          bls_to_execution_changes: type(CapellaSignedBLSToExecutionChangeSchema).array(),
        }).describe(
          'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec.',
        ),
      ).and(
        type({
          execution_payload: type(
            type({
              parent_hash: 'unknown',
              fee_recipient: ExecutionAddressSchema,
              state_root: RootSchema,
              receipts_root: RootSchema,
              logs_bloom: 'unknown',
              prev_randao: 'unknown',
              block_number: Uint64Schema,
              gas_limit: Uint64Schema,
              gas_used: Uint64Schema,
              timestamp: Uint64Schema,
              extra_data: 'unknown',
              base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
              block_hash: 'unknown',
            }).describe(
              'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayload) object from the CL Capella spec.',
            ),
          ).and(
            type({
              transactions: type(
                type(
                  type('string.hex')
                    .and(/^0x[a-fA-F0-9]{0,2147483648}$/)
                    .describe('A transaction on the execution (Ethereum 1) network.'),
                ).array(),
              ).and(type('unknown[] <= 1048576')),
              withdrawals: type(type(CapellaWithdrawalSchema).array()).and(type('unknown[] <= 16')),
            }),
          ),
        }),
      ),
    }),
  )
  .describe(
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec.',
  )

export type CapellaBeaconBlock = typeof CapellaBeaconBlockSchema.infer

export const CapellaSignedBeaconBlockSchema = type({
  message: CapellaBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec.',
)

export type CapellaSignedBeaconBlock = typeof CapellaSignedBeaconBlockSchema.infer

export const CapellaBlindedBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type('unknown')
        .and(type({ execution_payload_header: 'unknown' }))
        .describe(
          'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec, which contains a transactions root rather than a full transactions list.',
        ),
    }),
  )
  .describe(
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  )

export type CapellaBlindedBeaconBlock = typeof CapellaBlindedBeaconBlockSchema.infer

export const CapellaSignedBlindedBeaconBlockSchema = type({
  message: CapellaBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
)

export type CapellaSignedBlindedBeaconBlock = typeof CapellaSignedBlindedBeaconBlockSchema.infer

export const CapellaLightClientBootstrapSchema = type({
  header: type({
    beacon: 'unknown',
    execution: 'unknown',
    execution_branch:
      Paths1eth1v11beacon1lightClient1updatesGetResponses200ContentApplication1jsonSchemaItemsPropertiesDataAnyOf1PropertiesAttestedHeaderPropertiesExecutionBranch,
  }),
  current_sync_committee: 'unknown',
  current_sync_committee_branch: 'unknown',
})

export type CapellaLightClientBootstrap = typeof CapellaLightClientBootstrapSchema.infer

export const CapellaLightClientUpdateSchema = type({
  attested_header: 'unknown',
  next_sync_committee: 'unknown',
  next_sync_committee_branch: 'unknown',
  finalized_header: 'unknown',
  finality_branch: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type CapellaLightClientUpdate = typeof CapellaLightClientUpdateSchema.infer

export const CapellaLightClientFinalityUpdateSchema = type({
  attested_header: 'unknown',
  finalized_header: 'unknown',
  finality_branch: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type CapellaLightClientFinalityUpdate = typeof CapellaLightClientFinalityUpdateSchema.infer

export const CapellaLightClientOptimisticUpdateSchema = type({
  attested_header: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type CapellaLightClientOptimisticUpdate =
  typeof CapellaLightClientOptimisticUpdateSchema.infer

export const DenebBeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: 'unknown',
  block_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  state_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  historical_roots: type(RootSchema)
    .array()
    .describe(
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    ),
  eth1_data: 'unknown',
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Variable length list, maximum 1099511627776 items'),
  balances: type(Uint64Schema)
    .array()
    .describe('Validator balances in gwei. Variable length list, maximum 1099511627776 items'),
  randao_mixes: type('unknown[]').describe('Fixed length of 65536 items'),
  slashings: type(Uint64Schema)
    .array()
    .describe('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
  previous_epoch_participation: 'unknown',
  current_epoch_participation: 'unknown',
  justification_bits: type('unknown').describe('Bit set for every recent justified epoch'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: type(Uint64Schema)
    .array()
    .describe(
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    ),
  current_sync_committee: 'unknown',
  next_sync_committee: 'unknown',
  latest_execution_payload_header: 'unknown',
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: type('unknown[]').describe('Variable length list, maximum 16777216 items'),
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/deneb/beacon-chain.md#beaconstate) object from the Eth2.0 Deneb spec.',
)

export type DenebBeaconState = typeof DenebBeaconStateSchema.infer

export const DenebBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type('unknown').and(
        type({
          execution_payload:
            Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayload,
        }),
      ),
    }),
  )
  .describe(
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec.',
  )

export type DenebBeaconBlock = typeof DenebBeaconBlockSchema.infer

export const BlobSchema = type('string.hex')
  .and(/^0x[a-fA-F0-9]{262144}$/)
  .describe(
    'A blob is `FIELD_ELEMENTS_PER_BLOB * size_of(BLSFieldElement) = 4096 * 32 = 131072` bytes (`DATA`) representing a Blob as defined in Deneb',
  )

export type Blob = typeof BlobSchema.infer

export const BlobsSchema = type(type(BlobSchema).array()).and(type('0 <= unknown[] <= 4096'))

export type Blobs = typeof BlobsSchema.infer

export const DenebBlockContentsSchema = type({
  block: DenebBeaconBlockSchema,
  kzg_proofs: 'unknown',
  blobs: BlobsSchema,
}).describe('The required object for block production according to the Deneb CL spec.')

export type DenebBlockContents = typeof DenebBlockContentsSchema.infer

export const DenebSignedBeaconBlockSchema = type({
  message: DenebBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec.',
)

export type DenebSignedBeaconBlock = typeof DenebSignedBeaconBlockSchema.infer

export const DenebSignedBlockContentsSchema = type({
  signed_block: DenebSignedBeaconBlockSchema,
  kzg_proofs: 'unknown',
  blobs: BlobsSchema,
}).describe('The required signed components of block production according to the Deneb CL spec.')

export type DenebSignedBlockContents = typeof DenebSignedBlockContentsSchema.infer

export const DenebBlindedBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type(
        type({
          randao_reveal: type(SignatureSchema).and(
            type('unknown').describe('The RANDAO reveal value provided by the validator.'),
          ),
          eth1_data: 'unknown',
          graffiti: GraffitiSchema,
          proposer_slashings: type(Phase0ProposerSlashingSchema).array(),
          attester_slashings: type(Phase0AttesterSlashingSchema).array(),
          attestations: type(Phase0AttestationSchema).array(),
          deposits: 'unknown[]',
          voluntary_exits: type(Phase0SignedVoluntaryExitSchema).array(),
          sync_aggregate: 'unknown',
          bls_to_execution_changes: type(CapellaSignedBLSToExecutionChangeSchema).array(),
          blob_kzg_commitments: 'unknown[]',
        }).describe(
          'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec.',
        ),
      )
        .and(type({ execution_payload_header: 'unknown' }))
        .describe(
          'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec, which contains a transactions root rather than a full transactions list.',
        ),
    }),
  )
  .describe(
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  )

export type DenebBlindedBeaconBlock = typeof DenebBlindedBeaconBlockSchema.infer

export const DenebSignedBlindedBeaconBlockSchema = type({
  message: DenebBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
)

export type DenebSignedBlindedBeaconBlock = typeof DenebSignedBlindedBeaconBlockSchema.infer

export const DenebLightClientBootstrapSchema = type({
  header: 'unknown',
  current_sync_committee: 'unknown',
  current_sync_committee_branch: type(
    type(
      RootSchema.describe(
        'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
      ),
    ).array(),
  ).and(type('unknown[] == 5')),
})

export type DenebLightClientBootstrap = typeof DenebLightClientBootstrapSchema.infer

export const DenebLightClientUpdateSchema = type({
  attested_header: 'unknown',
  next_sync_committee: 'unknown',
  next_sync_committee_branch: type(
    type(
      RootSchema.describe(
        'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
      ),
    ).array(),
  ).and(type('unknown[] == 5')),
  finalized_header: 'unknown',
  finality_branch: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type DenebLightClientUpdate = typeof DenebLightClientUpdateSchema.infer

export const DenebLightClientFinalityUpdateSchema = type({
  attested_header: 'unknown',
  finalized_header: 'unknown',
  finality_branch: type(
    type(
      RootSchema.describe(
        'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
      ),
    ).array(),
  ).and(type('unknown[] == 6')),
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type DenebLightClientFinalityUpdate = typeof DenebLightClientFinalityUpdateSchema.infer

export const DenebLightClientOptimisticUpdateSchema = type({
  attested_header: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type DenebLightClientOptimisticUpdate = typeof DenebLightClientOptimisticUpdateSchema.infer

export const VersionedHashSchema = type('string.hex')
  .and(/^0x[a-fA-F0-9]{64}$/)
  .describe('A versioned hash used to identify a Blob.')

export type VersionedHash = typeof VersionedHashSchema.infer

export const ElectraPendingDepositSchema = type({
  pubkey: type('unknown').describe('BLS public key of validator.'),
  withdrawal_credentials: RootSchema.describe('The withdrawal credentials.'),
  amount: Uint64Schema.describe('The value to be deposited (gwei).'),
  signature: SignatureSchema,
  slot: Uint64Schema.describe('The slot at which the deposit request was processed.'),
}).describe(
  'The [`PendingDeposit`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingdeposit) object from the CL Electra spec.',
)

export type ElectraPendingDeposit = typeof ElectraPendingDepositSchema.infer

export const ElectraPendingDepositsSchema = type(type(ElectraPendingDepositSchema).array())
  .and(type('unknown[] <= 134217728'))
  .describe('List of pending deposits.')

export type ElectraPendingDeposits = typeof ElectraPendingDepositsSchema.infer

export const ElectraPendingPartialWithdrawalSchema = type({
  validator_index: Uint64Schema.describe('Index of validator in validator registry.'),
  amount: Uint64Schema.describe('The value to be withdrawn (gwei).'),
  withdrawable_epoch: Uint64Schema.describe('The epoch when the amount is withdrawable.'),
}).describe(
  'The [`PendingPartialWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingpartialwithdrawal) object from the CL Electra spec.',
)

export type ElectraPendingPartialWithdrawal = typeof ElectraPendingPartialWithdrawalSchema.infer

export const ElectraPendingPartialWithdrawalsSchema = type(
  type(ElectraPendingPartialWithdrawalSchema).array(),
)
  .and(type('unknown[] <= 134217728'))
  .describe('List of pending partial withdrawals.')

export type ElectraPendingPartialWithdrawals = typeof ElectraPendingPartialWithdrawalsSchema.infer

export const ElectraPendingConsolidationSchema = type({
  source_index: Uint64Schema.describe('Index of validator to consolidate from.'),
  target_index: Uint64Schema.describe('Index of validator to consolidate to.'),
}).describe(
  'The [`PendingConsolidation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingconsolidation) object from the CL Electra spec.',
)

export type ElectraPendingConsolidation = typeof ElectraPendingConsolidationSchema.infer

export const ElectraPendingConsolidationsSchema = type(
  type(ElectraPendingConsolidationSchema).array(),
)
  .and(type('unknown[] <= 262144'))
  .describe('List of pending consolidations.')

export type ElectraPendingConsolidations = typeof ElectraPendingConsolidationsSchema.infer

export const ElectraBeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: 'unknown',
  block_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  state_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  historical_roots: type(RootSchema)
    .array()
    .describe(
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    ),
  eth1_data: 'unknown',
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Variable length list, maximum 1099511627776 items'),
  balances: type(Uint64Schema)
    .array()
    .describe('Validator balances in gwei. Variable length list, maximum 1099511627776 items'),
  randao_mixes: type('unknown[]').describe('Fixed length of 65536 items'),
  slashings: type(Uint64Schema)
    .array()
    .describe('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
  previous_epoch_participation: 'unknown',
  current_epoch_participation: 'unknown',
  justification_bits: type('unknown').describe('Bit set for every recent justified epoch'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: type(Uint64Schema)
    .array()
    .describe(
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    ),
  current_sync_committee: 'unknown',
  next_sync_committee: 'unknown',
  latest_execution_payload_header: 'unknown',
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: type('unknown[]').describe('Variable length list, maximum 16777216 items'),
  deposit_requests_start_index: Uint64Schema,
  deposit_balance_to_consume: Uint64Schema,
  exit_balance_to_consume: Uint64Schema,
  earliest_exit_epoch: Uint64Schema,
  consolidation_balance_to_consume: Uint64Schema,
  earliest_consolidation_epoch: Uint64Schema,
  pending_deposits: ElectraPendingDepositsSchema,
  pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
  pending_consolidations: ElectraPendingConsolidationsSchema,
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconstate) object from the CL Electra spec.',
)

export type ElectraBeaconState = typeof ElectraBeaconStateSchema.infer

export const ElectraBlockContentsSchema = type({
  block: 'unknown',
  kzg_proofs: 'unknown',
  blobs: BlobsSchema,
}).describe('The required object for block production according to the Electra CL spec.')

export type ElectraBlockContents = typeof ElectraBlockContentsSchema.infer

export const ElectraSignedBeaconBlockSchema = type({
  message: 'unknown',
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec.',
)

export type ElectraSignedBeaconBlock = typeof ElectraSignedBeaconBlockSchema.infer

export const ElectraSignedBlockContentsSchema = type({
  signed_block: ElectraSignedBeaconBlockSchema,
  kzg_proofs: type(
    type(
      Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
    ).array(),
  ).and(type('0 <= unknown[] <= 4096')),
  blobs: BlobsSchema,
}).describe('The required signed components of block production according to the Electra CL spec.')

export type ElectraSignedBlockContents = typeof ElectraSignedBlockContentsSchema.infer

export const ElectraAttesterSlashingSchema = type({
  attestation_1: type({
    attesting_indices: type(type(Uint64Schema).array())
      .and(type('unknown[] <= 131072'))
      .describe('Attesting validator indices'),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.describe(
      'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
    ),
  }).describe(
    'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#indexedattestation) object from the CL spec.',
  ),
  attestation_2:
    Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
}).describe(
  'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
)

export type ElectraAttesterSlashing = typeof ElectraAttesterSlashingSchema.infer

export const ElectraAttestationSchema = type({
  aggregation_bits: type('unknown').describe('Attester aggregation bits.'),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.describe('BLS aggregate signature.'),
  committee_bits: type('unknown').describe('Committee bits.'),
}).describe(
  'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attestation) object from the CL spec.',
)

export type ElectraAttestation = typeof ElectraAttestationSchema.infer

export const ElectraBlindedBeaconBlockSchema = type('unknown')
  .and(
    type({
      body: type(
        type({
          randao_reveal: type(SignatureSchema).and(
            type('unknown').describe('The RANDAO reveal value provided by the validator.'),
          ),
          eth1_data: 'unknown',
          graffiti: GraffitiSchema,
          proposer_slashings: type(Phase0ProposerSlashingSchema).array(),
          attester_slashings: type(ElectraAttesterSlashingSchema).array(),
          attestations: type(ElectraAttestationSchema).array(),
          deposits: 'unknown[]',
          voluntary_exits: type(Phase0SignedVoluntaryExitSchema).array(),
          sync_aggregate: 'unknown',
          bls_to_execution_changes: type(CapellaSignedBLSToExecutionChangeSchema).array(),
          blob_kzg_commitments: 'unknown[]',
        }).describe(
          'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec.',
        ),
      )
        .and(
          type({
            execution_payload_header: 'unknown',
            execution_requests: type({
              deposits: type(
                type(
                  Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesDepositsItems,
                ).array(),
              )
                .and(type('unknown[] <= 8192'))
                .describe('List of deposit requests.'),
              withdrawals: type(
                type(
                  Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesWithdrawalsItems,
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('List of withdrawal requests.'),
              consolidations: type(
                type(
                  Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesConsolidationsItems,
                ).array(),
              )
                .and(type('unknown[] <= 2'))
                .describe('List of consolidation requests.'),
            }).describe(
              'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#executionrequests) object from the CL Electra spec.',
            ),
          }),
        )
        .describe(
          'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec, which contains a transactions root rather than a full transactions list.',
        ),
    }),
  )
  .describe(
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  )

export type ElectraBlindedBeaconBlock = typeof ElectraBlindedBeaconBlockSchema.infer

export const ElectraSignedBlindedBeaconBlockSchema = type({
  message: ElectraBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
)

export type ElectraSignedBlindedBeaconBlock = typeof ElectraSignedBlindedBeaconBlockSchema.infer

export const ElectraSingleAttestationSchema = type({
  committee_index: Uint64Schema.describe('The attestations committee index.'),
  attester_index: Uint64Schema.describe('The validator index that signed this attestation.'),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.describe('BLS aggregate signature.'),
}).describe(
  'The [`SingleAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#singleattestation) object from the CL spec.',
)

export type ElectraSingleAttestation = typeof ElectraSingleAttestationSchema.infer

export const ElectraSignedAggregateAndProofSchema = type({
  message: type(
    type({ aggregator_index: Uint64Schema, aggregate: ElectraAttestationSchema }).describe(
      'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#aggregateandproof) without selection_proof',
    ),
  ).and(type({ selection_proof: SignatureSchema })),
  signature: SignatureSchema,
}).describe(
  'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#signedaggregateandproof) object',
)

export type ElectraSignedAggregateAndProof = typeof ElectraSignedAggregateAndProofSchema.infer

export const ElectraLightClientBootstrapSchema = type({
  header: type({
    beacon: 'unknown',
    execution: 'unknown',
    execution_branch: type(
      type(
        RootSchema.describe(
          'Merkle proof consisting of [`log2trunc(EXECUTION_PAYLOAD_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/light-client/sync-protocol.md#constants) roots',
        ),
      ).array(),
    ).and(type('unknown[] == 4')),
  }),
  current_sync_committee: 'unknown',
  current_sync_committee_branch: type(
    type(
      RootSchema.describe(
        'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
      ),
    ).array(),
  ).and(type('unknown[] == 6')),
})

export type ElectraLightClientBootstrap = typeof ElectraLightClientBootstrapSchema.infer

export const ElectraLightClientUpdateSchema = type({
  attested_header: 'unknown',
  next_sync_committee: 'unknown',
  next_sync_committee_branch: type(
    type(
      RootSchema.describe(
        'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
      ),
    ).array(),
  ).and(type('unknown[] == 6')),
  finalized_header: 'unknown',
  finality_branch: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type ElectraLightClientUpdate = typeof ElectraLightClientUpdateSchema.infer

export const ElectraLightClientFinalityUpdateSchema = type({
  attested_header: 'unknown',
  finalized_header: 'unknown',
  finality_branch: type(
    type(
      RootSchema.describe(
        'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
      ),
    ).array(),
  ).and(type('unknown[] == 7')),
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type ElectraLightClientFinalityUpdate = typeof ElectraLightClientFinalityUpdateSchema.infer

export const ElectraLightClientOptimisticUpdateSchema = type({
  attested_header: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type ElectraLightClientOptimisticUpdate =
  typeof ElectraLightClientOptimisticUpdateSchema.infer

export const FuluBeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: 'unknown',
  block_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  state_roots: type(RootSchema).array().describe('Fixed length of 8192 items'),
  historical_roots: type(RootSchema)
    .array()
    .describe(
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    ),
  eth1_data: 'unknown',
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Variable length list, maximum 1099511627776 items'),
  balances: type(Uint64Schema)
    .array()
    .describe('Validator balances in gwei. Variable length list, maximum 1099511627776 items'),
  randao_mixes: type('unknown[]').describe('Fixed length of 65536 items'),
  slashings: type(Uint64Schema)
    .array()
    .describe('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
  previous_epoch_participation: 'unknown',
  current_epoch_participation: type('unknown[]').and(type('unknown[] <= 1099511627776')),
  justification_bits: type('unknown').describe('Bit set for every recent justified epoch'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: type(Uint64Schema)
    .array()
    .describe(
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    ),
  current_sync_committee: 'unknown',
  next_sync_committee: 'unknown',
  latest_execution_payload_header: type(
    type({
      parent_hash: 'unknown',
      fee_recipient: ExecutionAddressSchema,
      state_root: RootSchema,
      receipts_root: RootSchema,
      logs_bloom: 'unknown',
      prev_randao: 'unknown',
      block_number: Uint64Schema,
      gas_limit: Uint64Schema,
      gas_used: Uint64Schema,
      timestamp: Uint64Schema,
      extra_data: 'unknown',
      base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
      blob_gas_used: Uint64Schema,
      excess_blob_gas: Uint64Schema,
      block_hash: 'unknown',
    }).describe(
      'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayload) object from the CL Deneb spec.',
    ),
  )
    .and(type({ transactions_root: RootSchema, withdrawals_root: RootSchema }))
    .describe(
      'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayloadheader) object from the CL Deneb spec.',
    ),
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: type('unknown[]').describe('Variable length list, maximum 16777216 items'),
  deposit_requests_start_index: Uint64Schema,
  deposit_balance_to_consume: Uint64Schema,
  exit_balance_to_consume: Uint64Schema,
  earliest_exit_epoch: Uint64Schema,
  consolidation_balance_to_consume: Uint64Schema,
  earliest_consolidation_epoch: Uint64Schema,
  pending_deposits: ElectraPendingDepositsSchema,
  pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
  pending_consolidations: ElectraPendingConsolidationsSchema,
  proposer_lookahead: type(type(Uint64Schema).array()).and(type('unknown[] == 64')),
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/beacon-chain.md#beaconstate) object from the CL Fulu spec.',
)

export type FuluBeaconState = typeof FuluBeaconStateSchema.infer

export const GloasPendingDepositsSchema = type(ElectraPendingDepositSchema)
  .array()
  .describe('Progressive list of pending deposits.')

export type GloasPendingDeposits = typeof GloasPendingDepositsSchema.infer

export const GloasPendingPartialWithdrawalsSchema = type(ElectraPendingPartialWithdrawalSchema)
  .array()
  .describe('Progressive list of pending partial withdrawals.')

export type GloasPendingPartialWithdrawals = typeof GloasPendingPartialWithdrawalsSchema.infer

export const GloasPendingConsolidationsSchema = type(ElectraPendingConsolidationSchema)
  .array()
  .describe('Progressive list of pending consolidations.')

export type GloasPendingConsolidations = typeof GloasPendingConsolidationsSchema.infer

export const GloasBuilderPendingWithdrawalSchema = type({
  fee_recipient: ExecutionAddressSchema,
  amount: Uint64Schema,
  builder_index: Uint64Schema,
}).describe(
  'The [`BuilderPendingWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingwithdrawal) object from the CL Gloas spec.',
)

export type GloasBuilderPendingWithdrawal = typeof GloasBuilderPendingWithdrawalSchema.infer

export const GloasBuilderPendingPaymentSchema = type({
  weight: Uint64Schema,
  withdrawal: GloasBuilderPendingWithdrawalSchema,
  proposer_index: Uint64Schema,
}).describe(
  'The [`BuilderPendingPayment`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingpayment) object from the CL Gloas spec.',
)

export type GloasBuilderPendingPayment = typeof GloasBuilderPendingPaymentSchema.infer

export const GloasBuilderPendingPaymentsSchema = type(
  type(GloasBuilderPendingPaymentSchema).array(),
)
  .and(type('unknown[] == 64'))
  .describe('Fixed vector of pending builder payments covering two epochs.')

export type GloasBuilderPendingPayments = typeof GloasBuilderPendingPaymentsSchema.infer

export const GloasBuilderPendingWithdrawalsSchema = type(GloasBuilderPendingWithdrawalSchema)
  .array()
  .describe('Progressive list of pending builder withdrawals.')

export type GloasBuilderPendingWithdrawals = typeof GloasBuilderPendingWithdrawalsSchema.infer

export const GloasExecutionPayloadBidSchema = type({
  parent_block_hash: 'unknown',
  parent_block_root: RootSchema,
  block_hash: 'unknown',
  prev_randao: 'unknown',
  fee_recipient: ExecutionAddressSchema,
  gas_limit: Uint64Schema,
  builder_index: Uint64Schema,
  slot: Uint64Schema,
  value: Uint64Schema,
  execution_payment: Uint64Schema,
  blob_kzg_commitments: type('unknown[]').and(type('unknown[] <= 4096')),
  execution_requests_root: RootSchema,
}).describe(
  'The [`ExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadbid) object from the CL Gloas spec.',
)

export type GloasExecutionPayloadBid = typeof GloasExecutionPayloadBidSchema.infer

export const GloasPayloadTimelinessCommitteeSchema = type(type(Uint64Schema).array())
  .and(type('unknown[] == 512'))
  .describe(
    'The [`PayloadTimelinessCommittee`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-payloadtimelinesscommittee) vector from the CL Gloas spec. Validator indices are in committee order and may contain duplicates.',
  )

export type GloasPayloadTimelinessCommittee = typeof GloasPayloadTimelinessCommitteeSchema.infer

export const GloasBeaconStateSchema = type({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: type('unknown')
    .and(
      type({
        body_root: RootSchema.describe(
          'The tree hash merkle root of the `BeaconBlockBody` for the `BeaconBlock`',
        ),
      }),
    )
    .describe(
      'The [`BeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockheader) object from the CL spec.',
    ),
  block_roots: type(type(RootSchema).array())
    .and(type('unknown[] == 8192'))
    .describe('Fixed vector of 8192 roots.'),
  state_roots: type(type(RootSchema).array())
    .and(type('unknown[] == 8192'))
    .describe('Fixed vector of 8192 roots.'),
  historical_roots: type(type(RootSchema).array())
    .and(type('unknown[] <= 16777216'))
    .describe(
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by `historical_summaries`.',
    ),
  eth1_data: type({
    deposit_root: RootSchema.describe('Root of the deposit tree.'),
    deposit_count: Uint64Schema.describe('Total number of deposits.'),
    block_hash: type('unknown').describe('Ethereum 1.x block hash.'),
  }).describe(
    'The [`Eth1Data`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#eth1data) object from the CL spec.',
  ),
  eth1_data_votes: type('unknown[]')
    .and(type('unknown[] <= 2048'))
    .describe('Variable length list, maximum 2048 items.'),
  eth1_deposit_index: Uint64Schema,
  validators: type('unknown[]').describe('Progressive list of validators.'),
  balances: type(Uint64Schema).array().describe('Progressive list of validator balances in gwei.'),
  randao_mixes: type(type(type('string.hex').and(/^0x[a-fA-F0-9]{64}$/)).array())
    .and(type('unknown[] == 65536'))
    .describe('Fixed vector of 65536 roots.'),
  slashings: type(type(Uint64Schema).array())
    .and(type('unknown[] == 8192'))
    .describe('Fixed vector of 8192 per-epoch slashed effective balance totals.'),
  previous_epoch_participation: type('unknown[]').describe(
    'Progressive list of validator participation flags for the previous epoch.',
  ),
  current_epoch_participation: type(
    type('string')
      .and(/^([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/)
      .describe('Unsigned 8 bit integer, max value 255'),
  )
    .array()
    .describe('Progressive list of validator participation flags for the current epoch.'),
  justification_bits: type('string.hex')
    .and(/^0x[a-fA-F0-9]{2,}$/)
    .describe('Bit set for every recent justified epoch.'),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: type(Uint64Schema)
    .array()
    .describe('Progressive list of per-validator inactivity scores.'),
  current_sync_committee: 'unknown',
  next_sync_committee: type({
    pubkeys: type('unknown[]').and(type('unknown[] == 512')),
    aggregate_pubkey: 'unknown',
  }),
  latest_block_hash: type('string.hex').and(/^0x[a-fA-F0-9]{64}$/),
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: type(
    type(
      type({ block_summary_root: RootSchema, state_summary_root: RootSchema }).describe(
        'The [`HistoricalSummary`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#historicalsummary) object from the CL Capella spec.',
      ),
    ).array(),
  )
    .and(type('unknown[] <= 16777216'))
    .describe('Variable length list, maximum 16777216 items.'),
  deposit_requests_start_index: Uint64Schema,
  deposit_balance_to_consume: Uint64Schema,
  exit_balance_to_consume: Uint64Schema,
  earliest_exit_epoch: Uint64Schema,
  consolidation_balance_to_consume: Uint64Schema,
  earliest_consolidation_epoch: Uint64Schema,
  pending_deposits: GloasPendingDepositsSchema,
  pending_partial_withdrawals: GloasPendingPartialWithdrawalsSchema,
  pending_consolidations: GloasPendingConsolidationsSchema,
  proposer_lookahead: type(type(Uint64Schema).array())
    .and(type('unknown[] == 64'))
    .describe('Fixed vector of proposer indices for the current and next epoch.'),
  builders: type(GloasBuilderSchema).array().describe('Progressive list of builders.'),
  next_withdrawal_builder_index: Uint64Schema,
  execution_payload_availability: type('unknown').describe(
    'Payload availability for the slots in SLOTS_PER_HISTORICAL_ROOT (8192).',
  ),
  builder_pending_payments: GloasBuilderPendingPaymentsSchema,
  builder_pending_withdrawals: GloasBuilderPendingWithdrawalsSchema,
  latest_execution_payload_bid: GloasExecutionPayloadBidSchema,
  payload_expected_withdrawals: type(type(CapellaWithdrawalSchema).array())
    .and(type('unknown[] <= 16'))
    .describe('Progressive list of withdrawals expected in the next execution payload.'),
  ptc_window: type(type(GloasPayloadTimelinessCommitteeSchema).array())
    .and(type('unknown[] == 96'))
    .describe('Fixed vector of 96 payload-timeliness committees.'),
}).describe(
  'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconstate) object from the CL Gloas spec.',
)

export type GloasBeaconState = typeof GloasBeaconStateSchema.infer

export const GloasLightClientBootstrapSchema = type({
  header: type({
    beacon: 'unknown',
    execution_block_hash: 'unknown',
    execution_branch: type(type(RootSchema).array())
      .and(type('unknown[] == 11'))
      .describe(
        'Merkle proof consisting of [`floorlog2(EXECUTION_BLOCK_HASH_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
      ),
  }).describe(
    'The [`LightClientHeader`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#modified-lightclientheader) object from the CL Gloas spec.',
  ),
  current_sync_committee: 'unknown',
  current_sync_committee_branch: type(type(RootSchema).array())
    .and(type('unknown[] == 11'))
    .describe(
      'Merkle proof consisting of [`floorlog2(CURRENT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    ),
})

export type GloasLightClientBootstrap = typeof GloasLightClientBootstrapSchema.infer

export const GloasLightClientUpdateSchema = type({
  attested_header: 'unknown',
  next_sync_committee: 'unknown',
  next_sync_committee_branch: type(type(RootSchema).array())
    .and(type('unknown[] == 11'))
    .describe(
      'Merkle proof consisting of [`floorlog2(NEXT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    ),
  finalized_header: 'unknown',
  finality_branch: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type GloasLightClientUpdate = typeof GloasLightClientUpdateSchema.infer

export const GloasLightClientFinalityUpdateSchema = type({
  attested_header: 'unknown',
  finalized_header: 'unknown',
  finality_branch: type(type(RootSchema).array())
    .and(type('unknown[] == 9'))
    .describe(
      'Merkle proof consisting of [`floorlog2(FINALIZED_ROOT_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    ),
  sync_aggregate: type({
    sync_committee_bits: type('unknown').describe('Aggregation bits of sync'),
    sync_committee_signature: SignatureSchema,
  }).describe(
    'The [`SyncAggregate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#syncaggregate) object from the CL Altair spec.',
  ),
  signature_slot: Uint64Schema,
})

export type GloasLightClientFinalityUpdate = typeof GloasLightClientFinalityUpdateSchema.infer

export const GloasLightClientOptimisticUpdateSchema = type({
  attested_header: 'unknown',
  sync_aggregate: 'unknown',
  signature_slot: Uint64Schema,
})

export type GloasLightClientOptimisticUpdate = typeof GloasLightClientOptimisticUpdateSchema.infer

export const GloasAttesterSlashingSchema = type({
  attestation_1: type({
    attesting_indices: type(type(Uint64Schema).array())
      .and(type('unknown[] <= 131072'))
      .describe('Progressive list of attesting validator indices.'),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.describe('The BLS signature of the indexed attestation.'),
  }).describe(
    'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#indexedattestation) object from the CL Gloas spec.',
  ),
  attestation_2: 'unknown',
}).describe(
  'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
)

export type GloasAttesterSlashing = typeof GloasAttesterSlashingSchema.infer

export const GloasAttestationSchema = type({
  aggregation_bits: type('unknown').describe(
    'Progressive bitlist of attester aggregation bits, limited to MAX_VALIDATORS_PER_COMMITTEE * MAX_COMMITTEES_PER_SLOT (131072) bits.',
  ),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.describe('BLS aggregate signature.'),
  committee_bits: type('unknown').describe(
    'Committee bits, a fixed vector of MAX_COMMITTEES_PER_SLOT (64) bits.',
  ),
}).describe(
  'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#attestation) object from the CL Gloas spec.',
)

export type GloasAttestation = typeof GloasAttestationSchema.infer

export const GloasSignedExecutionPayloadBidSchema = type({
  message: GloasExecutionPayloadBidSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadbid) object from the CL Gloas spec.',
)

export type GloasSignedExecutionPayloadBid = typeof GloasSignedExecutionPayloadBidSchema.infer

export const GloasPayloadAttestationDataSchema = type({
  beacon_block_root: RootSchema.describe(
    'Hash tree root of the beacon block associated with this PTC attestation',
  ),
  slot: Uint64Schema.describe('The slot for which the payload attestation is being made'),
  payload_present: type('boolean').describe(
    'True if a `SignedExecutionPayloadEnvelope` has been seen referencing this block',
  ),
  blob_data_available: type('boolean').describe('True if blob data is available for this block'),
}).describe(
  'The [`PayloadAttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationdata) object from the CL Gloas spec.',
)

export type GloasPayloadAttestationData = typeof GloasPayloadAttestationDataSchema.infer

export const GloasPayloadAttestationSchema = type({
  aggregation_bits: type('unknown').describe('Fixed vector of PTC_SIZE (512) bits.'),
  data: GloasPayloadAttestationDataSchema,
  signature: SignatureSchema,
}).describe(
  'The [`PayloadAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestation) object from the CL Gloas spec.',
)

export type GloasPayloadAttestation = typeof GloasPayloadAttestationSchema.infer

export const GloasBeaconBlockSchema = type(
  type({
    slot: Uint64Schema.describe('The slot to which this block corresponds.'),
    proposer_index: Uint64Schema.describe('Index of validator in validator registry.'),
    parent_root: RootSchema.describe('The signing Merkle root of the parent `BeaconBlock`.'),
    state_root: RootSchema.describe(
      'The tree hash Merkle root of the `BeaconState` for the `BeaconBlock`.',
    ),
  }),
)
  .and(
    type({
      body: type({
        randao_reveal: SignatureSchema.describe(
          'The RANDAO reveal value provided by the validator.',
        ),
        eth1_data: 'unknown',
        graffiti: GraffitiSchema,
        proposer_slashings: type(type(Phase0ProposerSlashingSchema).array()).and(
          type('unknown[] <= 16'),
        ),
        attester_slashings: type(type(GloasAttesterSlashingSchema).array()).and(
          type('unknown[] <= 1'),
        ),
        attestations: type(type(GloasAttestationSchema).array()).and(type('unknown[] <= 8')),
        deposits: type(
          type(
            type({
              proof: type(type(RootSchema).array())
                .and(type('unknown[] == 33'))
                .describe('Branch in the deposit tree.'),
              data: type({
                pubkey: 'unknown',
                withdrawal_credentials: RootSchema.describe('The withdrawal credentials.'),
                amount: Uint64Schema.describe('Amount in Gwei.'),
                signature: SignatureSchema.describe('Container self-signature.'),
              }).describe(
                'The [`DepositData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#depositdata) object from the CL spec.',
              ),
            }).describe(
              'The [`Deposit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#deposit) object from the CL spec.',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 0'))
          .describe('Legacy deposits have been disabled since Fulu. This list must be empty.'),
        voluntary_exits: type(type(Phase0SignedVoluntaryExitSchema).array()).and(
          type('unknown[] <= 16'),
        ),
        sync_aggregate: 'unknown',
        bls_to_execution_changes: type(type(CapellaSignedBLSToExecutionChangeSchema).array()).and(
          type('unknown[] <= 16'),
        ),
        signed_execution_payload_bid: GloasSignedExecutionPayloadBidSchema,
        payload_attestations: type(type(GloasPayloadAttestationSchema).array())
          .and(type('unknown[] <= 4'))
          .describe('Payload attestations for the parent beacon block.'),
        parent_execution_requests: 'unknown',
      }).describe(
        'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconblockbody) object from the CL Gloas spec.',
      ),
    }),
  )
  .describe(
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#beaconblock) object from the CL Gloas spec.',
  )

export type GloasBeaconBlock = typeof GloasBeaconBlockSchema.infer

export const GloasSignedBeaconBlockSchema = type({
  message: GloasBeaconBlockSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Gloas spec.',
)

export type GloasSignedBeaconBlock = typeof GloasSignedBeaconBlockSchema.infer

export const GloasExecutionPayloadSchema = type({
  parent_hash: 'unknown',
  fee_recipient: ExecutionAddressSchema,
  state_root: 'unknown',
  receipts_root: 'unknown',
  logs_bloom: type('string.hex').and(/^0x[a-fA-F0-9]{512}$/),
  prev_randao: 'unknown',
  block_number: Uint64Schema,
  gas_limit: Uint64Schema,
  gas_used: Uint64Schema,
  timestamp: Uint64Schema,
  extra_data: type('string.hex')
    .and(/^0x[a-fA-F0-9]{0,64}$/)
    .describe('Extra data on the execution (Ethereum 1) network.'),
  base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
  block_hash: 'unknown',
  transactions: type(
    type(
      type('string.hex')
        .and(/^0x([a-fA-F0-9]{2})*$/)
        .describe('A transaction encoded as a `ProgressiveByteList`.'),
    ).array(),
  )
    .and(type('unknown[] <= 1048576'))
    .describe('Progressive list of transactions.'),
  withdrawals: type(type(CapellaWithdrawalSchema).array())
    .and(type('unknown[] <= 16'))
    .describe('Progressive list of withdrawals.'),
  blob_gas_used: Uint64Schema,
  excess_blob_gas: Uint64Schema,
  block_access_list: type('string.hex')
    .and(/^0x([a-fA-F0-9]{2})*$/)
    .describe(
      'RLP encoded `BlockAccessList` represented as a `ProgressiveByteList`, as defined in [EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)',
    ),
  slot_number: Uint64Schema,
}).describe(
  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayload) object from the CL Gloas spec.',
)

export type GloasExecutionPayload = typeof GloasExecutionPayloadSchema.infer

export const GloasExecutionPayloadEnvelopeSchema = type({
  payload: GloasExecutionPayloadSchema,
  execution_requests: type({
    deposits: type(
      type({
        pubkey: type('unknown').describe('BLS public key of validator.'),
        withdrawal_credentials: RootSchema.describe('The withdrawal credentials.'),
        amount: Uint64Schema.describe('The value to be deposited (gwei).'),
        signature: SignatureSchema,
        index: Uint64Schema.describe('The index of the deposit request.'),
      }).describe(
        'The [`DepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#depositrequest) object from the CL Electra spec.',
      ),
    )
      .array()
      .describe('Progressive list of deposit requests.'),
    withdrawals: type(
      type(
        type({
          source_address: ExecutionAddressSchema.describe(
            'Execution address which sent the request.',
          ),
          validator_pubkey: type('unknown').describe('BLS public key of validator.'),
          amount: Uint64Schema.describe('The value to be withdrawn (gwei).'),
        }).describe(
          'The [`WithdrawalRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#withdrawalrequest) object from the CL Electra spec.',
        ),
      ).array(),
    )
      .and(type('unknown[] <= 16'))
      .describe('Progressive list of withdrawal requests.'),
    consolidations: type(
      type(
        type({
          source_address: ExecutionAddressSchema.describe(
            'Execution address which sent the request.',
          ),
          source_pubkey: type('unknown').describe(
            'BLS public key of validator to consolidate from.',
          ),
          target_pubkey: type('unknown').describe('BLS public key of validator to consolidate to.'),
        }).describe(
          'The [`ConsolidationRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#consolidationrequest) object from the CL Electra spec.',
        ),
      ).array(),
    )
      .and(type('unknown[] <= 2'))
      .describe('Progressive list of consolidation requests.'),
    builder_deposits: type(
      type(
        type({
          pubkey: type('unknown').describe('BLS public key of builder.'),
          withdrawal_credentials: type('unknown').describe('The withdrawal credentials.'),
          amount: Uint64Schema.describe('The value to be deposited (gwei).'),
          signature: SignatureSchema,
        }).describe(
          'The [`BuilderDepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderdepositrequest) object from the CL Gloas spec.',
        ),
      ).array(),
    )
      .and(type('unknown[] <= 64'))
      .describe('Progressive list of builder deposit requests.'),
    builder_exits: type(
      type(
        type({
          source_address: ExecutionAddressSchema.describe(
            'Execution address which sent the request.',
          ),
          pubkey: type('unknown').describe('BLS public key of builder.'),
        }).describe(
          'The [`BuilderExitRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderexitrequest) object from the CL Gloas spec.',
        ),
      ).array(),
    )
      .and(type('unknown[] <= 16'))
      .describe('Progressive list of builder exit requests.'),
  }).describe(
    'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionrequests) object from the CL Gloas spec.',
  ),
  builder_index: Uint64Schema.describe('Index of the builder that created this execution payload'),
  beacon_block_root: RootSchema.describe('Root of the beacon block for this payload'),
  parent_beacon_block_root: RootSchema.describe('Root of the parent beacon block'),
}).describe(
  'The [`ExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadenvelope) object from the CL Gloas spec.',
)

export type GloasExecutionPayloadEnvelope = typeof GloasExecutionPayloadEnvelopeSchema.infer

export const GloasBlockContentsSchema = type({
  block: GloasBeaconBlockSchema,
  execution_payload_envelope: GloasExecutionPayloadEnvelopeSchema,
  kzg_proofs: 'unknown',
  blobs: BlobsSchema,
}).describe(
  'Block contents for self-building, including the execution payload envelope\nand blobs. This enables stateless failover to another beacon node for publishing,\nas all required data is returned in a single response.\n',
)

export type GloasBlockContents = typeof GloasBlockContentsSchema.infer

export const GloasSignedExecutionPayloadEnvelopeSchema = type({
  message: GloasExecutionPayloadEnvelopeSchema,
  signature: SignatureSchema.describe('BLS signature of the execution payload envelope'),
}).describe(
  'The [`SignedExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadenvelope) object from the CL Gloas spec.',
)

export type GloasSignedExecutionPayloadEnvelope =
  typeof GloasSignedExecutionPayloadEnvelopeSchema.infer

export const GloasSignedExecutionPayloadEnvelopeContentsSchema = type({
  signed_execution_payload_envelope: GloasSignedExecutionPayloadEnvelopeSchema,
  kzg_proofs: type(
    type(
      type('string.hex')
        .and(/^0x[a-fA-F0-9]{96}$/)
        .describe(
          'A G1 curve point. Used for verifying that the `KZGCommitment` for a given `Blob` is correct.',
        ),
    ).array(),
  ).and(type('0 <= unknown[] <= 524288')),
  blobs: BlobsSchema,
}).describe(
  'Signed execution payload envelope bundled with blobs and KZG proofs for stateless\npublishing. Used when the validator client publishes to a beacon node that does not\nhave the blobs cached (e.g. multi-BN setups, distributed validators, failover).\n',
)

export type GloasSignedExecutionPayloadEnvelopeContents =
  typeof GloasSignedExecutionPayloadEnvelopeContentsSchema.infer

export const GloasPayloadAttestationMessageSchema = type({
  validator_index: Uint64Schema.describe(
    'Index of the validator submitting the payload attestation',
  ),
  data: GloasPayloadAttestationDataSchema,
  signature: SignatureSchema.describe('BLS signature of the payload attestation data'),
}).describe(
  'The [`PayloadAttestationMessage`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationmessage) object from the CL Gloas spec.',
)

export type GloasPayloadAttestationMessage = typeof GloasPayloadAttestationMessageSchema.infer

export const GloasSignedAggregateAndProofSchema = type({
  message: type(
    type({ aggregator_index: Uint64Schema, aggregate: GloasAttestationSchema }).describe(
      'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#aggregateandproof) without selection_proof',
    ),
  ).and(type({ selection_proof: SignatureSchema })),
  signature: SignatureSchema,
}).describe(
  'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#signedaggregateandproof) object',
)

export type GloasSignedAggregateAndProof = typeof GloasSignedAggregateAndProofSchema.infer

export const GloasProposerPreferencesSchema = type({
  dependent_root: RootSchema.describe(
    "Shuffling dependent root for the epoch of `proposal_slot`, based on the validator's head.",
  ),
  proposal_slot: Uint64Schema.describe('Slot for which the validator is the proposer.'),
  validator_index: Uint64Schema.describe('Index of the proposing validator.'),
  fee_recipient: ExecutionAddressSchema.describe('Address to receive the builder payment.'),
  target_gas_limit: Uint64Schema.describe('Preferred gas limit for the execution payload.'),
}).describe(
  'The [`ProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-proposerpreferences) object from the CL Gloas spec.',
)

export type GloasProposerPreferences = typeof GloasProposerPreferencesSchema.infer

export const GloasSignedProposerPreferencesSchema = type({
  message: GloasProposerPreferencesSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-signedproposerpreferences) object from the CL Gloas spec.',
)

export type GloasSignedProposerPreferences = typeof GloasSignedProposerPreferencesSchema.infer

export const FuluBlockContentsSchema = type({
  block: type('unknown')
    .and(
      type({
        body: type('unknown').and(
          type({
            execution_payload: type(
              Paths1eth1v21beacon1blindedBlocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayloadHeaderAllOf0,
            ).and(type({ transactions: 'unknown', withdrawals: 'unknown' })),
            execution_requests: 'unknown',
          }),
        ),
      }),
    )
    .describe(
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec.',
    ),
  kzg_proofs: type('unknown').describe('Cell proofs of the blobs as defined in EIP-7594'),
  blobs: BlobsSchema,
}).describe('The required object for block production according to the Fulu CL spec.')

export type FuluBlockContents = typeof FuluBlockContentsSchema.infer

export const FuluSignedBlockContentsSchema = type({
  signed_block: ElectraSignedBeaconBlockSchema,
  kzg_proofs: type('unknown').describe('Cell proofs of the blobs as defined in EIP-7594'),
  blobs: BlobsSchema,
}).describe('The required signed components of block production according to the Fulu CL spec.')

export type FuluSignedBlockContents = typeof FuluSignedBlockContentsSchema.infer

export const FuluDataColumnSidecarsSchema = type(
  type(
    type({
      index: Uint64Schema,
      column: type('unknown[]').and(type('0 <= unknown[] <= 4096')),
      kzg_commitments: type(
        type(
          type('string.hex')
            .and(/^0x[a-fA-F0-9]{96}$/)
            .describe(
              'A G1 curve point. Same as BLS standard "is valid pubkey" check but also allows `0x00..00` for point-at-infinity',
            ),
        ).array(),
      ).and(type('0 <= unknown[] <= 4096')),
      kzg_proofs: type(
        type(
          Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
        ).array(),
      ).and(type('0 <= unknown[] <= 4096')),
      signed_block_header: Phase0SignedBeaconBlockHeaderSchema,
      kzg_commitments_inclusion_proof: type('unknown[]').and(type('unknown[] == 4')),
    }).describe(
      'A [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/das-core.md#datacolumnsidecar) as defined in the Fulu consensus spec.',
    ),
  ).array(),
).and(type('0 <= unknown[] <= 128'))

export type FuluDataColumnSidecars = typeof FuluDataColumnSidecarsSchema.infer

export const GloasDataColumnSidecarsSchema = type(
  type(
    type({
      index: Uint64Schema,
      column: type(
        type(
          type('string.hex')
            .and(/^0x[a-fA-F0-9]{4096}$/)
            .describe(
              'A data column is `FIELD_ELEMENTS_PER_CELL * size_of(BLSFieldElement) = 64 * 32 = 2048` bytes (`DATA`) representing a Cell as defined in Fulu',
            ),
        ).array(),
      )
        .and(type('unknown[] <= 4096'))
        .describe('Progressive list of cells.'),
      kzg_proofs: type(
        type(
          Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
        ).array(),
      )
        .and(type('unknown[] <= 4096'))
        .describe('Progressive list of KZG proofs.'),
      slot: Uint64Schema,
      beacon_block_root: RootSchema,
    }).describe(
      'The [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#modified-datacolumnsidecar) object from the CL Gloas spec.',
    ),
  ).array(),
).and(type('0 <= unknown[] <= 128'))

export type GloasDataColumnSidecars = typeof GloasDataColumnSidecarsSchema.infer

export const GloasBuilderRequestAuthSchema = type({
  data: type('string.hex')
    .and(/^0x(?:[a-fA-F0-9]{2}){1,4096}$/)
    .describe(
      "Opaque authentication data unique to the builder, agreed upon out of band. The meaning of\nthe up to `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes is left to the two parties; the builder checks the\nexact bytes when it verifies. When no value has been agreed out of band, implementations\nSHOULD default to the builder's hostname derived from its URL, see\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data),\nso proposers with no prior relationship can construct an identical `data`\ndeterministically. A zero-length `data` is invalid.\n",
    ),
  slot: type(Uint64Schema).and(
    type('unknown').describe('The proposal slot this request is authorized for.'),
  ),
}).describe(
  'The [`BuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#builderrequestauth) object from the Builder API Gloas spec.',
)

export type GloasBuilderRequestAuth = typeof GloasBuilderRequestAuthSchema.infer

export const GloasSignedBuilderRequestAuthSchema = type({
  message: GloasBuilderRequestAuthSchema,
  signature: SignatureSchema,
}).describe(
  'The [`SignedBuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#signedbuilderrequestauth) object from the Builder API Gloas spec.',
)

export type GloasSignedBuilderRequestAuth = typeof GloasSignedBuilderRequestAuthSchema.infer

export const GloasBuilderEntrySchema = type({
  url: type('string.url')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe("Where this entry's bid request is sent."),
  auth: type(GloasSignedBuilderRequestAuthSchema).and(
    type('unknown').describe(
      "Authenticates this entry's bid request to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.",
    ),
  ),
  builder_pubkeys: type(
    type(type('unknown').and(type('unknown').describe("A builder's BLS public key."))).array(),
  )
    .and(type('unknown[] <= 64'))
    .describe(
      'The builder BLS public keys this entry accepts bids from. Empty accepts any builder; otherwise a bid not signed by one of them MUST NOT be accepted.',
    ),
  max_execution_payment: type(Uint64Schema).and(
    type('unknown').describe(
      "Cap, in Gwei, on the `execution_payment` counted. The builder's bid is valued at `value` plus `min(execution_payment, max_execution_payment)`, for both the `min_bid` floor and the bid weighting. A builder with stored preferences MUST NOT set `execution_payment` above it, per the builder-specs.",
    ),
  ),
  min_bid: type(Uint64Schema).and(
    type('unknown').describe(
      'Minimum total payment, in Gwei, accepted from this builder. A bid whose `value` plus counted `execution_payment` (see `max_execution_payment`) is below this MUST be rejected.',
    ),
  ),
  builder_boost_factor: type(Uint64Schema).and(
    type('unknown').describe(
      "Percentage multiplier applied to this builder's bid once it has passed the `min_bid`\ncheck. Its weighted value is `builder_boost_factor * builder_bid_value`, where\n`builder_bid_value` is the bid's `value` plus `min(execution_payment, max_execution_payment)`.\nThe sum saturates at `2**64 - 1`, so the weighted value fits in 128 bits.\n\nBids are compared by weighted value. Against the local payload, the local value is\nweighted by `100`, so a factor below `100` favors the local payload and one above\n`100` favors this builder.\n\nServers must support the following values, which encode common preferences:\n\n* `builder_boost_factor=0`: prefer the local payload unless an error makes it unviable.\n* `builder_boost_factor=100`: profit maximization mode; choose whichever pays more.\n* `builder_boost_factor=2**64 - 1`: prefer this builder unless an error or health check\n  makes it unviable.\n\nServers should compute weighted values without overflow or loss of precision.\n",
    ),
  ),
}).describe(
  "A per-builder input the validator client supplies on a block-production request.\n\nEach entry is a bid request sent to its `url`, authenticated by its `auth`, which the\nbuilder requires on every request. No two entries may share both their `url` and their\n`auth`'s `data`, and one request is made per entry, so several MAY share a `url` with\ndifferent `data`.\n\n`auth` is the `SignedBuilderRequestAuth` object from the Builder API Gloas spec.\n\nA `BuilderEntry` never reaches a builder, so it has no Builder API definition. Its SSZ\ncontainer and constants are:\n\n    MAX_BUILDER_ENTRIES = 64\n    MAX_BUILDER_URL_SIZE = 2048\n    MAX_BUILDER_PUBKEYS = 64\n\n    class BuilderEntry(Container):\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        builder_pubkeys: List[BLSPubkey, MAX_BUILDER_PUBKEYS]\n        max_execution_payment: Gwei\n        min_bid: Gwei\n        builder_boost_factor: uint64\n\nIn either encoding, a zero-length `url` is invalid.\n",
)

export type GloasBuilderEntry = typeof GloasBuilderEntrySchema.infer

export const GloasBuilderConfigSchema = type({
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
}).describe(
  'The resolved per-key builder config the validator client sends on a block-production request.\nEntries arrive fully resolved, so a requested bid is governed by its own `BuilderEntry`; the\ntop-level `min_bid` and `builder_boost_factor` apply to bids received over p2p.\n\nIts SSZ container is:\n\n    class BuilderConfig(Container):\n        min_bid: Gwei\n        builder_boost_factor: uint64\n        builders: List[BuilderEntry, MAX_BUILDER_ENTRIES]\n',
)

export type GloasBuilderConfig = typeof GloasBuilderConfigSchema.infer

export const GloasBuilderPreferencesEntrySchema = type({
  proposer_pubkey: type('string.hex')
    .and(/^0x[a-fA-F0-9]{96}$/)
    .describe(
      "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._",
    )
    .describe('The BLS public key of the proposer these preferences apply to.'),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      "The URL this entry's preferences are submitted to. Multiple entries MAY share a `url`; the beacon node makes one submission per entry.",
    ),
  auth: GloasSignedBuilderRequestAuthSchema.describe(
    'Authenticates this submission to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.',
  ),
  max_execution_payment: type(Uint64Schema).and(
    type('unknown').describe(
      'Maximum execution-layer payment, in Gwei, submitted to this builder so it can shape its bid.',
    ),
  ),
}).describe(
  "A per-builder preference the validator client asks the beacon node to submit ahead of the bid\nrequest, one entry per builder per proposer. A single submission batches these across the\nvalidator client's proposers, so each entry names the proposer it belongs to in\n`proposer_pubkey`. It is a dedicated type, distinct from the block-production `BuilderEntry`.\n\nThe entry pairs the beacon node's routing with the payload the builder receives, so like\n`BuilderEntry` it has no Builder API definition. Its SSZ container uses that type's constants\nand the `SignedBuilderRequestAuth` object from the Builder API Gloas spec:\n\n    class BuilderPreferencesEntry(Container):\n        proposer_pubkey: BLSPubkey  # the proposer these preferences belong to\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        max_execution_payment: Gwei\n\nIn either encoding, a zero-length `url` is invalid.\n",
)

export type GloasBuilderPreferencesEntry = typeof GloasBuilderPreferencesEntrySchema.infer

export const ExtraDataSchema = type({}).describe(
  'Extra data that may differ between clients, or an empty object if none is provided.',
)

export type ExtraData = typeof ExtraDataSchema.infer

export const NodeSchema = type({
  slot: Uint64Schema.describe('The slot to which this block corresponds.'),
  block_root: RootSchema.describe('The signing merkle root of the `BeaconBlock`.'),
  parent_root: RootSchema.describe('The signing merkle root of the parent `BeaconBlock`.'),
  justified_epoch: Uint64Schema,
  finalized_epoch: Uint64Schema,
  weight: Uint64Schema,
  validity: "'valid' | 'invalid' | 'optimistic'",
  execution_block_hash: type('unknown').describe(
    'The `block_hash` from the `execution_payload` of the `BeaconBlock`',
  ),
  'extra_data?': ExtraDataSchema,
}).describe('fork choice node attributes')

export type Node = typeof NodeSchema.infer

export const NodeV2Schema = type({
  slot: Uint64Schema.describe('The slot of the beacon block.'),
  block_root: RootSchema.describe('The hash tree root of the beacon block.'),
  payload_status: type("'pending' | 'empty' | 'full'").describe(
    "- `pending`: the parent of this block's `empty` and `full` nodes. This node remains after the payload is received.\n- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n",
  ),
  parent_root: RootSchema.describe(
    "The block root of the parent fork choice node. For Gloas `empty` and `full` nodes, this equals\n`block_root`, pointing to the same block's `pending` node. Otherwise, it is the beacon block's `parent_root`.\n",
  ),
  parent_payload_status: type("null | 'pending' | 'empty' | 'full'").describe(
    'The payload status of the parent fork choice node. Null if the parent is not retained in the fork choice tree.',
  ),
  justified_checkpoint: CheckpointSchema.describe(
    'The justified checkpoint recorded for this fork choice node.',
  ),
  finalized_checkpoint: CheckpointSchema.describe(
    'The finalized checkpoint recorded for this fork choice node.',
  ),
  weight: Uint64Schema.describe('The raw stored weight of this fork choice node in Gwei.'),
  validity: type("'valid' | 'invalid' | 'optimistic'").describe(
    'The execution validity of the chain ending at `execution_block_hash`.',
  ),
  execution_block_hash: type('unknown').describe(
    "For `full` nodes, the block's execution payload hash. For Gloas `pending` and `empty` nodes,\nthe bid's `parent_block_hash`.\n",
  ),
  payload_attester_count: Uint64Schema.describe('Number of PTC positions with a recorded vote.'),
  payload_availability_yes_count: Uint64Schema.describe(
    'Number of PTC positions voting that the payload was received on time.',
  ),
  payload_data_availability_yes_count: Uint64Schema.describe(
    'Number of PTC positions voting that the blob data is available.',
  ),
  extra_data: ExtraDataSchema,
}).describe('A fork choice node, identified by its block root and payload status.')

export type NodeV2 = typeof NodeV2Schema.infer

export const SyncCommitteeRewardsSchema = type(
  type({
    validator_index: Uint64Schema.describe(
      'one entry for every validator participating in the sync committee',
    ),
    reward: type('string').describe('sync committee reward in gwei for the validator'),
  }).describe('Rewards info for a single sync committee member'),
)
  .array()
  .describe('Rewards info for sync committee members')

export type SyncCommitteeRewards = typeof SyncCommitteeRewardsSchema.infer

export const BlockRewardsSchema = type({
  proposer_index: Uint64Schema.describe(
    'proposer of the block, the proposer index who receives these rewards',
  ),
  total: Uint64Schema.describe(
    'total block reward in gwei, equal to attestations + sync_aggregate + proposer_slashings + attester_slashings',
  ),
  attestations: Uint64Schema.describe(
    'block reward component due to included attestations in gwei',
  ),
  sync_aggregate: Uint64Schema.describe(
    'block reward component due to included sync_aggregate in gwei',
  ),
  proposer_slashings: Uint64Schema.describe(
    'block reward component due to included proposer_slashings in gwei',
  ),
  attester_slashings: Uint64Schema.describe(
    'block reward component due to included attester_slashings in gwei',
  ),
}).describe('Rewards info for a single block')

export type BlockRewards = typeof BlockRewardsSchema.infer

export const AttestationsRewardsSchema = type({
  ideal_rewards: type(
    type({
      effective_balance: Uint64Schema.describe("validator's effective balance in gwei"),
      head: type('unknown').describe("Ideal attester's reward for head vote in gwei"),
      target: type('unknown').describe("Ideal attester's reward for target vote in gwei"),
      source: type('unknown').describe("Ideal attester's reward for source vote in gwei"),
      'inclusion_delay?': Uint64Schema.describe(
        "Ideal attester's inclusion_delay reward in gwei (phase0 only)",
      ),
      inactivity: type('unknown').describe("Ideal attester's inactivity penalty in gwei"),
    }).describe('Ideal rewards info for a single attestation'),
  ).array(),
  total_rewards: type(
    type({
      validator_index: Uint64Schema.describe(
        'one entry for every validator based on their attestations in the epoch',
      ),
      head: type('unknown').describe("attester's reward for head vote in gwei"),
      target: type('unknown').describe("attester's reward for target vote in gwei"),
      source: type('unknown').describe("attester's reward for source vote in gwei"),
      'inclusion_delay?': Uint64Schema.describe(
        "attester's inclusion_delay reward in gwei (phase0 only)",
      ),
      inactivity: type('unknown').describe("attester's inactivity penalty in gwei"),
    }).describe('Rewards info for a single attestation'),
  ).array(),
}).describe('Rewards info for attestations')

export type AttestationsRewards = typeof AttestationsRewardsSchema.infer

export const StateIdParamsSchema = type('string')
export const BlockIdParamsSchema = type('string')
export const BlockRootParamsSchema = RootSchema
export const SkipRandaoVerificationParamsSchema = type('unknown').pipe(
  (data) => (data === '' ? undefined : data),
  type('string').narrow(
    (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
  ),
)

export const EthConsensusVersionHeaderSchema = ConsensusVersionSchema
export const EthExecutionPayloadBlindedHeaderSchema = type('boolean')
export const EthExecutionPayloadValueHeaderSchema = EthConsensusBlockValueSchemaHeaderSchema
export const EthConsensusBlockValueHeaderSchema = type('string')
export const EthExecutionPayloadIncludedHeaderSchema = type('boolean')

export const InvalidRequestResponse = {
  description: 'Invalid request syntax.',
  content: {
    'application/json': {
      schema: type({
        code: type('number').describe(
          'Either specific error code in case of invalid request or http status code',
        ),
        message: type('string').describe('Message describing error'),
        'stacktraces?': type('string[]').describe(
          'Optional stacktraces, sent when node is in debug mode',
        ),
      }),
    },
  },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: {
    'application/json': {
      schema: type({
        code: type('number').describe(
          'Either specific error code in case of invalid request or http status code',
        ),
        message: type('string').describe('Message describing error'),
        'stacktraces?': type('string[]').describe(
          'Optional stacktraces, sent when node is in debug mode',
        ),
      }),
      example: { code: 404, message: 'Requested item not found' },
    },
  },
}
export const NotAcceptableResponse = {
  description: 'Accepted media type is not supported.',
  content: {
    'application/json': {
      schema: type({
        code: type('number').describe(
          'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
        ),
        message: type('string').describe('Message describing error'),
        'stacktraces?': type('string[]').describe(
          'Optional stacktraces, sent when node is in debug mode',
        ),
      }),
      example: { code: 406, message: 'Accepted media type not supported' },
    },
  },
}
export const UnsupportedMediaTypeResponse = {
  description: 'Supplied content-type is not supported.',
  content: {
    'application/json': {
      schema: type({
        code: type('number').describe(
          'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
        ),
        message: type('string').describe('Message describing error'),
        'stacktraces?': type('string[]').describe(
          'Optional stacktraces, sent when node is in debug mode',
        ),
      }),
      example: { code: 415, message: 'Cannot read the supplied content type.' },
    },
  },
}
export const InternalErrorResponse = {
  description: 'Beacon node internal error.',
  content: {
    'application/json': {
      schema: type({
        code: type('number').describe(
          'Either specific error code in case of invalid request or http status code',
        ),
        message: type('string').describe('Message describing error'),
        'stacktraces?': type('string[]').describe(
          'Optional stacktraces, sent when node is in debug mode',
        ),
      }),
      example: { code: 500, message: 'Internal server error' },
    },
  },
}
export const NotImplementedErrorResponse = {
  description: 'Endpoint not implemented.',
  content: {
    'application/json': {
      schema: type({
        code: type('number').describe(
          'Either specific error code in case of invalid request or http status code',
        ),
        message: type('string').describe('Message describing error'),
        'stacktraces?': type('string[]').describe(
          'Optional stacktraces, sent when node is in debug mode',
        ),
      }),
      example: { code: 501, message: 'Endpoint not implemented' },
    },
  },
}
export const CurrentlySyncingResponse = {
  description: 'Beacon node is currently syncing, try again later.',
  content: {
    'application/json': {
      schema: type({
        code: type('number').describe(
          'Either specific error code in case of invalid request or http status code',
        ),
        message: type('string').describe('Message describing error'),
        'stacktraces?': type('string[]').describe(
          'Optional stacktraces, sent when node is in debug mode',
        ),
      }),
      example: {
        code: 503,
        message: 'Beacon node is currently syncing and not serving request on that endpoint',
      },
    },
  },
}

export const getEthV1BeaconGenesisHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        genesis_time: GenesisTimeSchema,
        genesis_validators_root: RootSchema,
        genesis_fork_version: ForkVersionSchema,
      }),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdRootHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type({ root: RootSchema.describe('HashTreeRoot of BeaconState object') }),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdForkHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ForkSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdFinalityCheckpointsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type({
        previous_justified: CheckpointSchema,
        current_justified: CheckpointSchema,
        finalized: CheckpointSchema,
      }),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdValidatorsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string').describe(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ValidatorStatusSchema).or("'active' | 'pending' | 'exited' | 'withdrawal'"))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(ValidatorResponseSchema).array(),
    })['~standard'],
  },
})

export const postEthV1BeaconStatesStateIdValidatorsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(ValidatorResponseSchema).array(),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdValidatorsValidatorIdHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string', validator_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ValidatorResponseSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdValidatorBalancesHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string').describe(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(ValidatorBalanceResponseSchema).array(),
    })['~standard'],
  },
})

export const postEthV1BeaconStatesStateIdValidatorBalancesHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type('string').describe(
        'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      ),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(ValidatorBalanceResponseSchema).array(),
    })['~standard'],
  },
})

export const postEthV1BeaconStatesStateIdValidatorIdentitiesHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type('string').describe(
        'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      ),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(ValidatorIdentityResponseSchema).array(),
    })['~standard'],
  },
})

export const postEthV1BeaconStatesStateIdBuildersHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(BuilderResponseSchema).array(),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdCommitteesHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'epoch?': Uint64Schema, 'index?': Uint64Schema, 'slot?': Uint64Schema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(CommitteeSchema).array(),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdSyncCommitteesHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'epoch?': Uint64Schema })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AltairSyncCommitteeSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdPtcHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'slot?': Uint64Schema })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type({ slot: Uint64Schema, validators: GloasPayloadTimelinessCommitteeSchema }),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdRandaoHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'epoch?': Uint64Schema })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type({ randao: RootSchema.describe('RANDAO mix for requested epoch in state.') }),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdPendingConsolidationsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(GloasPendingConsolidationsSchema).or(ElectraPendingConsolidationsSchema),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdPendingDepositsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(GloasPendingDepositsSchema).or(ElectraPendingDepositsSchema),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdPendingPartialWithdrawalsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(GloasPendingPartialWithdrawalsSchema).or(ElectraPendingPartialWithdrawalsSchema),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdProposerLookaheadHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(type(Uint64Schema).array()).and(type('unknown[] == 64')),
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingWithdrawalsSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconStatesStateIdBuilderPendingPaymentsHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingPaymentsSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconHeadersHandler = defineHandler({
  query: { '~standard': type({ 'slot?': Uint64Schema, 'parent_root?': RootSchema })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(
        type({
          root: RootSchema,
          canonical: 'boolean',
          header: Phase0SignedBeaconBlockHeaderSchema,
        }),
      ).array(),
    })['~standard'],
  },
})

export const getEthV1BeaconHeadersBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type({
        root: RootSchema,
        canonical: 'boolean',
        header: Phase0SignedBeaconBlockHeaderSchema,
      }),
    })['~standard'],
  },
})

export const postEthV2BeaconBlindedBlocksHandler = defineHandler({
  query: { '~standard': type({ 'broadcast_validation?': BroadcastValidationSchema })['~standard'] },
  header: {
    '~standard': type({
      'eth-consensus-version':
        "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu'",
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(ElectraSignedBlindedBeaconBlockSchema).or(DenebSignedBlindedBeaconBlockSchema),
          ).or(CapellaSignedBlindedBeaconBlockSchema),
        ).or(BellatrixSignedBlindedBeaconBlockSchema),
      ).or(AltairSignedBeaconBlockSchema),
    ).or(Phase0SignedBeaconBlockSchema)['~standard'],
  },
})

export const postEthV2BeaconBlocksHandler = defineHandler({
  query: { '~standard': type({ 'broadcast_validation?': BroadcastValidationSchema })['~standard'] },
  header: {
    '~standard': type({
      'eth-consensus-version': ConsensusVersionSchema,
      'eth-builder-url?': 'string.url',
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    ).or(Phase0SignedBeaconBlockSchema)['~standard'],
  },
})

export const postEthV1BeaconExecutionPayloadBidsHandler = defineHandler({
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: { '~standard': GloasSignedExecutionPayloadBidSchema['~standard'] },
})

export const postEthV1BeaconExecutionPayloadEnvelopesHandler = defineHandler({
  query: { '~standard': type({ 'broadcast_validation?': BroadcastValidationSchema })['~standard'] },
  header: {
    '~standard': type({
      'eth-consensus-version': ConsensusVersionSchema,
      'eth-blob-data-included': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: {
    '~standard': type(GloasSignedExecutionPayloadEnvelopeContentsSchema).or(
      GloasSignedExecutionPayloadEnvelopeSchema,
    )['~standard'],
  },
})

export const getEthV1BeaconExecutionPayloadEnvelopesBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version: "'gloas'",
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasSignedExecutionPayloadEnvelopeSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconProposerPreferencesHandler = defineHandler({
  query: {
    '~standard': type({ 'slot?': Uint64Schema, 'dependent_root?': RootSchema })['~standard'],
  },
  response: {
    '~standard': type({
      version: "'gloas'",
      data: type(GloasSignedProposerPreferencesSchema).array(),
    })['~standard'],
  },
})

export const getEthV2BeaconBlocksBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getEthV1BeaconBlocksBlockIdRootHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type({
        root: RootSchema.describe('HashTreeRoot of BeaconBlock/BeaconBlockHeader object'),
      }),
    })['~standard'],
  },
})

export const getEthV2BeaconBlocksBlockIdAttestationsHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      version:
        "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(
        type(type(GloasAttestationSchema).array()).or(type(ElectraAttestationSchema).array()),
      ).or(type(Phase0AttestationSchema).array()),
    })['~standard'],
  },
})

export const getEthV1BeaconBlobsBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'versioned_hashes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VersionedHashSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlobsSchema,
    })['~standard'],
  },
})

export const getEthV1DebugBeaconDataColumnSidecarsBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'indices?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(Uint64Schema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      version: "'fulu' | 'gloas'",
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: type(GloasDataColumnSidecarsSchema).or(FuluDataColumnSidecarsSchema),
    })['~standard'],
  },
})

export const postEthV1BeaconRewardsSyncCommitteeBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type('string').describe(
        'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      ),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: SyncCommitteeRewardsSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconRewardsBlocksBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlockRewardsSchema,
    })['~standard'],
  },
})

export const postEthV1BeaconRewardsAttestationsEpochHandler = defineHandler({
  param: { '~standard': type({ epoch: Uint64Schema })['~standard'] },
  json: {
    '~standard': type(
      type('string').describe(
        'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      ),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AttestationsRewardsSchema,
    })['~standard'],
  },
})

export const getEthV1BeaconBlindedBlocksBlockIdHandler = defineHandler({
  param: { '~standard': type({ block_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getEthV1BeaconLightClientBootstrapBlockRootHandler = defineHandler({
  param: { '~standard': type({ block_root: RootSchema })['~standard'] },
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      data: type(
        type(
          type(type(GloasLightClientBootstrapSchema).or(ElectraLightClientBootstrapSchema)).or(
            DenebLightClientBootstrapSchema,
          ),
        ).or(CapellaLightClientBootstrapSchema),
      ).or(AltairLightClientBootstrapSchema),
    })['~standard'],
  },
})

export const getEthV1BeaconLightClientUpdatesHandler = defineHandler({
  query: { '~standard': type({ start_period: Uint64Schema, count: Uint64Schema })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getEthV1BeaconLightClientFinalityUpdateHandler = defineHandler({
  response: {
    '~standard': type({
      version: ConsensusVersionSchema,
      data: type(
        type(
          type(
            type(GloasLightClientFinalityUpdateSchema).or(ElectraLightClientFinalityUpdateSchema),
          ).or(DenebLightClientFinalityUpdateSchema),
        ).or(CapellaLightClientFinalityUpdateSchema),
      ).or(AltairLightClientFinalityUpdateSchema),
    })['~standard'],
  },
})

export const getEthV1BeaconLightClientOptimisticUpdateHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getEthV2BeaconPoolAttestationsHandler = defineHandler({
  query: {
    '~standard': type({ 'slot?': Uint64Schema, 'committee_index?': Uint64Schema })['~standard'],
  },
  response: {
    '~standard': type({
      version:
        "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
      data: type(
        type(type(GloasAttestationSchema).array()).or(type(ElectraAttestationSchema).array()),
      ).or(type(Phase0AttestationSchema).array()),
    })['~standard'],
  },
})

export const postEthV2BeaconPoolAttestationsHandler = defineHandler({
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: {
    '~standard': type(type(ElectraSingleAttestationSchema).array()).or(
      type(Phase0AttestationSchema).array(),
    )['~standard'],
  },
})

export const getEthV1BeaconPoolPayloadAttestationsHandler = defineHandler({
  query: { '~standard': type({ 'slot?': Uint64Schema })['~standard'] },
  response: {
    '~standard': type({ version: "'gloas'", data: type(GloasPayloadAttestationSchema).array() })[
      '~standard'
    ],
  },
})

export const postEthV1BeaconPoolPayloadAttestationsHandler = defineHandler({
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: { '~standard': type(GloasPayloadAttestationMessageSchema).array()['~standard'] },
})

export const getEthV2BeaconPoolAttesterSlashingsHandler = defineHandler({
  response: {
    '~standard': type({
      version:
        "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
      data: type(
        type(type(GloasAttesterSlashingSchema).array()).or(
          type(ElectraAttesterSlashingSchema).array(),
        ),
      ).or(type(Phase0AttesterSlashingSchema).array()),
    })['~standard'],
  },
})

export const postEthV2BeaconPoolAttesterSlashingsHandler = defineHandler({
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: {
    '~standard': type(type(GloasAttesterSlashingSchema).or(ElectraAttesterSlashingSchema)).or(
      Phase0AttesterSlashingSchema,
    )['~standard'],
  },
})

export const getEthV1BeaconPoolProposerSlashingsHandler = defineHandler({
  response: {
    '~standard': type({ data: type(Phase0ProposerSlashingSchema).array() })['~standard'],
  },
})

export const postEthV1BeaconPoolProposerSlashingsHandler = defineHandler({
  json: { '~standard': Phase0ProposerSlashingSchema['~standard'] },
})

export const postEthV1BeaconPoolSyncCommitteesHandler = defineHandler({
  json: { '~standard': type(AltairSyncCommitteeSignatureSchema).array()['~standard'] },
})

export const getEthV1BeaconPoolVoluntaryExitsHandler = defineHandler({
  response: {
    '~standard': type({ data: type(Phase0SignedVoluntaryExitSchema).array() })['~standard'],
  },
})

export const postEthV1BeaconPoolVoluntaryExitsHandler = defineHandler({
  json: { '~standard': Phase0SignedVoluntaryExitSchema['~standard'] },
})

export const getEthV1BeaconPoolBlsToExecutionChangesHandler = defineHandler({
  response: {
    '~standard': type({ data: type(CapellaSignedBLSToExecutionChangeSchema).array() })['~standard'],
  },
})

export const postEthV1BeaconPoolBlsToExecutionChangesHandler = defineHandler({
  json: { '~standard': type(CapellaSignedBLSToExecutionChangeSchema).array()['~standard'] },
})

export const getEthV2DebugBeaconStatesStateIdHandler = defineHandler({
  param: { '~standard': type({ state_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getEthV2DebugBeaconHeadsHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getEthV1DebugForkChoiceHandler = defineHandler({
  response: {
    '~standard': type({
      justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      fork_choice_nodes: type(type(NodeSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('Fork choice nodes'),
      'extra_data?': ExtraDataSchema,
    }).describe('Debugging context of fork choice')['~standard'],
  },
})

export const getEthV2DebugForkChoiceHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        justified_checkpoint: CheckpointSchema,
        finalized_checkpoint: CheckpointSchema,
        fork_choice_nodes: type(type(NodeV2Schema).array()).and(type('unknown[] >= 1')),
        extra_data: ExtraDataSchema,
      }),
    })['~standard'],
  },
})

export const getEthV1NodeIdentityHandler = defineHandler({
  response: { '~standard': type({ data: NetworkIdentitySchema })['~standard'] },
})

export const getEthV1NodePeersHandler = defineHandler({
  query: {
    '~standard': type({
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PeerConnectionStateSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'direction?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PeerConnectionDirectionSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(PeerSchema).array(),
      meta: type({ count: type('number').describe('Total number of items') }),
    })['~standard'],
  },
})

export const getEthV1NodePeersPeerIdHandler = defineHandler({
  param: { '~standard': type({ peer_id: PeerIdSchema })['~standard'] },
  response: { '~standard': type({ data: PeerSchema })['~standard'] },
})

export const getEthV1NodePeerCountHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        disconnected: Uint64Schema,
        connecting: Uint64Schema,
        connected: Uint64Schema,
        disconnecting: Uint64Schema,
      }),
    })['~standard'],
  },
})

export const getEthV1NodeVersionHandler = defineHandler({
  response: { '~standard': type({ data: type({ version: VersionSchema }) })['~standard'] },
})

export const getEthV2NodeVersionHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        beacon_node: ClientVersionV1Schema,
        'execution_client?': ClientVersionV1Schema,
      }),
    })['~standard'],
  },
})

export const getEthV1NodeSyncingHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getEthV1NodeHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'syncing_status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 599'),
    })['~standard'],
  },
})

export const getEthV1ConfigForkScheduleHandler = defineHandler({
  response: { '~standard': type({ data: type(ForkSchema).array() })['~standard'] },
})

export const getEthV1ConfigSpecHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({}).describe(
        'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
      ),
    })['~standard'],
  },
})

export const getEthV1ConfigDepositContractHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        chain_id: Uint64Schema.describe('Id of Eth1 chain on which contract is deployed.'),
        address: ExecutionAddressSchema.describe(
          'Hex encoded deposit contract address with 0x prefix',
        ),
      }),
    })['~standard'],
  },
})

export const postEthV1ValidatorDutiesAttesterEpochHandler = defineHandler({
  param: { '~standard': type({ epoch: Uint64Schema })['~standard'] },
  json: { '~standard': type(type(Uint64Schema).array()).and(type('unknown[] >= 1'))['~standard'] },
  response: {
    '~standard': type({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: type(AttesterDutySchema).array(),
    })['~standard'],
  },
})

export const getEthV1ValidatorDutiesProposerEpochHandler = defineHandler({
  param: { '~standard': type({ epoch: Uint64Schema })['~standard'] },
  response: {
    '~standard': type({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: type(ProposerDutySchema).array(),
    })['~standard'],
  },
})

export const getEthV2ValidatorDutiesProposerEpochHandler = defineHandler({
  param: { '~standard': type({ epoch: Uint64Schema })['~standard'] },
  response: {
    '~standard': type({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: type(ProposerDutySchema).array(),
    })['~standard'],
  },
})

export const postEthV1ValidatorDutiesSyncEpochHandler = defineHandler({
  param: { '~standard': type({ epoch: Uint64Schema })['~standard'] },
  json: { '~standard': type(type(Uint64Schema).array()).and(type('unknown[] >= 1'))['~standard'] },
  response: {
    '~standard': type({
      execution_optimistic: ExecutionOptimisticSchema,
      data: type(AltairSyncDutySchema).array(),
    })['~standard'],
  },
})

export const postEthV1ValidatorDutiesPtcEpochHandler = defineHandler({
  param: { '~standard': type({ epoch: Uint64Schema })['~standard'] },
  json: {
    '~standard': type(type(Uint64Schema).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)['~standard'],
  },
  response: {
    '~standard': type({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: type(PtcDutySchema).array(),
    })['~standard'],
  },
})

export const getEthV3ValidatorBlocksSlotHandler = defineHandler({
  param: { '~standard': type({ slot: Uint64Schema })['~standard'] },
  query: {
    '~standard': type({
      randao_reveal: SignatureSchema,
      'graffiti?': GraffitiSchema,
      'skip_randao_verification?': type('string').narrow(
        (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
      ),
      'builder_boost_factor?': Uint64Schema,
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postEthV4ValidatorBlocksSlotHandler = defineHandler({
  param: { '~standard': type({ slot: Uint64Schema })['~standard'] },
  query: {
    '~standard': type({
      randao_reveal: SignatureSchema,
      'graffiti?': GraffitiSchema,
      'skip_randao_verification?': type('string').narrow(
        (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
      ),
      include_payload: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: { '~standard': GloasBuilderConfigSchema['~standard'] },
  response: {
    '~standard': type({
      version: "'gloas'",
      consensus_block_value: type('string').describe('Consensus rewards for this block in Wei'),
      execution_payload_value: type('string').describe(
        'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
      ),
      execution_payload_included: type('boolean').describe(
        'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
      ),
      data: type(GloasBeaconBlockSchema).or(GloasBlockContentsSchema),
    })['~standard'],
  },
})

export const getEthV1ValidatorAttestationDataHandler = defineHandler({
  query: {
    '~standard': type({ slot: Uint64Schema, 'committee_index?': Uint64Schema })['~standard'],
  },
  response: { '~standard': type({ data: Phase0AttestationDataSchema })['~standard'] },
})

export const getEthV1ValidatorPayloadAttestationDataHandler = defineHandler({
  query: { '~standard': type({ slot: Uint64Schema })['~standard'] },
  response: {
    '~standard': type({ version: "'gloas'", data: GloasPayloadAttestationDataSchema })['~standard'],
  },
})

export const getEthV2ValidatorAggregateAttestationHandler = defineHandler({
  query: {
    '~standard': type({
      attestation_data_root: RootSchema,
      slot: Uint64Schema,
      committee_index: Uint64Schema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      version:
        "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu' | 'gloas'",
      data: type(type(GloasAttestationSchema).or(ElectraAttestationSchema)).or(
        Phase0AttestationSchema,
      ),
    })['~standard'],
  },
})

export const postEthV2ValidatorAggregateAndProofsHandler = defineHandler({
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: {
    '~standard': type(
      type(type(GloasSignedAggregateAndProofSchema).array()).or(
        type(ElectraSignedAggregateAndProofSchema).array(),
      ),
    ).or(type(Phase0SignedAggregateAndProofSchema).array())['~standard'],
  },
})

export const postEthV1ValidatorBeaconCommitteeSubscriptionsHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        validator_index: Uint64Schema,
        committee_index: Uint64Schema,
        committees_at_slot: Uint64Schema.describe('Number of committees at the returned slot'),
        slot: Uint64Schema.describe('Should be slot at which validator is assigned to attest'),
        is_aggregator: type('boolean').describe(
          'Signals to BN that a validator on the VC has been chosen for aggregator role.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const postEthV1ValidatorSyncCommitteeSubscriptionsHandler = defineHandler({
  json: { '~standard': type(AltairSyncCommitteeSubscriptionSchema).array()['~standard'] },
})

export const postEthV1ValidatorBeaconCommitteeSelectionsHandler = defineHandler({
  json: { '~standard': type(BeaconCommitteeSelectionSchema).array()['~standard'] },
  response: {
    '~standard': type({ data: type(BeaconCommitteeSelectionSchema).array() })['~standard'],
  },
})

export const getEthV1ValidatorSyncCommitteeContributionHandler = defineHandler({
  query: {
    '~standard': type({
      slot: Uint64Schema,
      subcommittee_index: Uint64Schema,
      beacon_block_root: RootSchema,
    })['~standard'],
  },
  response: { '~standard': type({ data: AltairSyncCommitteeContributionSchema })['~standard'] },
})

export const postEthV1ValidatorSyncCommitteeSelectionsHandler = defineHandler({
  json: { '~standard': type(SyncCommitteeSelectionSchema).array()['~standard'] },
  response: {
    '~standard': type({ data: type(SyncCommitteeSelectionSchema).array() })['~standard'],
  },
})

export const postEthV1ValidatorContributionAndProofsHandler = defineHandler({
  json: { '~standard': type(AltairSignedContributionAndProofSchema).array()['~standard'] },
})

export const postEthV1ValidatorPrepareBeaconProposerHandler = defineHandler({
  json: {
    '~standard': type(
      type({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema }),
    ).array()['~standard'],
  },
})

export const postEthV1ValidatorRegisterValidatorHandler = defineHandler({
  json: { '~standard': type(SignedValidatorRegistrationSchema).array()['~standard'] },
})

export const postEthV1ValidatorProposerPreferencesHandler = defineHandler({
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: { '~standard': type(GloasSignedProposerPreferencesSchema).array()['~standard'] },
})

export const postEthV1ValidatorBuilderPreferencesHandler = defineHandler({
  header: { '~standard': type({ 'eth-consensus-version': ConsensusVersionSchema })['~standard'] },
  json: {
    '~standard': type(type(GloasBuilderPreferencesEntrySchema).array()).and(
      type('unknown[] <= 4096'),
    )['~standard'],
  },
})

export const postEthV1ValidatorLivenessEpochHandler = defineHandler({
  param: { '~standard': type({ epoch: Uint64Schema })['~standard'] },
  json: { '~standard': type(type(Uint64Schema).array()).and(type('unknown[] >= 1'))['~standard'] },
  response: {
    '~standard': type({ data: type(type({ index: Uint64Schema, is_live: 'boolean' })).array() })[
      '~standard'
    ],
  },
})

export const getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootHandler = defineHandler({
  param: { '~standard': type({ slot: Uint64Schema, beacon_block_root: RootSchema })['~standard'] },
  response: {
    '~standard': type({ version: "'gloas'", data: GloasExecutionPayloadEnvelopeSchema })[
      '~standard'
    ],
  },
})

export const getEthV1EventsHandler = defineHandler({
  query: {
    '~standard': type({
      topics: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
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
      ),
    })['~standard'],
  },
})
