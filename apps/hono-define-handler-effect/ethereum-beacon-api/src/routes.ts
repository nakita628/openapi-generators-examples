import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BroadcastValidationSchema = Schema.Literals([
  'gossip',
  'consensus',
  'consensus_and_equivocation',
]).annotate({
  description: 'Level of validation that must be applied to a block before it is broadcast.',
})

export type BroadcastValidation = Schema.Schema.Type<typeof BroadcastValidationSchema>

export const Uint64Schema = Schema.String.annotate({ jsonSchemaExamples: ['1'] })

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const ValidatorStatusSchema = Schema.Literals([
  'pending_initialized',
  'pending_queued',
  'active_ongoing',
  'active_exiting',
  'active_slashed',
  'exited_unslashed',
  'exited_slashed',
  'withdrawal_possible',
  'withdrawal_done',
]).annotate({
  description:
    "Possible statuses, where `current_epoch` is the epoch of the state and `balance` is `state.balances[index]`:\n- **pending_initialized** - When the first deposit is processed, but not enough funds are available (or not yet the end of the first epoch) to get validator into the activation queue; `validator.activation_eligibility_epoch == FAR_FUTURE_EPOCH`.\n- **pending_queued** - When validator is waiting to get activated, and have enough funds etc. while in the queue, validator activation epoch keeps changing until it gets to the front and make it through (finalization is a requirement here too); `validator.activation_eligibility_epoch < FAR_FUTURE_EPOCH` and `validator.activation_epoch > current_epoch`.\n- **active_ongoing** - When validator must be attesting, and have not initiated any exit; `validator.activation_epoch <= current_epoch` and `validator.exit_epoch == FAR_FUTURE_EPOCH`.\n- **active_exiting** - When validator is still active, but filed a voluntary request to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `not validator.slashed`.\n- **active_slashed** - When validator is still active, but have a slashed status and is scheduled to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `validator.slashed`.\n- **exited_unslashed** - When validator has reached regular exit epoch, not being slashed, and doesn't have to attest any more, but cannot withdraw yet; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `not validator.slashed`.\n- **exited_slashed** - When validator has reached regular exit epoch, but was slashed, have to wait for a longer withdrawal period; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `validator.slashed`.\n- **withdrawal_possible** - After validator has exited, a while later is permitted to move funds, and is truly out of the system; `validator.withdrawable_epoch <= current_epoch` and `balance != 0`.\n- **withdrawal_done** - (not possible in phase0, except slashing full balance) - actually having moved funds away; `validator.withdrawable_epoch <= current_epoch` and `balance == 0`.\n",
  jsonSchemaExamples: ['active_ongoing'],
})

export type ValidatorStatus = Schema.Schema.Type<typeof ValidatorStatusSchema>

export const RootSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{64}$/),
).annotate({
  jsonSchemaExamples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type Root = Schema.Schema.Type<typeof RootSchema>

export const ValidatorResponseSchema = Schema.Struct({
  index: Uint64Schema.annotate({ description: 'Index of validator in validator registry.' }),
  balance: Uint64Schema.annotate({ description: 'Current validator balance in gwei.' }),
  status: ValidatorStatusSchema,
  validator: Schema.Struct({
    pubkey: Schema.Unknown,
    withdrawal_credentials: RootSchema.annotate({ description: 'Root of withdrawal credentials' }),
    effective_balance: Uint64Schema.annotate({ description: 'Balance at stake in Gwei.' }),
    slashed: Schema.Boolean.annotate({
      description: 'Was validator slashed (not longer active).',
      jsonSchemaExamples: [false],
    }),
    activation_eligibility_epoch: Uint64Schema.annotate({
      description: 'When criteria for activation were met.',
    }),
    activation_epoch: Uint64Schema.annotate({
      description: "Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated",
    }),
    exit_epoch: Uint64Schema.annotate({
      description: "Epoch when validator exited. 'FAR_FUTURE_EPOCH' if not exited.",
    }),
    withdrawable_epoch: Uint64Schema.annotate({
      description:
        "When validator can withdraw or transfer funds. 'FAR_FUTURE_EPOCH' if not defined",
    }),
  }).annotate({
    description:
      'The [`Validator`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#validator) object from the CL spec.',
  }),
})

export type ValidatorResponse = Schema.Schema.Type<typeof ValidatorResponseSchema>

export const ValidatorBalanceResponseSchema = Schema.Struct({
  index: Uint64Schema.annotate({ description: 'Index of validator in validator registry.' }),
  balance: Uint64Schema.annotate({ description: 'Current validator balance in gwei.' }),
})

export type ValidatorBalanceResponse = Schema.Schema.Type<typeof ValidatorBalanceResponseSchema>

export const ValidatorIdentityResponseSchema = Schema.Struct({
  index: Uint64Schema.annotate({ description: 'Index of validator in validator registry.' }),
  pubkey: Schema.Unknown.annotate({ description: 'Public key of validator.' }),
  activation_epoch: Uint64Schema.annotate({
    description: "Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated",
  }),
})

export type ValidatorIdentityResponse = Schema.Schema.Type<typeof ValidatorIdentityResponseSchema>

export const BuilderStatusSchema = Schema.Literals(['pending', 'active', 'exited']).annotate({
  description:
    'Possible statuses:\n- **pending** - When builder has not exited and is not yet active; `builder.withdrawable_epoch == FAR_FUTURE_EPOCH` and `is_active_builder(state, index)` returns `False`.\n- **active** - When builder is active; `is_active_builder(state, index)` returns `True`, i.e. `builder.deposit_epoch < state.finalized_checkpoint.epoch` and `builder.withdrawable_epoch == FAR_FUTURE_EPOCH`.\n- **exited** - When builder has exited; `builder.withdrawable_epoch != FAR_FUTURE_EPOCH`.\n',
  jsonSchemaExamples: ['active'],
})

export type BuilderStatus = Schema.Schema.Type<typeof BuilderStatusSchema>

export const ExecutionAddressSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{40}$/),
).annotate({
  description: 'An address on the execution (Ethereum 1) network.',
  jsonSchemaExamples: ['0xAbcF8e0d4e9587369b2301D0790347320302cc09'],
})

export type ExecutionAddress = Schema.Schema.Type<typeof ExecutionAddressSchema>

export const GloasBuilderSchema = Schema.Struct({
  pubkey: Schema.Unknown,
  version: Schema.Unknown.annotate({ description: 'Builder version.' }),
  execution_address: ExecutionAddressSchema.annotate({
    description: 'Execution-layer address that receives builder withdrawals.',
  }),
  balance: Uint64Schema.annotate({ description: 'Current builder balance in gwei.' }),
  deposit_epoch: Uint64Schema.annotate({
    description: 'Epoch when the builder deposit was processed.',
  }),
  withdrawable_epoch: Uint64Schema.annotate({
    description: "Epoch when the builder can withdraw. 'FAR_FUTURE_EPOCH' if not exiting.",
  }),
}).annotate({
  description:
    'The [`Builder`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builder) object from the CL Gloas spec.',
})

export type GloasBuilder = Schema.Schema.Type<typeof GloasBuilderSchema>

export const BuilderResponseSchema = Schema.Struct({
  index: Uint64Schema.annotate({ description: 'Index of builder in builder registry.' }),
  status: BuilderStatusSchema,
  builder: GloasBuilderSchema,
})

export type BuilderResponse = Schema.Schema.Type<typeof BuilderResponseSchema>

export const CommitteeSchema = Schema.Struct({
  index: Uint64Schema.annotate({ description: 'Committee index at a slot' }),
  slot: Uint64Schema,
  validators: Schema.Array(Uint64Schema).annotate({
    description: 'List of validator indices assigned to this committee',
  }),
}).annotate({
  description:
    'Group of validators assigned to attest at specific slot and that have the same committee index (shard in phase 1)',
})

export type Committee = Schema.Schema.Type<typeof CommitteeSchema>

export const AttesterDutySchema = Schema.Struct({
  pubkey: Schema.Unknown,
  validator_index: Uint64Schema.annotate({
    description: 'Index of validator in validator registry',
  }),
  committee_index: Uint64Schema.annotate({ description: 'The committee index' }),
  committee_length: Uint64Schema.annotate({ description: 'Number of validators in committee' }),
  committees_at_slot: Uint64Schema.annotate({
    description: 'Number of committees at the provided slot',
  }),
  validator_committee_index: Uint64Schema.annotate({
    description: 'Index of validator in committee',
  }),
  slot: Uint64Schema.annotate({ description: 'The slot at which the validator must attest.' }),
})

export type AttesterDuty = Schema.Schema.Type<typeof AttesterDutySchema>

export const ProposerDutySchema = Schema.Struct({
  pubkey: Schema.Unknown,
  validator_index: Uint64Schema.annotate({
    description: 'Index of validator in validator registry.',
  }),
  slot: Uint64Schema.annotate({
    description: 'The slot at which the validator must propose block.',
  }),
})

export type ProposerDuty = Schema.Schema.Type<typeof ProposerDutySchema>

export const PtcDutySchema = Schema.Struct({
  pubkey: Schema.Unknown,
  validator_index: Uint64Schema.annotate({
    description: 'Index of validator in validator registry.',
  }),
  slot: Uint64Schema.annotate({
    description: 'The slot at which the validator must perform PTC duties.',
  }),
})

export type PtcDuty = Schema.Schema.Type<typeof PtcDutySchema>

export const AltairSyncDutySchema = Schema.Struct({
  pubkey: Schema.Unknown,
  validator_index: Uint64Schema.annotate({
    description: 'Index of validator in validator registry.',
  }),
  validator_sync_committee_indices: Schema.Array(Uint64Schema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The indices of the validator in the sync committee.' }),
})

export type AltairSyncDuty = Schema.Schema.Type<typeof AltairSyncDutySchema>

export const SignatureSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{192}$/),
).annotate({
  jsonSchemaExamples: [
    '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
  ],
})

export type Signature = Schema.Schema.Type<typeof SignatureSchema>

export const BeaconCommitteeSelectionSchema = Schema.Struct({
  validator_index: Uint64Schema.annotate({ description: 'Index of the validator' }),
  slot: Uint64Schema.annotate({
    description: 'The slot at which a validator is assigned to attest',
  }),
  selection_proof: SignatureSchema.annotate({
    description:
      'The `slot_signature` calculated by the validator for the upcoming attestation slot',
  }),
})

export type BeaconCommitteeSelection = Schema.Schema.Type<typeof BeaconCommitteeSelectionSchema>

export const SyncCommitteeSelectionSchema = Schema.Struct({
  validator_index: Uint64Schema.annotate({ description: 'Index of the validator' }),
  slot: Uint64Schema.annotate({
    description: 'The slot at which validator is assigned to produce a sync committee contribution',
  }),
  subcommittee_index: Uint64Schema.annotate({
    description: 'SubcommitteeIndex to which the validator is assigned',
  }),
  selection_proof: SignatureSchema.annotate({
    description:
      'The `slot_signature` calculated by the validator for the upcoming sync committee slot',
  }),
})

export type SyncCommitteeSelection = Schema.Schema.Type<typeof SyncCommitteeSelectionSchema>

export const ForkVersionSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{8}$/),
).annotate({ description: 'a fork version number', jsonSchemaExamples: ['0x00000000'] })

export type ForkVersion = Schema.Schema.Type<typeof ForkVersionSchema>

export const ForkSchema = Schema.Struct({
  previous_version: ForkVersionSchema,
  current_version: ForkVersionSchema,
  epoch: Uint64Schema,
}).annotate({
  description:
    'The [`Fork`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object from the CL spec.',
})

export type Fork = Schema.Schema.Type<typeof ForkSchema>

export const CheckpointSchema = Schema.Struct({ epoch: Uint64Schema, root: RootSchema }).annotate({
  description:
    'The [`Checkpoint`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#checkpoint) object from the CL spec.',
})

export type Checkpoint = Schema.Schema.Type<typeof CheckpointSchema>

export const PeerIdSchema = Schema.String.annotate({
  description:
    'Cryptographic hash of a peer’s public key. [Read more](https://docs.libp2p.io/concepts/peer-id/)',
  jsonSchemaExamples: ['QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
})

export type PeerId = Schema.Schema.Type<typeof PeerIdSchema>

export const NetworkIdentitySchema = Schema.Struct({
  peer_id: PeerIdSchema,
  enr: Schema.String.annotate({
    description: 'Ethereum node record. [Read more](https://eips.ethereum.org/EIPS/eip-778)',
    jsonSchemaExamples: [
      'enr:-IS4QHCYrYZbAKWCBRlAy5zzaDZXJBGkcnh4MHcBFZntXNFrdvJjX04jRzjzCBOonrkTfj499SZuOh8R33Ls8RRcy5wBgmlkgnY0gmlwhH8AAAGJc2VjcDI1NmsxoQPKY0yuDUmstAHYpMa2_oxVtw0RW_QAdpzBQA8yWM0xOIN1ZHCCdl8',
    ],
  }),
  p2p_addresses: Schema.Array(
    Schema.String.annotate({
      description:
        "Node's addresses on which eth2 RPC requests are served. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
      jsonSchemaExamples: [
        '/ip4/7.7.7.7/tcp/4242/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N',
      ],
    }),
  ),
  discovery_addresses: Schema.Array(
    Schema.Unknown.annotate({
      description:
        "Node's addresses on which is listening for discv5 requests. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
      jsonSchemaExamples: [
        '/ip4/7.7.7.7/udp/30303/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N',
      ],
    }),
  ),
  metadata: Schema.Struct({
    seq_number: Uint64Schema.annotate({
      description:
        "Uint64 starting at 0 used to version the node's metadata. If any other field in the local MetaData changes, the node MUST increment seq_number by 1.",
    }),
    attnets: Schema.Unknown.annotate({
      description: "Bitvector representing the node's persistent attestation subnet subscriptions.",
      jsonSchemaExamples: ['0x0000000000000000'],
    }),
    syncnets: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          "Bitvector representing the node's sync committee subnet subscriptions. This metadata is not present in phase0, but will be present in Altair.",
        jsonSchemaExamples: ['0x0f'],
      }),
    ),
    custody_group_count: Schema.optionalKey(
      Uint64Schema.annotate({
        description:
          "Uint64 representing the node's custody group count. The metadata is present from the Fulu fork.",
      }),
    ),
  }).annotate({
    description:
      'Based on eth2 [Metadata object](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/p2p-interface.md#metadata)',
  }),
})

export type NetworkIdentity = Schema.Schema.Type<typeof NetworkIdentitySchema>

export const PeerConnectionStateSchema = Schema.Literals([
  'disconnected',
  'connecting',
  'connected',
  'disconnecting',
])

export type PeerConnectionState = Schema.Schema.Type<typeof PeerConnectionStateSchema>

export const PeerConnectionDirectionSchema = Schema.Literals(['inbound', 'outbound'])

export type PeerConnectionDirection = Schema.Schema.Type<typeof PeerConnectionDirectionSchema>

export const PeerSchema = Schema.Struct({
  peer_id: PeerIdSchema,
  enr: Schema.Union([Schema.Null, Schema.Unknown]),
  last_seen_p2p_address: Schema.Unknown.annotate({
    description: 'Multiaddrs used in last peer connection.',
  }),
  state: PeerConnectionStateSchema,
  direction: PeerConnectionDirectionSchema,
})

export type Peer = Schema.Schema.Type<typeof PeerSchema>

export const GenesisTimeSchema = Schema.String.annotate({
  description:
    'The genesis_time configured for the beacon node, which is the unix time in seconds at which the Eth2.0 chain began.',
  jsonSchemaExamples: ['1590832934'],
})

export type GenesisTime = Schema.Schema.Type<typeof GenesisTimeSchema>

export const VersionSchema = Schema.String.annotate({
  description:
    'A string which uniquely identifies the client implementation and its version; similar to [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3).',
  jsonSchemaExamples: ['Lighthouse/v0.1.5 (Linux x86_64)'],
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const ClientVersionV1Schema = Schema.Struct({
  code: Schema.Literals([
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
  ]).annotate({
    description:
      'A two-character client code that uniquely maps to a client name as defined in the [Engine API](https://github.com/ethereum/execution-apis/blob/1ca0818569467cff85b7f41372f22e728d5daa14/src/engine/identification.md#clientcode).',
    jsonSchemaExamples: ['LS'],
  }),
  name: Schema.String.annotate({
    description: 'Human-readable name of the client, e.g. `Lighthouse` or `go-ethereum`.',
    jsonSchemaExamples: ['Lodestar'],
  }),
  version: Schema.String.annotate({
    description:
      'The version string of the current implementation e.g. `v4.6.0` or `1.0.0-alpha.1` or `1.0.0+20130313144700`.',
    jsonSchemaExamples: ['v1.23.4'],
  }),
  commit: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x[a-fA-F0-9]{8}$/),
  ).annotate({
    description:
      '4 bytes - first four bytes of the latest commit hash of this build e.g. `0xfa4ff922`.',
    jsonSchemaExamples: ['0xfa4ff922'],
  }),
}).annotate({
  description:
    'A structure which uniquely identifies a client implementation and its version. Mirrors the client version specification in the [Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).',
})

export type ClientVersionV1 = Schema.Schema.Type<typeof ClientVersionV1Schema>

export const DependentRootSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{64}$/),
).annotate({
  description: 'The block root that this response is dependent on.',
  jsonSchemaExamples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type DependentRoot = Schema.Schema.Type<typeof DependentRootSchema>

export const ExecutionOptimisticSchema = Schema.Boolean.annotate({
  description:
    'True if the response references an unverified execution payload. Optimistic information may be invalidated at a later time. If the field is not present, assume the False value.',
  jsonSchemaExamples: [false],
})

export type ExecutionOptimistic = Schema.Schema.Type<typeof ExecutionOptimisticSchema>

export const FinalizedSchema = Schema.Boolean.annotate({
  description:
    'True if the response references the finalized history of the chain, as determined by fork choice. If the field is not present, additional calls are necessary to compare the epoch of the requested information with the finalized checkpoint.',
  jsonSchemaExamples: [false],
})

export type Finalized = Schema.Schema.Type<typeof FinalizedSchema>

export const GraffitiSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{64}$/),
).annotate({
  jsonSchemaExamples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type Graffiti = Schema.Schema.Type<typeof GraffitiSchema>

export const ErrorMessageSchema = Schema.Struct({
  code: Schema.Number.annotate({
    description: 'Either specific error code in case of invalid request or http status code',
    jsonSchemaExamples: [404],
  }),
  message: Schema.String.annotate({ description: 'Message describing error' }),
  stacktraces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional stacktraces, sent when node is in debug mode',
    }),
  ),
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const IndexedErrorMessageSchema = Schema.Struct({
  code: Schema.Number.annotate({
    description: 'Either specific error code in case of invalid request or http status code',
    jsonSchemaExamples: [400],
  }),
  message: Schema.String.annotate({
    description: 'Message describing error',
    jsonSchemaExamples: ['some failures'],
  }),
  failures: Schema.Array(
    Schema.Struct({
      index: Schema.Number.annotate({
        description: 'Index of item in the request list that caused the error',
        jsonSchemaExamples: [3],
      }),
      message: Schema.String.annotate({
        description: 'Message describing error',
        jsonSchemaExamples: ['invalid signature'],
      }),
    }),
  ).annotate({ description: 'List of individual items that have failed' }),
})

export type IndexedErrorMessage = Schema.Schema.Type<typeof IndexedErrorMessageSchema>

export const Phase0AttestationDataSchema = Schema.Struct({
  slot: Uint64Schema,
  index: Uint64Schema.annotate({ jsonSchemaExamples: ['0'] }),
  beacon_block_root: RootSchema.annotate({ description: 'LMD GHOST vote.' }),
  source: CheckpointSchema,
  target: CheckpointSchema,
}).annotate({
  description:
    'The [`AttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestationdata) object from the CL spec.',
})

export type Phase0AttestationData = Schema.Schema.Type<typeof Phase0AttestationDataSchema>

export const Phase0BeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown,
  block_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  state_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  historical_roots: Schema.Array(RootSchema).annotate({
    description: 'Variable length list, maximum 16777216 items',
  }),
  eth1_data: Schema.Unknown,
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 1099511627776 items',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
  }),
  randao_mixes: Schema.Array(Schema.Unknown).annotate({
    description: 'Fixed length of 65536 items',
  }),
  slashings: Schema.Array(Uint64Schema).annotate({
    description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
  }),
  previous_epoch_attestations: Schema.Array(Schema.Unknown),
  current_epoch_attestations: Schema.Array(
    Schema.Struct({
      aggregation_bits: Schema.String.check(
        Schema.isPattern(/^[0-9a-fA-F]*$/),
        Schema.isPattern(/^0x[a-fA-F0-9]{2,}$/),
      ).annotate({ description: 'Attester aggregation bits.', jsonSchemaExamples: ['0x01'] }),
      data: Phase0AttestationDataSchema,
      inclusion_delay: Uint64Schema,
      proposer_index: Uint64Schema,
    }).annotate({
      description:
        'The [`PendingAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#pendingattestation) object from the CL spec.',
    }),
  ),
  justification_bits: Schema.Unknown.annotate({
    description: 'Bit set for every recent justified epoch',
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beacon-state) object from the CL spec.',
})

export type Phase0BeaconState = Schema.Schema.Type<typeof Phase0BeaconStateSchema>

export const Phase0SignedBeaconBlockHeaderSchema = Schema.Struct({
  message: Schema.Unknown,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblockheader) object envelope from the CL spec.',
})

export type Phase0SignedBeaconBlockHeader = Schema.Schema.Type<
  typeof Phase0SignedBeaconBlockHeaderSchema
>

export const Phase0ProposerSlashingSchema = Schema.Struct({
  signed_header_1: Phase0SignedBeaconBlockHeaderSchema,
  signed_header_2: Phase0SignedBeaconBlockHeaderSchema,
}).annotate({
  description:
    'The [`ProposerSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#proposerslashing) object from the CL spec.',
})

export type Phase0ProposerSlashing = Schema.Schema.Type<typeof Phase0ProposerSlashingSchema>

export const Phase0AttesterSlashingSchema = Schema.Struct({
  attestation_1: Schema.Struct({
    attesting_indices: Schema.Array(Uint64Schema)
      .check(Schema.isMaxLength(2048))
      .annotate({ description: 'Attesting validator indices' }),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.annotate({
      description:
        'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
    }),
  }).annotate({
    description:
      'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#indexedattestation) object from the CL spec.',
  }),
  attestation_2: Schema.suspend(
    () =>
      Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf3PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
  ),
}).annotate({
  description:
    'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attesterslashing) object from the CL spec.',
})

export type Phase0AttesterSlashing = Schema.Schema.Type<typeof Phase0AttesterSlashingSchema>

export const Phase0AttestationSchema = Schema.Struct({
  aggregation_bits: Schema.Unknown.annotate({ description: 'Attester aggregation bits.' }),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.annotate({ description: 'BLS aggregate signature.' }),
}).annotate({
  description:
    'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestation) object from the CL spec.',
})

export type Phase0Attestation = Schema.Schema.Type<typeof Phase0AttestationSchema>

export const Phase0SignedVoluntaryExitSchema = Schema.Struct({
  message: Schema.Struct({
    epoch: Uint64Schema.annotate({ description: 'Minimum epoch for processing exit.' }),
    validator_index: Uint64Schema.annotate({ description: 'Index of the exiting validator.' }),
  }).annotate({
    description:
      'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
  }),
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
})

export type Phase0SignedVoluntaryExit = Schema.Schema.Type<typeof Phase0SignedVoluntaryExitSchema>

export const Phase0BeaconBlockSchema = Schema.Struct({
  ...Schema.Struct({
    slot: Uint64Schema.annotate({ description: 'The slot to which this block corresponds.' }),
    proposer_index: Uint64Schema.annotate({
      description: 'Index of validator in validator registry.',
    }),
    parent_root: RootSchema.annotate({
      description: 'The signing merkle root of the parent `BeaconBlock`.',
    }),
    state_root: RootSchema.annotate({
      description: 'The tree hash merkle root of the `BeaconState` for the `BeaconBlock`.',
    }),
  }).fields,
  ...Schema.Struct({
    body: Schema.Struct({
      randao_reveal: SignatureSchema.annotate({
        description: 'The RanDAO reveal value provided by the validator.',
      }),
      eth1_data: Schema.Unknown,
      graffiti: GraffitiSchema,
      proposer_slashings: Schema.Array(Phase0ProposerSlashingSchema),
      attester_slashings: Schema.Array(Phase0AttesterSlashingSchema),
      attestations: Schema.Array(Phase0AttestationSchema),
      deposits: Schema.Array(Schema.Unknown),
      voluntary_exits: Schema.Array(Phase0SignedVoluntaryExitSchema),
    }).annotate({
      description:
        'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockbody) object from the CL spec.',
    }),
  }).fields,
}).annotate({
  description:
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL spec.',
})

export type Phase0BeaconBlock = Schema.Schema.Type<typeof Phase0BeaconBlockSchema>

export const Phase0SignedBeaconBlockSchema = Schema.Struct({
  message: Phase0BeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL spec.',
})

export type Phase0SignedBeaconBlock = Schema.Schema.Type<typeof Phase0SignedBeaconBlockSchema>

export const Phase0SignedAggregateAndProofSchema = Schema.Struct({
  message: Schema.Struct({
    ...Schema.Struct({
      aggregator_index: Uint64Schema,
      aggregate: Phase0AttestationSchema,
    }).annotate({
      description:
        'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#aggregateandproof) without selection_proof',
    }).fields,
    ...Schema.Struct({ selection_proof: SignatureSchema }).fields,
  }),
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#signedaggregateandproof) object',
})

export type Phase0SignedAggregateAndProof = Schema.Schema.Type<
  typeof Phase0SignedAggregateAndProofSchema
>

export const AltairBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Struct({
          randao_reveal: SignatureSchema.annotate({
            description: 'The RanDAO reveal value provided by the validator.',
          }),
          eth1_data: Schema.Unknown,
          graffiti: GraffitiSchema,
          proposer_slashings: Schema.Array(Phase0ProposerSlashingSchema),
          attester_slashings: Schema.Array(Phase0AttesterSlashingSchema),
          attestations: Schema.Array(Phase0AttestationSchema),
          deposits: Schema.Array(Schema.Unknown),
          voluntary_exits: Schema.Array(Phase0SignedVoluntaryExitSchema),
          sync_aggregate: Schema.Unknown,
        }).annotate({
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconblockbody) object from the CL Altair spec.',
        }),
      }),
    )(input),
  ),
).annotate({
  description:
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Altair spec.',
})

export type AltairBeaconBlock = Schema.Schema.Type<typeof AltairBeaconBlockSchema>

export const AltairSignedBeaconBlockSchema = Schema.Struct({
  message: AltairBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Altair spec.',
})

export type AltairSignedBeaconBlock = Schema.Schema.Type<typeof AltairSignedBeaconBlockSchema>

export const AltairLightClientBootstrapSchema = Schema.Struct({
  header: Schema.Struct({ beacon: Schema.Unknown }),
  current_sync_committee: Schema.Unknown,
  current_sync_committee_branch: Schema.Unknown,
})

export type AltairLightClientBootstrap = Schema.Schema.Type<typeof AltairLightClientBootstrapSchema>

export const AltairLightClientUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  next_sync_committee_branch: Schema.Unknown,
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type AltairLightClientUpdate = Schema.Schema.Type<typeof AltairLightClientUpdateSchema>

export const AltairLightClientFinalityUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type AltairLightClientFinalityUpdate = Schema.Schema.Type<
  typeof AltairLightClientFinalityUpdateSchema
>

export const AltairLightClientOptimisticUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type AltairLightClientOptimisticUpdate = Schema.Schema.Type<
  typeof AltairLightClientOptimisticUpdateSchema
>

export const AltairBeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown,
  block_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  state_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  historical_roots: Schema.Array(RootSchema).annotate({
    description: 'Variable length list, maximum 16777216 items',
  }),
  eth1_data: Schema.Unknown,
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 1099511627776 items',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
  }),
  randao_mixes: Schema.Array(Schema.Unknown).annotate({
    description: 'Fixed length of 65536 items',
  }),
  slashings: Schema.Array(Uint64Schema).annotate({
    description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
  }),
  previous_epoch_participation: Schema.Unknown,
  current_epoch_participation: Schema.Unknown,
  justification_bits: Schema.Unknown.annotate({
    description: 'Bit set for every recent justified epoch',
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: Schema.Array(Uint64Schema).annotate({
    description:
      'Per-validator inactivity scores. New in Altair. Variable length list, maximum 1099511627776 items',
  }),
  current_sync_committee: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconstate) object from the CL Altair spec.',
})

export type AltairBeaconState = Schema.Schema.Type<typeof AltairBeaconStateSchema>

export const AltairSyncCommitteeSignatureSchema = Schema.Struct({
  slot: Uint64Schema,
  beacon_block_root: RootSchema,
  validator_index: Uint64Schema,
  signature: SignatureSchema,
})

export type AltairSyncCommitteeSignature = Schema.Schema.Type<
  typeof AltairSyncCommitteeSignatureSchema
>

export const AltairSyncCommitteeSubscriptionSchema = Schema.Struct({
  validator_index: Uint64Schema,
  sync_committee_indices: Schema.Array(Uint64Schema),
  until_epoch: Uint64Schema.annotate({
    description:
      'The final epoch (exclusive value) that the specified validator requires the subscription for.',
  }),
})

export type AltairSyncCommitteeSubscription = Schema.Schema.Type<
  typeof AltairSyncCommitteeSubscriptionSchema
>

export const AltairSyncCommitteeContributionSchema = Schema.Struct({
  slot: Uint64Schema.annotate({
    description: 'The slot at which the validator is providing a sync committee contribution.',
  }),
  beacon_block_root: RootSchema.annotate({ description: 'Block root for this contribution.' }),
  subcommittee_index: Uint64Schema.annotate({
    description: 'The index of the subcommittee that the contribution pertains to.',
  }),
  aggregation_bits: Schema.Unknown.annotate({
    description:
      'A bit is set if a signature from the validator at the corresponding index in the subcommittee is present in the aggregate `signature`.',
    jsonSchemaExamples: ['0xffffffffffffffffffffffffffffffff'],
  }),
  signature: SignatureSchema.annotate({
    description: 'Signature by the validator(s) over the block root of `slot`',
  }),
})

export type AltairSyncCommitteeContribution = Schema.Schema.Type<
  typeof AltairSyncCommitteeContributionSchema
>

export const AltairContributionAndProofSchema = Schema.Struct({
  aggregator_index: Uint64Schema.annotate({
    description: 'Index of validator in validator registry.',
  }),
  selection_proof: SignatureSchema,
  contribution: AltairSyncCommitteeContributionSchema,
})

export type AltairContributionAndProof = Schema.Schema.Type<typeof AltairContributionAndProofSchema>

export const AltairSignedContributionAndProofSchema = Schema.Struct({
  message: AltairContributionAndProofSchema,
  signature: SignatureSchema,
})

export type AltairSignedContributionAndProof = Schema.Schema.Type<
  typeof AltairSignedContributionAndProofSchema
>

export const AltairSyncCommitteeSchema = Schema.Struct({
  validators: Schema.Array(Uint64Schema).annotate({
    description: 'all of the validator indices in the current sync committee',
  }),
  validator_aggregates: Schema.Array(
    Schema.Unknown.annotate({ description: 'Subcommittee slices of the current sync committee' }),
  ),
})

export type AltairSyncCommittee = Schema.Schema.Type<typeof AltairSyncCommitteeSchema>

export const BellatrixBeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown,
  block_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  state_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  historical_roots: Schema.Array(RootSchema).annotate({
    description: 'Variable length list, maximum 16777216 items',
  }),
  eth1_data: Schema.Unknown,
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 1099511627776 items',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Validator balances in Gwei. Variable length list, maximum 1099511627776 items',
  }),
  randao_mixes: Schema.Array(Schema.Unknown).annotate({
    description: 'Fixed length of 65536 items',
  }),
  slashings: Schema.Array(Uint64Schema).annotate({
    description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
  }),
  previous_epoch_participation: Schema.Unknown,
  current_epoch_participation: Schema.Unknown,
  justification_bits: Schema.Unknown.annotate({
    description: 'Bit set for every recent justified epoch',
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: Schema.Array(Uint64Schema).annotate({
    description:
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
  }),
  current_sync_committee: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  latest_execution_payload_header: Schema.Unknown.check(
    Schema.makeFilter((input) =>
      Schema.is(Schema.Struct({ transactions_root: RootSchema }))(input),
    ),
  ).annotate({
    description:
      'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayloadheader) object from the CL Bellatrix spec.',
  }),
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconstate) object from the Eth2.0 Bellatrix spec.',
})

export type BellatrixBeaconState = Schema.Schema.Type<typeof BellatrixBeaconStateSchema>

export const BellatrixBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Struct({
          ...Schema.Struct({
            randao_reveal: SignatureSchema.annotate({
              description: 'The RanDAO reveal value provided by the validator.',
            }),
            eth1_data: Schema.Unknown,
            graffiti: GraffitiSchema,
            proposer_slashings: Schema.Array(Phase0ProposerSlashingSchema),
            attester_slashings: Schema.Array(Phase0AttesterSlashingSchema),
            attestations: Schema.Array(Phase0AttestationSchema),
            deposits: Schema.Array(Schema.Unknown),
            voluntary_exits: Schema.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: Schema.Unknown,
          }).annotate({
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec.',
          }).fields,
          ...Schema.Struct({
            execution_payload: Schema.Struct({
              ...Schema.Struct({
                parent_hash: Schema.Unknown,
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: Schema.Unknown,
                prev_randao: Schema.Unknown,
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: Schema.Unknown,
                base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                block_hash: Schema.Unknown,
              }).annotate({
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayload) object from the CL Bellatrix spec.',
              }).fields,
              ...Schema.Struct({ transactions: Schema.Unknown }).fields,
            }),
          }).fields,
        }),
      }),
    )(input),
  ),
).annotate({
  description:
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec.',
})

export type BellatrixBeaconBlock = Schema.Schema.Type<typeof BellatrixBeaconBlockSchema>

export const BellatrixSignedBeaconBlockSchema = Schema.Struct({
  message: BellatrixBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec.',
})

export type BellatrixSignedBeaconBlock = Schema.Schema.Type<typeof BellatrixSignedBeaconBlockSchema>

export const BellatrixBlindedBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Unknown.check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Struct({ execution_payload_header: Schema.Unknown }))(input),
          ),
        ).annotate({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec, which contains a transactions root rather than a full transactions list.',
        }),
      }),
    )(input),
  ),
).annotate({
  description:
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
})

export type BellatrixBlindedBeaconBlock = Schema.Schema.Type<
  typeof BellatrixBlindedBeaconBlockSchema
>

export const BellatrixSignedBlindedBeaconBlockSchema = Schema.Struct({
  message: BellatrixBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
})

export type BellatrixSignedBlindedBeaconBlock = Schema.Schema.Type<
  typeof BellatrixSignedBlindedBeaconBlockSchema
>

export const ConsensusVersionSchema = Schema.Literals([
  'phase0',
  'altair',
  'bellatrix',
  'capella',
  'deneb',
  'electra',
  'fulu',
  'gloas',
]).annotate({ jsonSchemaExamples: ['gloas'] })

export type ConsensusVersion = Schema.Schema.Type<typeof ConsensusVersionSchema>

export const SignedValidatorRegistrationSchema = Schema.Struct({
  message: Schema.Struct({
    fee_recipient: ExecutionAddressSchema.annotate({
      description: 'Address to receive fees from the block.',
    }),
    gas_limit: Uint64Schema.annotate({ description: 'Preferred gas limit of validator.' }),
    timestamp: Uint64Schema.annotate({ description: 'Unix timestamp of registration.' }),
    pubkey: Schema.Unknown.annotate({ description: 'BLS public key of validator.' }),
  }).annotate({
    description: 'The `ValidatorRegistration` object from the Builder API specification.',
  }),
  signature: SignatureSchema,
}).annotate({
  description: 'The `SignedValidatorRegistration` object from the Builder API specification.',
})

export type SignedValidatorRegistration = Schema.Schema.Type<
  typeof SignedValidatorRegistrationSchema
>

export const CapellaBeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown,
  block_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  state_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  historical_roots: Schema.Array(RootSchema).annotate({
    description:
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
  }),
  eth1_data: Schema.Unknown,
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 1099511627776 items',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
  }),
  randao_mixes: Schema.Array(Schema.Unknown).annotate({
    description: 'Fixed length of 65536 items',
  }),
  slashings: Schema.Array(Uint64Schema).annotate({
    description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
  }),
  previous_epoch_participation: Schema.Unknown,
  current_epoch_participation: Schema.Unknown,
  justification_bits: Schema.Unknown.annotate({
    description: 'Bit set for every recent justified epoch',
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: Schema.Array(Uint64Schema).annotate({
    description:
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
  }),
  current_sync_committee: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  latest_execution_payload_header: Schema.Unknown.check(
    Schema.makeFilter((input) =>
      Schema.is(Schema.Struct({ transactions_root: RootSchema, withdrawals_root: RootSchema }))(
        input,
      ),
    ),
  ).annotate({
    description:
      'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayloadheader) object from the CL Capella spec.',
  }),
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 16777216 items',
  }),
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconstate) object from the Eth2.0 Capella spec.',
})

export type CapellaBeaconState = Schema.Schema.Type<typeof CapellaBeaconStateSchema>

export const CapellaSignedBLSToExecutionChangeSchema = Schema.Struct({
  message: Schema.Struct({
    validator_index: Uint64Schema.annotate({
      description: 'Index of the validator for which credentials will be changed.',
    }),
    from_bls_pubkey: Schema.Unknown.annotate({
      description: 'Public key of existing credentials.',
    }),
    to_execution_address: ExecutionAddressSchema.annotate({
      description: 'Execution address to which the credentials will be changed.',
    }),
  }).annotate({
    description:
      'The [`BLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#blstoexecutionchange) object from the CL spec.',
  }),
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#signedblstoexecutionchange) object from the CL spec.',
})

export type CapellaSignedBLSToExecutionChange = Schema.Schema.Type<
  typeof CapellaSignedBLSToExecutionChangeSchema
>

export const CapellaWithdrawalSchema = Schema.Struct({
  index: Uint64Schema.annotate({ description: 'The index of the withdrawal.' }),
  validator_index: Uint64Schema.annotate({
    description: 'The index of the withdrawing validator.',
  }),
  address: ExecutionAddressSchema.annotate({
    description: 'The address to which the withdrawal is credited.',
  }),
  amount: Uint64Schema.annotate({ description: 'The value withdrawn (gwei).' }),
})

export type CapellaWithdrawal = Schema.Schema.Type<typeof CapellaWithdrawalSchema>

export const CapellaBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Struct({
          ...Schema.Struct({
            randao_reveal: SignatureSchema.annotate({
              description: 'The RanDAO reveal value provided by the validator.',
            }),
            eth1_data: Schema.Unknown,
            graffiti: GraffitiSchema,
            proposer_slashings: Schema.Array(Phase0ProposerSlashingSchema),
            attester_slashings: Schema.Array(Phase0AttesterSlashingSchema),
            attestations: Schema.Array(Phase0AttestationSchema),
            deposits: Schema.Array(Schema.Unknown),
            voluntary_exits: Schema.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: Schema.Unknown,
            bls_to_execution_changes: Schema.Array(CapellaSignedBLSToExecutionChangeSchema),
          }).annotate({
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec.',
          }).fields,
          ...Schema.Struct({
            execution_payload: Schema.Struct({
              ...Schema.Struct({
                parent_hash: Schema.Unknown,
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: Schema.Unknown,
                prev_randao: Schema.Unknown,
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: Schema.Unknown,
                base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                block_hash: Schema.Unknown,
              }).annotate({
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayload) object from the CL Capella spec.',
              }).fields,
              ...Schema.Struct({
                transactions: Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-9a-fA-F]*$/),
                    Schema.isPattern(/^0x[a-fA-F0-9]{0,2147483648}$/),
                  ).annotate({
                    description: 'A transaction on the execution (Ethereum 1) network.',
                    jsonSchemaExamples: [
                      '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
                    ],
                  }),
                ).check(Schema.isMaxLength(1048576)),
                withdrawals: Schema.Array(CapellaWithdrawalSchema).check(Schema.isMaxLength(16)),
              }).fields,
            }),
          }).fields,
        }),
      }),
    )(input),
  ),
).annotate({
  description:
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec.',
})

export type CapellaBeaconBlock = Schema.Schema.Type<typeof CapellaBeaconBlockSchema>

export const CapellaSignedBeaconBlockSchema = Schema.Struct({
  message: CapellaBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec.',
})

export type CapellaSignedBeaconBlock = Schema.Schema.Type<typeof CapellaSignedBeaconBlockSchema>

export const CapellaBlindedBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Unknown.check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Struct({ execution_payload_header: Schema.Unknown }))(input),
          ),
        ).annotate({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec, which contains a transactions root rather than a full transactions list.',
        }),
      }),
    )(input),
  ),
).annotate({
  description:
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
})

export type CapellaBlindedBeaconBlock = Schema.Schema.Type<typeof CapellaBlindedBeaconBlockSchema>

export const CapellaSignedBlindedBeaconBlockSchema = Schema.Struct({
  message: CapellaBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
})

export type CapellaSignedBlindedBeaconBlock = Schema.Schema.Type<
  typeof CapellaSignedBlindedBeaconBlockSchema
>

export const CapellaLightClientBootstrapSchema = Schema.Struct({
  header: Schema.Struct({
    beacon: Schema.Unknown,
    execution: Schema.Unknown,
    execution_branch: Schema.suspend(
      () =>
        Paths1eth1v11beacon1lightClient1updatesGetResponses200ContentApplication1jsonSchemaItemsPropertiesDataAnyOf1PropertiesAttestedHeaderPropertiesExecutionBranch,
    ),
  }),
  current_sync_committee: Schema.Unknown,
  current_sync_committee_branch: Schema.Unknown,
})

export type CapellaLightClientBootstrap = Schema.Schema.Type<
  typeof CapellaLightClientBootstrapSchema
>

export const CapellaLightClientUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  next_sync_committee_branch: Schema.Unknown,
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type CapellaLightClientUpdate = Schema.Schema.Type<typeof CapellaLightClientUpdateSchema>

export const CapellaLightClientFinalityUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type CapellaLightClientFinalityUpdate = Schema.Schema.Type<
  typeof CapellaLightClientFinalityUpdateSchema
>

export const CapellaLightClientOptimisticUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type CapellaLightClientOptimisticUpdate = Schema.Schema.Type<
  typeof CapellaLightClientOptimisticUpdateSchema
>

export const DenebBeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown,
  block_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  state_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  historical_roots: Schema.Array(RootSchema).annotate({
    description:
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
  }),
  eth1_data: Schema.Unknown,
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 1099511627776 items',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
  }),
  randao_mixes: Schema.Array(Schema.Unknown).annotate({
    description: 'Fixed length of 65536 items',
  }),
  slashings: Schema.Array(Uint64Schema).annotate({
    description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
  }),
  previous_epoch_participation: Schema.Unknown,
  current_epoch_participation: Schema.Unknown,
  justification_bits: Schema.Unknown.annotate({
    description: 'Bit set for every recent justified epoch',
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: Schema.Array(Uint64Schema).annotate({
    description:
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
  }),
  current_sync_committee: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  latest_execution_payload_header: Schema.Unknown,
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 16777216 items',
  }),
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/deneb/beacon-chain.md#beaconstate) object from the Eth2.0 Deneb spec.',
})

export type DenebBeaconState = Schema.Schema.Type<typeof DenebBeaconStateSchema>

export const DenebBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Unknown.check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                execution_payload: Schema.suspend(
                  () =>
                    Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayload,
                ),
              }),
            )(input),
          ),
        ),
      }),
    )(input),
  ),
).annotate({
  description:
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec.',
})

export type DenebBeaconBlock = Schema.Schema.Type<typeof DenebBeaconBlockSchema>

export const BlobSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{262144}$/),
).annotate({
  description:
    'A blob is `FIELD_ELEMENTS_PER_BLOB * size_of(BLSFieldElement) = 4096 * 32 = 131072` bytes (`DATA`) representing a Blob as defined in Deneb',
})

export type Blob = Schema.Schema.Type<typeof BlobSchema>

export const BlobsSchema = Schema.Array(BlobSchema).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(4096),
)

export type Blobs = Schema.Schema.Type<typeof BlobsSchema>

export const DenebBlockContentsSchema = Schema.Struct({
  block: DenebBeaconBlockSchema,
  kzg_proofs: Schema.Unknown,
  blobs: BlobsSchema,
}).annotate({
  description: 'The required object for block production according to the Deneb CL spec.',
})

export type DenebBlockContents = Schema.Schema.Type<typeof DenebBlockContentsSchema>

export const DenebSignedBeaconBlockSchema = Schema.Struct({
  message: DenebBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec.',
})

export type DenebSignedBeaconBlock = Schema.Schema.Type<typeof DenebSignedBeaconBlockSchema>

export const DenebSignedBlockContentsSchema = Schema.Struct({
  signed_block: DenebSignedBeaconBlockSchema,
  kzg_proofs: Schema.Unknown,
  blobs: BlobsSchema,
}).annotate({
  description: 'The required signed components of block production according to the Deneb CL spec.',
})

export type DenebSignedBlockContents = Schema.Schema.Type<typeof DenebSignedBlockContentsSchema>

export const DenebBlindedBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Struct({
          ...Schema.Struct({
            randao_reveal: (() => {
              const M0 = SignatureSchema
              const M1 = Schema.Unknown.annotate({
                description: 'The RANDAO reveal value provided by the validator.',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
            eth1_data: Schema.Unknown,
            graffiti: GraffitiSchema,
            proposer_slashings: Schema.Array(Phase0ProposerSlashingSchema),
            attester_slashings: Schema.Array(Phase0AttesterSlashingSchema),
            attestations: Schema.Array(Phase0AttestationSchema),
            deposits: Schema.Array(Schema.Unknown),
            voluntary_exits: Schema.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: Schema.Unknown,
            bls_to_execution_changes: Schema.Array(CapellaSignedBLSToExecutionChangeSchema),
            blob_kzg_commitments: Schema.Array(Schema.Unknown),
          }).annotate({
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec.',
          }).fields,
          ...Schema.Struct({ execution_payload_header: Schema.Unknown }).fields,
        }).annotate({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec, which contains a transactions root rather than a full transactions list.',
        }),
      }),
    )(input),
  ),
).annotate({
  description:
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
})

export type DenebBlindedBeaconBlock = Schema.Schema.Type<typeof DenebBlindedBeaconBlockSchema>

export const DenebSignedBlindedBeaconBlockSchema = Schema.Struct({
  message: DenebBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
})

export type DenebSignedBlindedBeaconBlock = Schema.Schema.Type<
  typeof DenebSignedBlindedBeaconBlockSchema
>

export const DenebLightClientBootstrapSchema = Schema.Struct({
  header: Schema.Unknown,
  current_sync_committee: Schema.Unknown,
  current_sync_committee_branch: Schema.Array(
    RootSchema.annotate({
      description:
        'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
    }),
  ).check(Schema.isBetweenLength(5, 5)),
})

export type DenebLightClientBootstrap = Schema.Schema.Type<typeof DenebLightClientBootstrapSchema>

export const DenebLightClientUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  next_sync_committee_branch: Schema.Array(
    RootSchema.annotate({
      description:
        'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
    }),
  ).check(Schema.isBetweenLength(5, 5)),
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type DenebLightClientUpdate = Schema.Schema.Type<typeof DenebLightClientUpdateSchema>

export const DenebLightClientFinalityUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Array(
    RootSchema.annotate({
      description:
        'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
    }),
  ).check(Schema.isBetweenLength(6, 6)),
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type DenebLightClientFinalityUpdate = Schema.Schema.Type<
  typeof DenebLightClientFinalityUpdateSchema
>

export const DenebLightClientOptimisticUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type DenebLightClientOptimisticUpdate = Schema.Schema.Type<
  typeof DenebLightClientOptimisticUpdateSchema
>

export const VersionedHashSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-fA-F]*$/),
  Schema.isPattern(/^0x[a-fA-F0-9]{64}$/),
).annotate({
  description: 'A versioned hash used to identify a Blob.',
  jsonSchemaExamples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type VersionedHash = Schema.Schema.Type<typeof VersionedHashSchema>

export const ElectraPendingDepositSchema = Schema.Struct({
  pubkey: Schema.Unknown.annotate({ description: 'BLS public key of validator.' }),
  withdrawal_credentials: RootSchema.annotate({ description: 'The withdrawal credentials.' }),
  amount: Uint64Schema.annotate({ description: 'The value to be deposited (gwei).' }),
  signature: SignatureSchema,
  slot: Uint64Schema.annotate({
    description: 'The slot at which the deposit request was processed.',
  }),
}).annotate({
  description:
    'The [`PendingDeposit`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingdeposit) object from the CL Electra spec.',
})

export type ElectraPendingDeposit = Schema.Schema.Type<typeof ElectraPendingDepositSchema>

export const ElectraPendingDepositsSchema = Schema.Array(ElectraPendingDepositSchema)
  .check(Schema.isMaxLength(134217728))
  .annotate({ description: 'List of pending deposits.' })

export type ElectraPendingDeposits = Schema.Schema.Type<typeof ElectraPendingDepositsSchema>

export const ElectraPendingPartialWithdrawalSchema = Schema.Struct({
  validator_index: Uint64Schema.annotate({
    description: 'Index of validator in validator registry.',
  }),
  amount: Uint64Schema.annotate({ description: 'The value to be withdrawn (gwei).' }),
  withdrawable_epoch: Uint64Schema.annotate({
    description: 'The epoch when the amount is withdrawable.',
  }),
}).annotate({
  description:
    'The [`PendingPartialWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingpartialwithdrawal) object from the CL Electra spec.',
})

export type ElectraPendingPartialWithdrawal = Schema.Schema.Type<
  typeof ElectraPendingPartialWithdrawalSchema
>

export const ElectraPendingPartialWithdrawalsSchema = Schema.Array(
  ElectraPendingPartialWithdrawalSchema,
)
  .check(Schema.isMaxLength(134217728))
  .annotate({ description: 'List of pending partial withdrawals.' })

export type ElectraPendingPartialWithdrawals = Schema.Schema.Type<
  typeof ElectraPendingPartialWithdrawalsSchema
>

export const ElectraPendingConsolidationSchema = Schema.Struct({
  source_index: Uint64Schema.annotate({ description: 'Index of validator to consolidate from.' }),
  target_index: Uint64Schema.annotate({ description: 'Index of validator to consolidate to.' }),
}).annotate({
  description:
    'The [`PendingConsolidation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingconsolidation) object from the CL Electra spec.',
})

export type ElectraPendingConsolidation = Schema.Schema.Type<
  typeof ElectraPendingConsolidationSchema
>

export const ElectraPendingConsolidationsSchema = Schema.Array(ElectraPendingConsolidationSchema)
  .check(Schema.isMaxLength(262144))
  .annotate({ description: 'List of pending consolidations.' })

export type ElectraPendingConsolidations = Schema.Schema.Type<
  typeof ElectraPendingConsolidationsSchema
>

export const ElectraBeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown,
  block_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  state_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  historical_roots: Schema.Array(RootSchema).annotate({
    description:
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
  }),
  eth1_data: Schema.Unknown,
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 1099511627776 items',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
  }),
  randao_mixes: Schema.Array(Schema.Unknown).annotate({
    description: 'Fixed length of 65536 items',
  }),
  slashings: Schema.Array(Uint64Schema).annotate({
    description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
  }),
  previous_epoch_participation: Schema.Unknown,
  current_epoch_participation: Schema.Unknown,
  justification_bits: Schema.Unknown.annotate({
    description: 'Bit set for every recent justified epoch',
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: Schema.Array(Uint64Schema).annotate({
    description:
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
  }),
  current_sync_committee: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  latest_execution_payload_header: Schema.Unknown,
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 16777216 items',
  }),
  deposit_requests_start_index: Uint64Schema,
  deposit_balance_to_consume: Uint64Schema,
  exit_balance_to_consume: Uint64Schema,
  earliest_exit_epoch: Uint64Schema,
  consolidation_balance_to_consume: Uint64Schema,
  earliest_consolidation_epoch: Uint64Schema,
  pending_deposits: ElectraPendingDepositsSchema,
  pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
  pending_consolidations: ElectraPendingConsolidationsSchema,
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconstate) object from the CL Electra spec.',
})

export type ElectraBeaconState = Schema.Schema.Type<typeof ElectraBeaconStateSchema>

export const ElectraBlockContentsSchema = Schema.Struct({
  block: Schema.Unknown,
  kzg_proofs: Schema.Unknown,
  blobs: BlobsSchema,
}).annotate({
  description: 'The required object for block production according to the Electra CL spec.',
})

export type ElectraBlockContents = Schema.Schema.Type<typeof ElectraBlockContentsSchema>

export const ElectraSignedBeaconBlockSchema = Schema.Struct({
  message: Schema.Unknown,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec.',
})

export type ElectraSignedBeaconBlock = Schema.Schema.Type<typeof ElectraSignedBeaconBlockSchema>

export const ElectraSignedBlockContentsSchema = Schema.Struct({
  signed_block: ElectraSignedBeaconBlockSchema,
  kzg_proofs: Schema.Array(
    Schema.suspend(
      () =>
        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
    ),
  ).check(Schema.isMinLength(0), Schema.isMaxLength(4096)),
  blobs: BlobsSchema,
}).annotate({
  description:
    'The required signed components of block production according to the Electra CL spec.',
})

export type ElectraSignedBlockContents = Schema.Schema.Type<typeof ElectraSignedBlockContentsSchema>

export const ElectraAttesterSlashingSchema = Schema.Struct({
  attestation_1: Schema.Struct({
    attesting_indices: Schema.Array(Uint64Schema)
      .check(Schema.isMaxLength(131072))
      .annotate({ description: 'Attesting validator indices' }),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.annotate({
      description:
        'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
    }),
  }).annotate({
    description:
      'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#indexedattestation) object from the CL spec.',
  }),
  attestation_2: Schema.suspend(
    () =>
      Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
  ),
}).annotate({
  description:
    'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
})

export type ElectraAttesterSlashing = Schema.Schema.Type<typeof ElectraAttesterSlashingSchema>

export const ElectraAttestationSchema = Schema.Struct({
  aggregation_bits: Schema.Unknown.annotate({ description: 'Attester aggregation bits.' }),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.annotate({ description: 'BLS aggregate signature.' }),
  committee_bits: Schema.Unknown.annotate({
    description: 'Committee bits.',
    jsonSchemaExamples: ['0x0000000000000001'],
  }),
}).annotate({
  description:
    'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attestation) object from the CL spec.',
})

export type ElectraAttestation = Schema.Schema.Type<typeof ElectraAttestationSchema>

export const ElectraBlindedBeaconBlockSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        body: Schema.Struct({
          ...Schema.Struct({
            randao_reveal: (() => {
              const M0 = SignatureSchema
              const M1 = Schema.Unknown.annotate({
                description: 'The RANDAO reveal value provided by the validator.',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
            eth1_data: Schema.Unknown,
            graffiti: GraffitiSchema,
            proposer_slashings: Schema.Array(Phase0ProposerSlashingSchema),
            attester_slashings: Schema.Array(ElectraAttesterSlashingSchema),
            attestations: Schema.Array(ElectraAttestationSchema),
            deposits: Schema.Array(Schema.Unknown),
            voluntary_exits: Schema.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: Schema.Unknown,
            bls_to_execution_changes: Schema.Array(CapellaSignedBLSToExecutionChangeSchema),
            blob_kzg_commitments: Schema.Array(Schema.Unknown),
          }).annotate({
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec.',
          }).fields,
          ...Schema.Struct({
            execution_payload_header: Schema.Unknown,
            execution_requests: Schema.Struct({
              deposits: Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesDepositsItems,
                ),
              )
                .check(Schema.isMaxLength(8192))
                .annotate({ description: 'List of deposit requests.' }),
              withdrawals: Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesWithdrawalsItems,
                ),
              )
                .check(Schema.isMaxLength(16))
                .annotate({ description: 'List of withdrawal requests.' }),
              consolidations: Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesConsolidationsItems,
                ),
              )
                .check(Schema.isMaxLength(2))
                .annotate({ description: 'List of consolidation requests.' }),
            }).annotate({
              description:
                'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#executionrequests) object from the CL Electra spec.',
            }),
          }).fields,
        }).annotate({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec, which contains a transactions root rather than a full transactions list.',
        }),
      }),
    )(input),
  ),
).annotate({
  description:
    'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
})

export type ElectraBlindedBeaconBlock = Schema.Schema.Type<typeof ElectraBlindedBeaconBlockSchema>

export const ElectraSignedBlindedBeaconBlockSchema = Schema.Struct({
  message: ElectraBlindedBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
})

export type ElectraSignedBlindedBeaconBlock = Schema.Schema.Type<
  typeof ElectraSignedBlindedBeaconBlockSchema
>

export const ElectraSingleAttestationSchema = Schema.Struct({
  committee_index: Uint64Schema.annotate({ description: 'The attestations committee index.' }),
  attester_index: Uint64Schema.annotate({
    description: 'The validator index that signed this attestation.',
  }),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.annotate({ description: 'BLS aggregate signature.' }),
}).annotate({
  description:
    'The [`SingleAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#singleattestation) object from the CL spec.',
})

export type ElectraSingleAttestation = Schema.Schema.Type<typeof ElectraSingleAttestationSchema>

export const ElectraSignedAggregateAndProofSchema = Schema.Struct({
  message: Schema.Struct({
    ...Schema.Struct({
      aggregator_index: Uint64Schema,
      aggregate: ElectraAttestationSchema,
    }).annotate({
      description:
        'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#aggregateandproof) without selection_proof',
    }).fields,
    ...Schema.Struct({ selection_proof: SignatureSchema }).fields,
  }),
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#signedaggregateandproof) object',
})

export type ElectraSignedAggregateAndProof = Schema.Schema.Type<
  typeof ElectraSignedAggregateAndProofSchema
>

export const ElectraLightClientBootstrapSchema = Schema.Struct({
  header: Schema.Struct({
    beacon: Schema.Unknown,
    execution: Schema.Unknown,
    execution_branch: Schema.Array(
      RootSchema.annotate({
        description:
          'Merkle proof consisting of [`log2trunc(EXECUTION_PAYLOAD_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/light-client/sync-protocol.md#constants) roots',
      }),
    ).check(Schema.isBetweenLength(4, 4)),
  }),
  current_sync_committee: Schema.Unknown,
  current_sync_committee_branch: Schema.Array(
    RootSchema.annotate({
      description:
        'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
    }),
  ).check(Schema.isBetweenLength(6, 6)),
})

export type ElectraLightClientBootstrap = Schema.Schema.Type<
  typeof ElectraLightClientBootstrapSchema
>

export const ElectraLightClientUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  next_sync_committee_branch: Schema.Array(
    RootSchema.annotate({
      description:
        'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
    }),
  ).check(Schema.isBetweenLength(6, 6)),
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type ElectraLightClientUpdate = Schema.Schema.Type<typeof ElectraLightClientUpdateSchema>

export const ElectraLightClientFinalityUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Array(
    RootSchema.annotate({
      description:
        'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
    }),
  ).check(Schema.isBetweenLength(7, 7)),
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type ElectraLightClientFinalityUpdate = Schema.Schema.Type<
  typeof ElectraLightClientFinalityUpdateSchema
>

export const ElectraLightClientOptimisticUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type ElectraLightClientOptimisticUpdate = Schema.Schema.Type<
  typeof ElectraLightClientOptimisticUpdateSchema
>

export const FuluBeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown,
  block_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  state_roots: Schema.Array(RootSchema).annotate({ description: 'Fixed length of 8192 items' }),
  historical_roots: Schema.Array(RootSchema).annotate({
    description:
      'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
  }),
  eth1_data: Schema.Unknown,
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 1099511627776 items',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
  }),
  randao_mixes: Schema.Array(Schema.Unknown).annotate({
    description: 'Fixed length of 65536 items',
  }),
  slashings: Schema.Array(Uint64Schema).annotate({
    description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
  }),
  previous_epoch_participation: Schema.Unknown,
  current_epoch_participation: Schema.Array(Schema.Unknown).check(
    Schema.isMaxLength(1099511627776),
  ),
  justification_bits: Schema.Unknown.annotate({
    description: 'Bit set for every recent justified epoch',
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: Schema.Array(Uint64Schema).annotate({
    description:
      'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
  }),
  current_sync_committee: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  latest_execution_payload_header: Schema.Struct({
    ...Schema.Struct({
      parent_hash: Schema.Unknown,
      fee_recipient: ExecutionAddressSchema,
      state_root: RootSchema,
      receipts_root: RootSchema,
      logs_bloom: Schema.Unknown,
      prev_randao: Schema.Unknown,
      block_number: Uint64Schema,
      gas_limit: Uint64Schema,
      gas_used: Uint64Schema,
      timestamp: Uint64Schema,
      extra_data: Schema.Unknown,
      base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
      blob_gas_used: Uint64Schema,
      excess_blob_gas: Uint64Schema,
      block_hash: Schema.Unknown,
    }).annotate({
      description:
        'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayload) object from the CL Deneb spec.',
    }).fields,
    ...Schema.Struct({ transactions_root: RootSchema, withdrawals_root: RootSchema }).fields,
  }).annotate({
    description:
      'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayloadheader) object from the CL Deneb spec.',
  }),
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: Schema.Array(Schema.Unknown).annotate({
    description: 'Variable length list, maximum 16777216 items',
  }),
  deposit_requests_start_index: Uint64Schema,
  deposit_balance_to_consume: Uint64Schema,
  exit_balance_to_consume: Uint64Schema,
  earliest_exit_epoch: Uint64Schema,
  consolidation_balance_to_consume: Uint64Schema,
  earliest_consolidation_epoch: Uint64Schema,
  pending_deposits: ElectraPendingDepositsSchema,
  pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
  pending_consolidations: ElectraPendingConsolidationsSchema,
  proposer_lookahead: Schema.Array(Uint64Schema).check(Schema.isBetweenLength(64, 64)),
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/beacon-chain.md#beaconstate) object from the CL Fulu spec.',
})

export type FuluBeaconState = Schema.Schema.Type<typeof FuluBeaconStateSchema>

export const GloasPendingDepositsSchema = Schema.Array(ElectraPendingDepositSchema).annotate({
  description: 'Progressive list of pending deposits.',
})

export type GloasPendingDeposits = Schema.Schema.Type<typeof GloasPendingDepositsSchema>

export const GloasPendingPartialWithdrawalsSchema = Schema.Array(
  ElectraPendingPartialWithdrawalSchema,
).annotate({ description: 'Progressive list of pending partial withdrawals.' })

export type GloasPendingPartialWithdrawals = Schema.Schema.Type<
  typeof GloasPendingPartialWithdrawalsSchema
>

export const GloasPendingConsolidationsSchema = Schema.Array(
  ElectraPendingConsolidationSchema,
).annotate({ description: 'Progressive list of pending consolidations.' })

export type GloasPendingConsolidations = Schema.Schema.Type<typeof GloasPendingConsolidationsSchema>

export const GloasBuilderPendingWithdrawalSchema = Schema.Struct({
  fee_recipient: ExecutionAddressSchema,
  amount: Uint64Schema,
  builder_index: Uint64Schema,
}).annotate({
  description:
    'The [`BuilderPendingWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingwithdrawal) object from the CL Gloas spec.',
})

export type GloasBuilderPendingWithdrawal = Schema.Schema.Type<
  typeof GloasBuilderPendingWithdrawalSchema
>

export const GloasBuilderPendingPaymentSchema = Schema.Struct({
  weight: Uint64Schema,
  withdrawal: GloasBuilderPendingWithdrawalSchema,
  proposer_index: Uint64Schema,
}).annotate({
  description:
    'The [`BuilderPendingPayment`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingpayment) object from the CL Gloas spec.',
})

export type GloasBuilderPendingPayment = Schema.Schema.Type<typeof GloasBuilderPendingPaymentSchema>

export const GloasBuilderPendingPaymentsSchema = Schema.Array(GloasBuilderPendingPaymentSchema)
  .check(Schema.isBetweenLength(64, 64))
  .annotate({ description: 'Fixed vector of pending builder payments covering two epochs.' })

export type GloasBuilderPendingPayments = Schema.Schema.Type<
  typeof GloasBuilderPendingPaymentsSchema
>

export const GloasBuilderPendingWithdrawalsSchema = Schema.Array(
  GloasBuilderPendingWithdrawalSchema,
).annotate({ description: 'Progressive list of pending builder withdrawals.' })

export type GloasBuilderPendingWithdrawals = Schema.Schema.Type<
  typeof GloasBuilderPendingWithdrawalsSchema
>

export const GloasExecutionPayloadBidSchema = Schema.Struct({
  parent_block_hash: Schema.Unknown,
  parent_block_root: RootSchema,
  block_hash: Schema.Unknown,
  prev_randao: Schema.Unknown,
  fee_recipient: ExecutionAddressSchema,
  gas_limit: Uint64Schema,
  builder_index: Uint64Schema,
  slot: Uint64Schema,
  value: Uint64Schema,
  execution_payment: Uint64Schema,
  blob_kzg_commitments: Schema.Array(Schema.Unknown).check(Schema.isMaxLength(4096)),
  execution_requests_root: RootSchema,
}).annotate({
  description:
    'The [`ExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadbid) object from the CL Gloas spec.',
})

export type GloasExecutionPayloadBid = Schema.Schema.Type<typeof GloasExecutionPayloadBidSchema>

export const GloasPayloadTimelinessCommitteeSchema = Schema.Array(Uint64Schema)
  .check(Schema.isBetweenLength(512, 512))
  .annotate({
    description:
      'The [`PayloadTimelinessCommittee`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-payloadtimelinesscommittee) vector from the CL Gloas spec. Validator indices are in committee order and may contain duplicates.',
  })

export type GloasPayloadTimelinessCommittee = Schema.Schema.Type<
  typeof GloasPayloadTimelinessCommitteeSchema
>

export const GloasBeaconStateSchema = Schema.Struct({
  genesis_time: Uint64Schema,
  genesis_validators_root: RootSchema,
  slot: Uint64Schema,
  fork: ForkSchema,
  latest_block_header: Schema.Unknown.check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          body_root: RootSchema.annotate({
            description: 'The tree hash merkle root of the `BeaconBlockBody` for the `BeaconBlock`',
          }),
        }),
      )(input),
    ),
  ).annotate({
    description:
      'The [`BeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockheader) object from the CL spec.',
  }),
  block_roots: Schema.Array(RootSchema)
    .check(Schema.isBetweenLength(8192, 8192))
    .annotate({ description: 'Fixed vector of 8192 roots.' }),
  state_roots: Schema.Array(RootSchema)
    .check(Schema.isBetweenLength(8192, 8192))
    .annotate({ description: 'Fixed vector of 8192 roots.' }),
  historical_roots: Schema.Array(RootSchema)
    .check(Schema.isMaxLength(16777216))
    .annotate({
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by `historical_summaries`.',
    }),
  eth1_data: Schema.Struct({
    deposit_root: RootSchema.annotate({ description: 'Root of the deposit tree.' }),
    deposit_count: Uint64Schema.annotate({ description: 'Total number of deposits.' }),
    block_hash: Schema.Unknown.annotate({ description: 'Ethereum 1.x block hash.' }),
  }).annotate({
    description:
      'The [`Eth1Data`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#eth1data) object from the CL spec.',
  }),
  eth1_data_votes: Schema.Array(Schema.Unknown)
    .check(Schema.isMaxLength(2048))
    .annotate({ description: 'Variable length list, maximum 2048 items.' }),
  eth1_deposit_index: Uint64Schema,
  validators: Schema.Array(Schema.Unknown).annotate({
    description: 'Progressive list of validators.',
  }),
  balances: Schema.Array(Uint64Schema).annotate({
    description: 'Progressive list of validator balances in gwei.',
  }),
  randao_mixes: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-fA-F]*$/),
      Schema.isPattern(/^0x[a-fA-F0-9]{64}$/),
    ).annotate({
      jsonSchemaExamples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
    }),
  )
    .check(Schema.isBetweenLength(65536, 65536))
    .annotate({ description: 'Fixed vector of 65536 roots.' }),
  slashings: Schema.Array(Uint64Schema)
    .check(Schema.isBetweenLength(8192, 8192))
    .annotate({ description: 'Fixed vector of 8192 per-epoch slashed effective balance totals.' }),
  previous_epoch_participation: Schema.Array(Schema.Unknown).annotate({
    description: 'Progressive list of validator participation flags for the previous epoch.',
  }),
  current_epoch_participation: Schema.Array(
    Schema.String.check(Schema.isPattern(/^([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/)).annotate({
      description: 'Unsigned 8 bit integer, max value 255',
      jsonSchemaExamples: ['0'],
    }),
  ).annotate({
    description: 'Progressive list of validator participation flags for the current epoch.',
  }),
  justification_bits: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x[a-fA-F0-9]{2,}$/),
  ).annotate({
    description: 'Bit set for every recent justified epoch.',
    jsonSchemaExamples: ['0x01'],
  }),
  previous_justified_checkpoint: CheckpointSchema,
  current_justified_checkpoint: CheckpointSchema,
  finalized_checkpoint: CheckpointSchema,
  inactivity_scores: Schema.Array(Uint64Schema).annotate({
    description: 'Progressive list of per-validator inactivity scores.',
  }),
  current_sync_committee: Schema.Unknown,
  next_sync_committee: Schema.Struct({
    pubkeys: Schema.Array(Schema.Unknown).check(Schema.isBetweenLength(512, 512)),
    aggregate_pubkey: Schema.Unknown,
  }),
  latest_block_hash: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x[a-fA-F0-9]{64}$/),
  ).annotate({
    jsonSchemaExamples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
  }),
  next_withdrawal_index: Uint64Schema,
  next_withdrawal_validator_index: Uint64Schema,
  historical_summaries: Schema.Array(
    Schema.Struct({ block_summary_root: RootSchema, state_summary_root: RootSchema }).annotate({
      description:
        'The [`HistoricalSummary`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#historicalsummary) object from the CL Capella spec.',
    }),
  )
    .check(Schema.isMaxLength(16777216))
    .annotate({ description: 'Variable length list, maximum 16777216 items.' }),
  deposit_requests_start_index: Uint64Schema,
  deposit_balance_to_consume: Uint64Schema,
  exit_balance_to_consume: Uint64Schema,
  earliest_exit_epoch: Uint64Schema,
  consolidation_balance_to_consume: Uint64Schema,
  earliest_consolidation_epoch: Uint64Schema,
  pending_deposits: GloasPendingDepositsSchema,
  pending_partial_withdrawals: GloasPendingPartialWithdrawalsSchema,
  pending_consolidations: GloasPendingConsolidationsSchema,
  proposer_lookahead: Schema.Array(Uint64Schema)
    .check(Schema.isBetweenLength(64, 64))
    .annotate({ description: 'Fixed vector of proposer indices for the current and next epoch.' }),
  builders: Schema.Array(GloasBuilderSchema).annotate({
    description: 'Progressive list of builders.',
  }),
  next_withdrawal_builder_index: Uint64Schema,
  execution_payload_availability: Schema.Unknown.annotate({
    description: 'Payload availability for the slots in SLOTS_PER_HISTORICAL_ROOT (8192).',
    jsonSchemaExamples: [
      '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
    ],
  }),
  builder_pending_payments: GloasBuilderPendingPaymentsSchema,
  builder_pending_withdrawals: GloasBuilderPendingWithdrawalsSchema,
  latest_execution_payload_bid: GloasExecutionPayloadBidSchema,
  payload_expected_withdrawals: Schema.Array(CapellaWithdrawalSchema)
    .check(Schema.isMaxLength(16))
    .annotate({
      description: 'Progressive list of withdrawals expected in the next execution payload.',
    }),
  ptc_window: Schema.Array(GloasPayloadTimelinessCommitteeSchema)
    .check(Schema.isBetweenLength(96, 96))
    .annotate({ description: 'Fixed vector of 96 payload-timeliness committees.' }),
}).annotate({
  description:
    'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconstate) object from the CL Gloas spec.',
})

export type GloasBeaconState = Schema.Schema.Type<typeof GloasBeaconStateSchema>

export const GloasLightClientBootstrapSchema = Schema.Struct({
  header: Schema.Struct({
    beacon: Schema.Unknown,
    execution_block_hash: Schema.Unknown,
    execution_branch: Schema.Array(RootSchema)
      .check(Schema.isBetweenLength(11, 11))
      .annotate({
        description:
          'Merkle proof consisting of [`floorlog2(EXECUTION_BLOCK_HASH_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
      }),
  }).annotate({
    description:
      'The [`LightClientHeader`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#modified-lightclientheader) object from the CL Gloas spec.',
  }),
  current_sync_committee: Schema.Unknown,
  current_sync_committee_branch: Schema.Array(RootSchema)
    .check(Schema.isBetweenLength(11, 11))
    .annotate({
      description:
        'Merkle proof consisting of [`floorlog2(CURRENT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
})

export type GloasLightClientBootstrap = Schema.Schema.Type<typeof GloasLightClientBootstrapSchema>

export const GloasLightClientUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  next_sync_committee: Schema.Unknown,
  next_sync_committee_branch: Schema.Array(RootSchema)
    .check(Schema.isBetweenLength(11, 11))
    .annotate({
      description:
        'Merkle proof consisting of [`floorlog2(NEXT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type GloasLightClientUpdate = Schema.Schema.Type<typeof GloasLightClientUpdateSchema>

export const GloasLightClientFinalityUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  finalized_header: Schema.Unknown,
  finality_branch: Schema.Array(RootSchema)
    .check(Schema.isBetweenLength(9, 9))
    .annotate({
      description:
        'Merkle proof consisting of [`floorlog2(FINALIZED_ROOT_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
  sync_aggregate: Schema.Struct({
    sync_committee_bits: Schema.Unknown.annotate({
      description: 'Aggregation bits of sync',
      jsonSchemaExamples: [
        '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
      ],
    }),
    sync_committee_signature: SignatureSchema,
  }).annotate({
    description:
      'The [`SyncAggregate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#syncaggregate) object from the CL Altair spec.',
  }),
  signature_slot: Uint64Schema,
})

export type GloasLightClientFinalityUpdate = Schema.Schema.Type<
  typeof GloasLightClientFinalityUpdateSchema
>

export const GloasLightClientOptimisticUpdateSchema = Schema.Struct({
  attested_header: Schema.Unknown,
  sync_aggregate: Schema.Unknown,
  signature_slot: Uint64Schema,
})

export type GloasLightClientOptimisticUpdate = Schema.Schema.Type<
  typeof GloasLightClientOptimisticUpdateSchema
>

export const GloasAttesterSlashingSchema = Schema.Struct({
  attestation_1: Schema.Struct({
    attesting_indices: Schema.Array(Uint64Schema)
      .check(Schema.isMaxLength(131072))
      .annotate({ description: 'Progressive list of attesting validator indices.' }),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.annotate({
      description: 'The BLS signature of the indexed attestation.',
    }),
  }).annotate({
    description:
      'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#indexedattestation) object from the CL Gloas spec.',
  }),
  attestation_2: Schema.Unknown,
}).annotate({
  description:
    'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
})

export type GloasAttesterSlashing = Schema.Schema.Type<typeof GloasAttesterSlashingSchema>

export const GloasAttestationSchema = Schema.Struct({
  aggregation_bits: Schema.Unknown.annotate({
    description:
      'Progressive bitlist of attester aggregation bits, limited to MAX_VALIDATORS_PER_COMMITTEE * MAX_COMMITTEES_PER_SLOT (131072) bits.',
  }),
  data: Phase0AttestationDataSchema,
  signature: SignatureSchema.annotate({ description: 'BLS aggregate signature.' }),
  committee_bits: Schema.Unknown.annotate({
    description: 'Committee bits, a fixed vector of MAX_COMMITTEES_PER_SLOT (64) bits.',
    jsonSchemaExamples: ['0x0000000000000001'],
  }),
}).annotate({
  description:
    'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#attestation) object from the CL Gloas spec.',
})

export type GloasAttestation = Schema.Schema.Type<typeof GloasAttestationSchema>

export const GloasSignedExecutionPayloadBidSchema = Schema.Struct({
  message: GloasExecutionPayloadBidSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadbid) object from the CL Gloas spec.',
})

export type GloasSignedExecutionPayloadBid = Schema.Schema.Type<
  typeof GloasSignedExecutionPayloadBidSchema
>

export const GloasPayloadAttestationDataSchema = Schema.Struct({
  beacon_block_root: RootSchema.annotate({
    description: 'Hash tree root of the beacon block associated with this PTC attestation',
  }),
  slot: Uint64Schema.annotate({
    description: 'The slot for which the payload attestation is being made',
  }),
  payload_present: Schema.Boolean.annotate({
    description: 'True if a `SignedExecutionPayloadEnvelope` has been seen referencing this block',
  }),
  blob_data_available: Schema.Boolean.annotate({
    description: 'True if blob data is available for this block',
  }),
}).annotate({
  description:
    'The [`PayloadAttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationdata) object from the CL Gloas spec.',
})

export type GloasPayloadAttestationData = Schema.Schema.Type<
  typeof GloasPayloadAttestationDataSchema
>

export const GloasPayloadAttestationSchema = Schema.Struct({
  aggregation_bits: Schema.Unknown.annotate({
    description: 'Fixed vector of PTC_SIZE (512) bits.',
    jsonSchemaExamples: [
      '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
    ],
  }),
  data: GloasPayloadAttestationDataSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`PayloadAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestation) object from the CL Gloas spec.',
})

export type GloasPayloadAttestation = Schema.Schema.Type<typeof GloasPayloadAttestationSchema>

export const GloasBeaconBlockSchema = Schema.Struct({
  ...Schema.Struct({
    slot: Uint64Schema.annotate({ description: 'The slot to which this block corresponds.' }),
    proposer_index: Uint64Schema.annotate({
      description: 'Index of validator in validator registry.',
    }),
    parent_root: RootSchema.annotate({
      description: 'The signing Merkle root of the parent `BeaconBlock`.',
    }),
    state_root: RootSchema.annotate({
      description: 'The tree hash Merkle root of the `BeaconState` for the `BeaconBlock`.',
    }),
  }).fields,
  ...Schema.Struct({
    body: Schema.Struct({
      randao_reveal: SignatureSchema.annotate({
        description: 'The RANDAO reveal value provided by the validator.',
      }),
      eth1_data: Schema.Unknown,
      graffiti: GraffitiSchema,
      proposer_slashings: Schema.Array(Phase0ProposerSlashingSchema).check(Schema.isMaxLength(16)),
      attester_slashings: Schema.Array(GloasAttesterSlashingSchema).check(Schema.isMaxLength(1)),
      attestations: Schema.Array(GloasAttestationSchema).check(Schema.isMaxLength(8)),
      deposits: Schema.Array(
        Schema.Struct({
          proof: Schema.Array(RootSchema)
            .check(Schema.isBetweenLength(33, 33))
            .annotate({ description: 'Branch in the deposit tree.' }),
          data: Schema.Struct({
            pubkey: Schema.Unknown,
            withdrawal_credentials: RootSchema.annotate({
              description: 'The withdrawal credentials.',
            }),
            amount: Uint64Schema.annotate({ description: 'Amount in Gwei.' }),
            signature: SignatureSchema.annotate({ description: 'Container self-signature.' }),
          }).annotate({
            description:
              'The [`DepositData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#depositdata) object from the CL spec.',
          }),
        }).annotate({
          description:
            'The [`Deposit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#deposit) object from the CL spec.',
        }),
      )
        .check(Schema.isMaxLength(0))
        .annotate({
          description: 'Legacy deposits have been disabled since Fulu. This list must be empty.',
        }),
      voluntary_exits: Schema.Array(Phase0SignedVoluntaryExitSchema).check(Schema.isMaxLength(16)),
      sync_aggregate: Schema.Unknown,
      bls_to_execution_changes: Schema.Array(CapellaSignedBLSToExecutionChangeSchema).check(
        Schema.isMaxLength(16),
      ),
      signed_execution_payload_bid: GloasSignedExecutionPayloadBidSchema,
      payload_attestations: Schema.Array(GloasPayloadAttestationSchema)
        .check(Schema.isMaxLength(4))
        .annotate({ description: 'Payload attestations for the parent beacon block.' }),
      parent_execution_requests: Schema.Unknown,
    }).annotate({
      description:
        'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconblockbody) object from the CL Gloas spec.',
    }),
  }).fields,
}).annotate({
  description:
    'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#beaconblock) object from the CL Gloas spec.',
})

export type GloasBeaconBlock = Schema.Schema.Type<typeof GloasBeaconBlockSchema>

export const GloasSignedBeaconBlockSchema = Schema.Struct({
  message: GloasBeaconBlockSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Gloas spec.',
})

export type GloasSignedBeaconBlock = Schema.Schema.Type<typeof GloasSignedBeaconBlockSchema>

export const GloasExecutionPayloadSchema = Schema.Struct({
  parent_hash: Schema.Unknown,
  fee_recipient: ExecutionAddressSchema,
  state_root: Schema.Unknown,
  receipts_root: Schema.Unknown,
  logs_bloom: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x[a-fA-F0-9]{512}$/),
  ).annotate({
    jsonSchemaExamples: [
      '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
    ],
  }),
  prev_randao: Schema.Unknown,
  block_number: Uint64Schema,
  gas_limit: Uint64Schema,
  gas_used: Uint64Schema,
  timestamp: Uint64Schema,
  extra_data: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x[a-fA-F0-9]{0,64}$/),
  ).annotate({
    description: 'Extra data on the execution (Ethereum 1) network.',
    jsonSchemaExamples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
  }),
  base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
  block_hash: Schema.Unknown,
  transactions: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-fA-F]*$/),
      Schema.isPattern(/^0x([a-fA-F0-9]{2})*$/),
    ).annotate({
      description: 'A transaction encoded as a `ProgressiveByteList`.',
      jsonSchemaExamples: [
        '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
      ],
    }),
  )
    .check(Schema.isMaxLength(1048576))
    .annotate({ description: 'Progressive list of transactions.' }),
  withdrawals: Schema.Array(CapellaWithdrawalSchema)
    .check(Schema.isMaxLength(16))
    .annotate({ description: 'Progressive list of withdrawals.' }),
  blob_gas_used: Uint64Schema,
  excess_blob_gas: Uint64Schema,
  block_access_list: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x([a-fA-F0-9]{2})*$/),
  ).annotate({
    description:
      'RLP encoded `BlockAccessList` represented as a `ProgressiveByteList`, as defined in [EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)',
    jsonSchemaExamples: [
      '0xe5e494abcf8e0d4e9587369b2301d0790347320302cc09c0c0cac90187b1a2bc2ec50000c0c0',
    ],
  }),
  slot_number: Uint64Schema,
}).annotate({
  description:
    'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayload) object from the CL Gloas spec.',
})

export type GloasExecutionPayload = Schema.Schema.Type<typeof GloasExecutionPayloadSchema>

export const GloasExecutionPayloadEnvelopeSchema = Schema.Struct({
  payload: GloasExecutionPayloadSchema,
  execution_requests: Schema.Struct({
    deposits: Schema.Array(
      Schema.Struct({
        pubkey: Schema.Unknown.annotate({ description: 'BLS public key of validator.' }),
        withdrawal_credentials: RootSchema.annotate({ description: 'The withdrawal credentials.' }),
        amount: Uint64Schema.annotate({ description: 'The value to be deposited (gwei).' }),
        signature: SignatureSchema,
        index: Uint64Schema.annotate({ description: 'The index of the deposit request.' }),
      }).annotate({
        description:
          'The [`DepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#depositrequest) object from the CL Electra spec.',
      }),
    ).annotate({ description: 'Progressive list of deposit requests.' }),
    withdrawals: Schema.Array(
      Schema.Struct({
        source_address: ExecutionAddressSchema.annotate({
          description: 'Execution address which sent the request.',
        }),
        validator_pubkey: Schema.Unknown.annotate({ description: 'BLS public key of validator.' }),
        amount: Uint64Schema.annotate({ description: 'The value to be withdrawn (gwei).' }),
      }).annotate({
        description:
          'The [`WithdrawalRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#withdrawalrequest) object from the CL Electra spec.',
      }),
    )
      .check(Schema.isMaxLength(16))
      .annotate({ description: 'Progressive list of withdrawal requests.' }),
    consolidations: Schema.Array(
      Schema.Struct({
        source_address: ExecutionAddressSchema.annotate({
          description: 'Execution address which sent the request.',
        }),
        source_pubkey: Schema.Unknown.annotate({
          description: 'BLS public key of validator to consolidate from.',
        }),
        target_pubkey: Schema.Unknown.annotate({
          description: 'BLS public key of validator to consolidate to.',
        }),
      }).annotate({
        description:
          'The [`ConsolidationRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#consolidationrequest) object from the CL Electra spec.',
      }),
    )
      .check(Schema.isMaxLength(2))
      .annotate({ description: 'Progressive list of consolidation requests.' }),
    builder_deposits: Schema.Array(
      Schema.Struct({
        pubkey: Schema.Unknown.annotate({ description: 'BLS public key of builder.' }),
        withdrawal_credentials: Schema.Unknown.annotate({
          description: 'The withdrawal credentials.',
        }),
        amount: Uint64Schema.annotate({ description: 'The value to be deposited (gwei).' }),
        signature: SignatureSchema,
      }).annotate({
        description:
          'The [`BuilderDepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderdepositrequest) object from the CL Gloas spec.',
      }),
    )
      .check(Schema.isMaxLength(64))
      .annotate({ description: 'Progressive list of builder deposit requests.' }),
    builder_exits: Schema.Array(
      Schema.Struct({
        source_address: ExecutionAddressSchema.annotate({
          description: 'Execution address which sent the request.',
        }),
        pubkey: Schema.Unknown.annotate({ description: 'BLS public key of builder.' }),
      }).annotate({
        description:
          'The [`BuilderExitRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderexitrequest) object from the CL Gloas spec.',
      }),
    )
      .check(Schema.isMaxLength(16))
      .annotate({ description: 'Progressive list of builder exit requests.' }),
  }).annotate({
    description:
      'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionrequests) object from the CL Gloas spec.',
  }),
  builder_index: Uint64Schema.annotate({
    description: 'Index of the builder that created this execution payload',
  }),
  beacon_block_root: RootSchema.annotate({
    description: 'Root of the beacon block for this payload',
  }),
  parent_beacon_block_root: RootSchema.annotate({ description: 'Root of the parent beacon block' }),
}).annotate({
  description:
    'The [`ExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadenvelope) object from the CL Gloas spec.',
})

export type GloasExecutionPayloadEnvelope = Schema.Schema.Type<
  typeof GloasExecutionPayloadEnvelopeSchema
>

export const GloasBlockContentsSchema = Schema.Struct({
  block: GloasBeaconBlockSchema,
  execution_payload_envelope: GloasExecutionPayloadEnvelopeSchema,
  kzg_proofs: Schema.Unknown,
  blobs: BlobsSchema,
}).annotate({
  description:
    'Block contents for self-building, including the execution payload envelope\nand blobs. This enables stateless failover to another beacon node for publishing,\nas all required data is returned in a single response.\n',
})

export type GloasBlockContents = Schema.Schema.Type<typeof GloasBlockContentsSchema>

export const GloasSignedExecutionPayloadEnvelopeSchema = Schema.Struct({
  message: GloasExecutionPayloadEnvelopeSchema,
  signature: SignatureSchema.annotate({
    description: 'BLS signature of the execution payload envelope',
  }),
}).annotate({
  description:
    'The [`SignedExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadenvelope) object from the CL Gloas spec.',
})

export type GloasSignedExecutionPayloadEnvelope = Schema.Schema.Type<
  typeof GloasSignedExecutionPayloadEnvelopeSchema
>

export const GloasSignedExecutionPayloadEnvelopeContentsSchema = Schema.Struct({
  signed_execution_payload_envelope: GloasSignedExecutionPayloadEnvelopeSchema,
  kzg_proofs: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-fA-F]*$/),
      Schema.isPattern(/^0x[a-fA-F0-9]{96}$/),
    ).annotate({
      description:
        'A G1 curve point. Used for verifying that the `KZGCommitment` for a given `Blob` is correct.',
    }),
  ).check(Schema.isMinLength(0), Schema.isMaxLength(524288)),
  blobs: BlobsSchema,
}).annotate({
  description:
    'Signed execution payload envelope bundled with blobs and KZG proofs for stateless\npublishing. Used when the validator client publishes to a beacon node that does not\nhave the blobs cached (e.g. multi-BN setups, distributed validators, failover).\n',
})

export type GloasSignedExecutionPayloadEnvelopeContents = Schema.Schema.Type<
  typeof GloasSignedExecutionPayloadEnvelopeContentsSchema
>

export const GloasPayloadAttestationMessageSchema = Schema.Struct({
  validator_index: Uint64Schema.annotate({
    description: 'Index of the validator submitting the payload attestation',
  }),
  data: GloasPayloadAttestationDataSchema,
  signature: SignatureSchema.annotate({
    description: 'BLS signature of the payload attestation data',
  }),
}).annotate({
  description:
    'The [`PayloadAttestationMessage`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationmessage) object from the CL Gloas spec.',
})

export type GloasPayloadAttestationMessage = Schema.Schema.Type<
  typeof GloasPayloadAttestationMessageSchema
>

export const GloasSignedAggregateAndProofSchema = Schema.Struct({
  message: Schema.Struct({
    ...Schema.Struct({
      aggregator_index: Uint64Schema,
      aggregate: GloasAttestationSchema,
    }).annotate({
      description:
        'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#aggregateandproof) without selection_proof',
    }).fields,
    ...Schema.Struct({ selection_proof: SignatureSchema }).fields,
  }),
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#signedaggregateandproof) object',
})

export type GloasSignedAggregateAndProof = Schema.Schema.Type<
  typeof GloasSignedAggregateAndProofSchema
>

export const GloasProposerPreferencesSchema = Schema.Struct({
  dependent_root: RootSchema.annotate({
    description:
      "Shuffling dependent root for the epoch of `proposal_slot`, based on the validator's head.",
  }),
  proposal_slot: Uint64Schema.annotate({
    description: 'Slot for which the validator is the proposer.',
  }),
  validator_index: Uint64Schema.annotate({ description: 'Index of the proposing validator.' }),
  fee_recipient: ExecutionAddressSchema.annotate({
    description: 'Address to receive the builder payment.',
  }),
  target_gas_limit: Uint64Schema.annotate({
    description: 'Preferred gas limit for the execution payload.',
  }),
}).annotate({
  description:
    'The [`ProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-proposerpreferences) object from the CL Gloas spec.',
})

export type GloasProposerPreferences = Schema.Schema.Type<typeof GloasProposerPreferencesSchema>

export const GloasSignedProposerPreferencesSchema = Schema.Struct({
  message: GloasProposerPreferencesSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-signedproposerpreferences) object from the CL Gloas spec.',
})

export type GloasSignedProposerPreferences = Schema.Schema.Type<
  typeof GloasSignedProposerPreferencesSchema
>

export const FuluBlockContentsSchema = Schema.Struct({
  block: Schema.Unknown.check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          body: Schema.Unknown.check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Struct({
                  execution_payload: (() => {
                    const M0 = Schema.suspend(
                      () =>
                        Paths1eth1v21beacon1blindedBlocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayloadHeaderAllOf0,
                    )
                    const M1 = Schema.Struct({
                      transactions: Schema.Unknown,
                      withdrawals: Schema.Unknown,
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  execution_requests: Schema.Unknown,
                }),
              )(input),
            ),
          ),
        }),
      )(input),
    ),
  ).annotate({
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec.',
  }),
  kzg_proofs: Schema.Unknown.annotate({
    description: 'Cell proofs of the blobs as defined in EIP-7594',
  }),
  blobs: BlobsSchema,
}).annotate({
  description: 'The required object for block production according to the Fulu CL spec.',
})

export type FuluBlockContents = Schema.Schema.Type<typeof FuluBlockContentsSchema>

export const FuluSignedBlockContentsSchema = Schema.Struct({
  signed_block: ElectraSignedBeaconBlockSchema,
  kzg_proofs: Schema.Unknown.annotate({
    description: 'Cell proofs of the blobs as defined in EIP-7594',
  }),
  blobs: BlobsSchema,
}).annotate({
  description: 'The required signed components of block production according to the Fulu CL spec.',
})

export type FuluSignedBlockContents = Schema.Schema.Type<typeof FuluSignedBlockContentsSchema>

export const FuluDataColumnSidecarsSchema = Schema.Array(
  Schema.Struct({
    index: Uint64Schema,
    column: Schema.Array(Schema.Unknown).check(Schema.isMinLength(0), Schema.isMaxLength(4096)),
    kzg_commitments: Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[0-9a-fA-F]*$/),
        Schema.isPattern(/^0x[a-fA-F0-9]{96}$/),
      ).annotate({
        description:
          'A G1 curve point. Same as BLS standard "is valid pubkey" check but also allows `0x00..00` for point-at-infinity',
        jsonSchemaExamples: [
          '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
        ],
      }),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(4096)),
    kzg_proofs: Schema.Array(
      Schema.suspend(
        () =>
          Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(4096)),
    signed_block_header: Phase0SignedBeaconBlockHeaderSchema,
    kzg_commitments_inclusion_proof: Schema.Array(Schema.Unknown).check(
      Schema.isBetweenLength(4, 4),
    ),
  }).annotate({
    description:
      'A [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/das-core.md#datacolumnsidecar) as defined in the Fulu consensus spec.',
  }),
).check(Schema.isMinLength(0), Schema.isMaxLength(128))

export type FuluDataColumnSidecars = Schema.Schema.Type<typeof FuluDataColumnSidecarsSchema>

export const GloasDataColumnSidecarsSchema = Schema.Array(
  Schema.Struct({
    index: Uint64Schema,
    column: Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[0-9a-fA-F]*$/),
        Schema.isPattern(/^0x[a-fA-F0-9]{4096}$/),
      ).annotate({
        description:
          'A data column is `FIELD_ELEMENTS_PER_CELL * size_of(BLSFieldElement) = 64 * 32 = 2048` bytes (`DATA`) representing a Cell as defined in Fulu',
      }),
    )
      .check(Schema.isMaxLength(4096))
      .annotate({ description: 'Progressive list of cells.' }),
    kzg_proofs: Schema.Array(
      Schema.suspend(
        () =>
          Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
      ),
    )
      .check(Schema.isMaxLength(4096))
      .annotate({ description: 'Progressive list of KZG proofs.' }),
    slot: Uint64Schema,
    beacon_block_root: RootSchema,
  }).annotate({
    description:
      'The [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#modified-datacolumnsidecar) object from the CL Gloas spec.',
  }),
).check(Schema.isMinLength(0), Schema.isMaxLength(128))

export type GloasDataColumnSidecars = Schema.Schema.Type<typeof GloasDataColumnSidecarsSchema>

export const GloasBuilderRequestAuthSchema = Schema.Struct({
  data: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x(?:[a-fA-F0-9]{2}){1,4096}$/),
  ).annotate({
    description:
      "Opaque authentication data unique to the builder, agreed upon out of band. The meaning of\nthe up to `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes is left to the two parties; the builder checks the\nexact bytes when it verifies. When no value has been agreed out of band, implementations\nSHOULD default to the builder's hostname derived from its URL, see\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data),\nso proposers with no prior relationship can construct an identical `data`\ndeterministically. A zero-length `data` is invalid.\n",
    jsonSchemaExamples: ['0x1234567890abcdef'],
  }),
  slot: (() => {
    const M0 = Uint64Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The proposal slot this request is authorized for.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({
  description:
    'The [`BuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#builderrequestauth) object from the Builder API Gloas spec.',
})

export type GloasBuilderRequestAuth = Schema.Schema.Type<typeof GloasBuilderRequestAuthSchema>

export const GloasSignedBuilderRequestAuthSchema = Schema.Struct({
  message: GloasBuilderRequestAuthSchema,
  signature: SignatureSchema,
}).annotate({
  description:
    'The [`SignedBuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#signedbuilderrequestauth) object from the Builder API Gloas spec.',
})

export type GloasSignedBuilderRequestAuth = Schema.Schema.Type<
  typeof GloasSignedBuilderRequestAuthSchema
>

export const GloasBuilderEntrySchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: "Where this entry's bid request is sent.",
    jsonSchemaExamples: ['https://builder.example.com'],
  }),
  auth: (() => {
    const M0 = GloasSignedBuilderRequestAuthSchema
    const M1 = Schema.Unknown.annotate({
      description:
        "Authenticates this entry's bid request to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.",
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  builder_pubkeys: Schema.Array(
    Schema.Unknown.check(
      Schema.makeFilter((input) =>
        Schema.is(Schema.Unknown.annotate({ description: "A builder's BLS public key." }))(input),
      ),
    ),
  )
    .check(Schema.isMaxLength(64))
    .annotate({
      description:
        'The builder BLS public keys this entry accepts bids from. Empty accepts any builder; otherwise a bid not signed by one of them MUST NOT be accepted.',
    }),
  max_execution_payment: (() => {
    const M0 = Uint64Schema
    const M1 = Schema.Unknown.annotate({
      description:
        "Cap, in Gwei, on the `execution_payment` counted. The builder's bid is valued at `value` plus `min(execution_payment, max_execution_payment)`, for both the `min_bid` floor and the bid weighting. A builder with stored preferences MUST NOT set `execution_payment` above it, per the builder-specs.",
      jsonSchemaExamples: ['1000000000'],
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  min_bid: (() => {
    const M0 = Uint64Schema
    const M1 = Schema.Unknown.annotate({
      description:
        'Minimum total payment, in Gwei, accepted from this builder. A bid whose `value` plus counted `execution_payment` (see `max_execution_payment`) is below this MUST be rejected.',
      jsonSchemaExamples: ['10000000'],
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  builder_boost_factor: (() => {
    const M0 = Uint64Schema
    const M1 = Schema.Unknown.annotate({
      description:
        "Percentage multiplier applied to this builder's bid once it has passed the `min_bid`\ncheck. Its weighted value is `builder_boost_factor * builder_bid_value`, where\n`builder_bid_value` is the bid's `value` plus `min(execution_payment, max_execution_payment)`.\nThe sum saturates at `2**64 - 1`, so the weighted value fits in 128 bits.\n\nBids are compared by weighted value. Against the local payload, the local value is\nweighted by `100`, so a factor below `100` favors the local payload and one above\n`100` favors this builder.\n\nServers must support the following values, which encode common preferences:\n\n* `builder_boost_factor=0`: prefer the local payload unless an error makes it unviable.\n* `builder_boost_factor=100`: profit maximization mode; choose whichever pays more.\n* `builder_boost_factor=2**64 - 1`: prefer this builder unless an error or health check\n  makes it unviable.\n\nServers should compute weighted values without overflow or loss of precision.\n",
      jsonSchemaExamples: ['100'],
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({
  description:
    "A per-builder input the validator client supplies on a block-production request.\n\nEach entry is a bid request sent to its `url`, authenticated by its `auth`, which the\nbuilder requires on every request. No two entries may share both their `url` and their\n`auth`'s `data`, and one request is made per entry, so several MAY share a `url` with\ndifferent `data`.\n\n`auth` is the `SignedBuilderRequestAuth` object from the Builder API Gloas spec.\n\nA `BuilderEntry` never reaches a builder, so it has no Builder API definition. Its SSZ\ncontainer and constants are:\n\n    MAX_BUILDER_ENTRIES = 64\n    MAX_BUILDER_URL_SIZE = 2048\n    MAX_BUILDER_PUBKEYS = 64\n\n    class BuilderEntry(Container):\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        builder_pubkeys: List[BLSPubkey, MAX_BUILDER_PUBKEYS]\n        max_execution_payment: Gwei\n        min_bid: Gwei\n        builder_boost_factor: uint64\n\nIn either encoding, a zero-length `url` is invalid.\n",
})

export type GloasBuilderEntry = Schema.Schema.Type<typeof GloasBuilderEntrySchema>

export const GloasBuilderConfigSchema = Schema.Struct({
  min_bid: (() => {
    const M0 = Uint64Schema
    const M1 = Schema.Unknown.annotate({
      description:
        'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
      jsonSchemaExamples: ['10000000'],
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  builder_boost_factor: (() => {
    const M0 = Uint64Schema
    const M1 = Schema.Unknown.annotate({
      description:
        "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
      jsonSchemaExamples: ['100'],
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  builders: Schema.Array(GloasBuilderEntrySchema)
    .check(Schema.isMaxLength(64))
    .annotate({
      description:
        'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
    }),
}).annotate({
  description:
    'The resolved per-key builder config the validator client sends on a block-production request.\nEntries arrive fully resolved, so a requested bid is governed by its own `BuilderEntry`; the\ntop-level `min_bid` and `builder_boost_factor` apply to bids received over p2p.\n\nIts SSZ container is:\n\n    class BuilderConfig(Container):\n        min_bid: Gwei\n        builder_boost_factor: uint64\n        builders: List[BuilderEntry, MAX_BUILDER_ENTRIES]\n',
})

export type GloasBuilderConfig = Schema.Schema.Type<typeof GloasBuilderConfigSchema>

export const GloasBuilderPreferencesEntrySchema = Schema.Struct({
  proposer_pubkey: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]*$/),
    Schema.isPattern(/^0x[a-fA-F0-9]{96}$/),
  )
    .annotate({
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._",
      jsonSchemaExamples: [
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      ],
    })
    .annotate({ description: 'The BLS public key of the proposer these preferences apply to.' }),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      "The URL this entry's preferences are submitted to. Multiple entries MAY share a `url`; the beacon node makes one submission per entry.",
    jsonSchemaExamples: ['https://builder.example.com'],
  }),
  auth: GloasSignedBuilderRequestAuthSchema.annotate({
    description:
      'Authenticates this submission to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.',
  }),
  max_execution_payment: (() => {
    const M0 = Uint64Schema
    const M1 = Schema.Unknown.annotate({
      description:
        'Maximum execution-layer payment, in Gwei, submitted to this builder so it can shape its bid.',
      jsonSchemaExamples: ['1000000000'],
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({
  description:
    "A per-builder preference the validator client asks the beacon node to submit ahead of the bid\nrequest, one entry per builder per proposer. A single submission batches these across the\nvalidator client's proposers, so each entry names the proposer it belongs to in\n`proposer_pubkey`. It is a dedicated type, distinct from the block-production `BuilderEntry`.\n\nThe entry pairs the beacon node's routing with the payload the builder receives, so like\n`BuilderEntry` it has no Builder API definition. Its SSZ container uses that type's constants\nand the `SignedBuilderRequestAuth` object from the Builder API Gloas spec:\n\n    class BuilderPreferencesEntry(Container):\n        proposer_pubkey: BLSPubkey  # the proposer these preferences belong to\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        max_execution_payment: Gwei\n\nIn either encoding, a zero-length `url` is invalid.\n",
})

export type GloasBuilderPreferencesEntry = Schema.Schema.Type<
  typeof GloasBuilderPreferencesEntrySchema
>

export const ExtraDataSchema = Schema.Struct({}).annotate({
  description:
    'Extra data that may differ between clients, or an empty object if none is provided.',
})

export type ExtraData = Schema.Schema.Type<typeof ExtraDataSchema>

export const NodeSchema = Schema.Struct({
  slot: Uint64Schema.annotate({ description: 'The slot to which this block corresponds.' }),
  block_root: RootSchema.annotate({ description: 'The signing merkle root of the `BeaconBlock`.' }),
  parent_root: RootSchema.annotate({
    description: 'The signing merkle root of the parent `BeaconBlock`.',
  }),
  justified_epoch: Uint64Schema,
  finalized_epoch: Uint64Schema,
  weight: Uint64Schema,
  validity: Schema.Literals(['valid', 'invalid', 'optimistic']),
  execution_block_hash: Schema.Unknown.annotate({
    description: 'The `block_hash` from the `execution_payload` of the `BeaconBlock`',
  }),
  extra_data: Schema.optionalKey(ExtraDataSchema),
}).annotate({ description: 'fork choice node attributes' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeV2Schema = Schema.Struct({
  slot: Uint64Schema.annotate({ description: 'The slot of the beacon block.' }),
  block_root: RootSchema.annotate({ description: 'The hash tree root of the beacon block.' }),
  payload_status: Schema.Literals(['pending', 'empty', 'full']).annotate({
    description:
      "- `pending`: the parent of this block's `empty` and `full` nodes. This node remains after the payload is received.\n- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n",
  }),
  parent_root: RootSchema.annotate({
    description:
      "The block root of the parent fork choice node. For Gloas `empty` and `full` nodes, this equals\n`block_root`, pointing to the same block's `pending` node. Otherwise, it is the beacon block's `parent_root`.\n",
  }),
  parent_payload_status: Schema.Union([
    Schema.Null,
    Schema.Literals(['pending', 'empty', 'full']),
  ]).annotate({
    description:
      'The payload status of the parent fork choice node. Null if the parent is not retained in the fork choice tree.',
  }),
  justified_checkpoint: CheckpointSchema.annotate({
    description: 'The justified checkpoint recorded for this fork choice node.',
  }),
  finalized_checkpoint: CheckpointSchema.annotate({
    description: 'The finalized checkpoint recorded for this fork choice node.',
  }),
  weight: Uint64Schema.annotate({
    description: 'The raw stored weight of this fork choice node in Gwei.',
  }),
  validity: Schema.Literals(['valid', 'invalid', 'optimistic']).annotate({
    description: 'The execution validity of the chain ending at `execution_block_hash`.',
  }),
  execution_block_hash: Schema.Unknown.annotate({
    description:
      "For `full` nodes, the block's execution payload hash. For Gloas `pending` and `empty` nodes,\nthe bid's `parent_block_hash`.\n",
  }),
  payload_attester_count: Uint64Schema.annotate({
    description: 'Number of PTC positions with a recorded vote.',
  }),
  payload_availability_yes_count: Uint64Schema.annotate({
    description: 'Number of PTC positions voting that the payload was received on time.',
  }),
  payload_data_availability_yes_count: Uint64Schema.annotate({
    description: 'Number of PTC positions voting that the blob data is available.',
  }),
  extra_data: ExtraDataSchema,
}).annotate({ description: 'A fork choice node, identified by its block root and payload status.' })

export type NodeV2 = Schema.Schema.Type<typeof NodeV2Schema>

export const SyncCommitteeRewardsSchema = Schema.Array(
  Schema.Struct({
    validator_index: Uint64Schema.annotate({
      description: 'one entry for every validator participating in the sync committee',
      jsonSchemaExamples: ['0'],
    }),
    reward: Schema.String.annotate({
      description: 'sync committee reward in gwei for the validator',
      jsonSchemaExamples: ['2000'],
    }),
  }).annotate({ description: 'Rewards info for a single sync committee member' }),
).annotate({ description: 'Rewards info for sync committee members' })

export type SyncCommitteeRewards = Schema.Schema.Type<typeof SyncCommitteeRewardsSchema>

export const BlockRewardsSchema = Schema.Struct({
  proposer_index: Uint64Schema.annotate({
    description: 'proposer of the block, the proposer index who receives these rewards',
    jsonSchemaExamples: ['123'],
  }),
  total: Uint64Schema.annotate({
    description:
      'total block reward in gwei, equal to attestations + sync_aggregate + proposer_slashings + attester_slashings',
    jsonSchemaExamples: ['123'],
  }),
  attestations: Uint64Schema.annotate({
    description: 'block reward component due to included attestations in gwei',
    jsonSchemaExamples: ['123'],
  }),
  sync_aggregate: Uint64Schema.annotate({
    description: 'block reward component due to included sync_aggregate in gwei',
    jsonSchemaExamples: ['123'],
  }),
  proposer_slashings: Uint64Schema.annotate({
    description: 'block reward component due to included proposer_slashings in gwei',
    jsonSchemaExamples: ['123'],
  }),
  attester_slashings: Uint64Schema.annotate({
    description: 'block reward component due to included attester_slashings in gwei',
    jsonSchemaExamples: ['123'],
  }),
}).annotate({ description: 'Rewards info for a single block' })

export type BlockRewards = Schema.Schema.Type<typeof BlockRewardsSchema>

export const AttestationsRewardsSchema = Schema.Struct({
  ideal_rewards: Schema.Array(
    Schema.Struct({
      effective_balance: Uint64Schema.annotate({
        description: "validator's effective balance in gwei",
        jsonSchemaExamples: ['1000000000'],
      }),
      head: Schema.Unknown.annotate({
        description: "Ideal attester's reward for head vote in gwei",
        jsonSchemaExamples: ['2500'],
      }),
      target: Schema.Unknown.annotate({
        description: "Ideal attester's reward for target vote in gwei",
        jsonSchemaExamples: ['5000'],
      }),
      source: Schema.Unknown.annotate({
        description: "Ideal attester's reward for source vote in gwei",
        jsonSchemaExamples: ['5000'],
      }),
      inclusion_delay: Schema.optionalKey(
        Uint64Schema.annotate({
          description: "Ideal attester's inclusion_delay reward in gwei (phase0 only)",
          jsonSchemaExamples: ['5000'],
        }),
      ),
      inactivity: Schema.Unknown.annotate({
        description: "Ideal attester's inactivity penalty in gwei",
        jsonSchemaExamples: ['5000'],
      }),
    }).annotate({ description: 'Ideal rewards info for a single attestation' }),
  ),
  total_rewards: Schema.Array(
    Schema.Struct({
      validator_index: Uint64Schema.annotate({
        description: 'one entry for every validator based on their attestations in the epoch',
        jsonSchemaExamples: ['0'],
      }),
      head: Schema.Unknown.annotate({
        description: "attester's reward for head vote in gwei",
        jsonSchemaExamples: ['2000'],
      }),
      target: Schema.Unknown.annotate({
        description: "attester's reward for target vote in gwei",
        jsonSchemaExamples: ['2000'],
      }),
      source: Schema.Unknown.annotate({
        description: "attester's reward for source vote in gwei",
        jsonSchemaExamples: ['4000'],
      }),
      inclusion_delay: Schema.optionalKey(
        Uint64Schema.annotate({
          description: "attester's inclusion_delay reward in gwei (phase0 only)",
          jsonSchemaExamples: ['2000'],
        }),
      ),
      inactivity: Schema.Unknown.annotate({
        description: "attester's inactivity penalty in gwei",
        jsonSchemaExamples: ['2000'],
      }),
    }).annotate({ description: 'Rewards info for a single attestation' }),
  ),
}).annotate({ description: 'Rewards info for attestations' })

export type AttestationsRewards = Schema.Schema.Type<typeof AttestationsRewardsSchema>

export const StateIdParamsSchema = Schema.String
export const BlockIdParamsSchema = Schema.String
export const BlockRootParamsSchema = RootSchema
export const SkipRandaoVerificationParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 0, {
        expected: 'a string of 0 characters',
      }),
    ),
  ),
)

export const EthConsensusVersionHeaderSchema = ConsensusVersionSchema
export const EthExecutionPayloadBlindedHeaderSchema = Schema.Boolean
export const EthExecutionPayloadValueHeaderSchema = EthConsensusBlockValueSchemaHeaderSchema
export const EthConsensusBlockValueHeaderSchema = Schema.String.annotate({
  jsonSchemaExamples: ['1'],
})
export const EthExecutionPayloadIncludedHeaderSchema = Schema.Boolean

export const InvalidRequestResponse = {
  description: 'Invalid request syntax.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.Number.annotate({
          description: 'Either specific error code in case of invalid request or http status code',
          jsonSchemaExamples: [400],
        }),
        message: Schema.String.annotate({ description: 'Message describing error' }),
        stacktraces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Optional stacktraces, sent when node is in debug mode',
          }),
        ),
      }),
    },
  },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.Number.annotate({
          description: 'Either specific error code in case of invalid request or http status code',
          jsonSchemaExamples: [404],
        }),
        message: Schema.String.annotate({ description: 'Message describing error' }),
        stacktraces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Optional stacktraces, sent when node is in debug mode',
          }),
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
      schema: Schema.Struct({
        code: Schema.Number.annotate({
          description:
            'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
          jsonSchemaExamples: [406],
        }),
        message: Schema.String.annotate({ description: 'Message describing error' }),
        stacktraces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Optional stacktraces, sent when node is in debug mode',
          }),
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
      schema: Schema.Struct({
        code: Schema.Number.annotate({
          description:
            'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
          jsonSchemaExamples: [415],
        }),
        message: Schema.String.annotate({ description: 'Message describing error' }),
        stacktraces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Optional stacktraces, sent when node is in debug mode',
          }),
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
      schema: Schema.Struct({
        code: Schema.Number.annotate({
          description: 'Either specific error code in case of invalid request or http status code',
          jsonSchemaExamples: [500],
        }),
        message: Schema.String.annotate({ description: 'Message describing error' }),
        stacktraces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Optional stacktraces, sent when node is in debug mode',
          }),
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
      schema: Schema.Struct({
        code: Schema.Number.annotate({
          description: 'Either specific error code in case of invalid request or http status code',
          jsonSchemaExamples: [501],
        }),
        message: Schema.String.annotate({ description: 'Message describing error' }),
        stacktraces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Optional stacktraces, sent when node is in debug mode',
          }),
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
      schema: Schema.Struct({
        code: Schema.Number.annotate({
          description: 'Either specific error code in case of invalid request or http status code',
          jsonSchemaExamples: [503],
        }),
        message: Schema.String.annotate({ description: 'Message describing error' }),
        stacktraces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Optional stacktraces, sent when node is in debug mode',
          }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        genesis_time: GenesisTimeSchema,
        genesis_validators_root: RootSchema,
        genesis_fork_version: ForkVersionSchema,
      }),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdRootHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Struct({
        root: RootSchema.annotate({ description: 'HashTreeRoot of BeaconState object' }),
      }),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdForkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ForkSchema,
    }),
  ),
})

export const getEthV1BeaconStatesStateIdFinalityCheckpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconStatesStateIdValidatorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(ValidatorResponseSchema),
    }),
  ),
})

export const postEthV1BeaconStatesStateIdValidatorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(ValidatorResponseSchema),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdValidatorsValidatorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ state_id: Schema.String, validator_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ValidatorResponseSchema,
    }),
  ),
})

export const getEthV1BeaconStatesStateIdValidatorBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(ValidatorBalanceResponseSchema),
    }),
  ),
})

export const postEthV1BeaconStatesStateIdValidatorBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      }),
    ).check(Schema.isUnique()),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(ValidatorBalanceResponseSchema),
    }),
  ),
})

export const postEthV1BeaconStatesStateIdValidatorIdentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      }),
    ).check(Schema.isUnique()),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(ValidatorIdentityResponseSchema),
    }),
  ),
})

export const postEthV1BeaconStatesStateIdBuildersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(BuilderResponseSchema),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdCommitteesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      epoch: Schema.optionalKey(Uint64Schema),
      index: Schema.optionalKey(Uint64Schema),
      slot: Schema.optionalKey(Uint64Schema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(CommitteeSchema),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdSyncCommitteesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Schema.optionalKey(Uint64Schema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AltairSyncCommitteeSchema,
    }),
  ),
})

export const getEthV1BeaconStatesStateIdPtcHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ slot: Schema.optionalKey(Uint64Schema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Struct({
        slot: Uint64Schema,
        validators: GloasPayloadTimelinessCommitteeSchema,
      }),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdRandaoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Schema.optionalKey(Uint64Schema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Struct({
        randao: RootSchema.annotate({ description: 'RANDAO mix for requested epoch in state.' }),
      }),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdPendingConsolidationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Union([GloasPendingConsolidationsSchema, ElectraPendingConsolidationsSchema]),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdPendingDepositsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdPendingPartialWithdrawalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconStatesStateIdProposerLookaheadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Array(Uint64Schema).check(Schema.isBetweenLength(64, 64)),
    }),
  ),
})

export const getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingWithdrawalsSchema,
    }),
  ),
})

export const getEthV1BeaconStatesStateIdBuilderPendingPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingPaymentsSchema,
    }),
  ),
})

export const getEthV1BeaconHeadersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      slot: Schema.optionalKey(Uint64Schema),
      parent_root: Schema.optionalKey(RootSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconHeadersBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const postEthV2BeaconBlindedBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
  ),
  header: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      ElectraSignedBlindedBeaconBlockSchema,
      DenebSignedBlindedBeaconBlockSchema,
      CapellaSignedBlindedBeaconBlockSchema,
      BellatrixSignedBlindedBeaconBlockSchema,
      AltairSignedBeaconBlockSchema,
      Phase0SignedBeaconBlockSchema,
    ]),
  ),
})

export const postEthV2BeaconBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'eth-consensus-version': ConsensusVersionSchema,
      'eth-builder-url': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://builder.example.com'],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
})

export const postEthV1BeaconExecutionPayloadBidsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(GloasSignedExecutionPayloadBidSchema),
})

export const postEthV1BeaconExecutionPayloadEnvelopesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
  ),
  header: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      GloasSignedExecutionPayloadEnvelopeContentsSchema,
      GloasSignedExecutionPayloadEnvelopeSchema,
    ]),
  ),
})

export const getEthV1BeaconExecutionPayloadEnvelopesBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasSignedExecutionPayloadEnvelopeSchema,
    }),
  ),
})

export const getEthV1BeaconProposerPreferencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      slot: Schema.optionalKey(Uint64Schema),
      dependent_root: Schema.optionalKey(RootSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
      data: Schema.Array(GloasSignedProposerPreferencesSchema),
    }),
  ),
})

export const getEthV2BeaconBlocksBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconBlocksBlockIdRootHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV2BeaconBlocksBlockIdAttestationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconBlobsBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      versioned_hashes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(VersionedHashSchema).check(Schema.isUnique())),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlobsSchema,
    }),
  ),
})

export const getEthV1DebugBeaconDataColumnSidecarsBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indices: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Uint64Schema).check(Schema.isUnique())),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Literals(['fulu', 'gloas']).annotate({ jsonSchemaExamples: ['gloas'] }),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: Schema.Union([GloasDataColumnSidecarsSchema, FuluDataColumnSidecarsSchema]),
    }),
  ),
})

export const postEthV1BeaconRewardsSyncCommitteeBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      }),
    ).check(Schema.isUnique()),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: SyncCommitteeRewardsSchema,
    }),
  ),
})

export const getEthV1BeaconRewardsBlocksBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlockRewardsSchema,
    }),
  ),
})

export const postEthV1BeaconRewardsAttestationsEpochHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
      }),
    ).check(Schema.isUnique()),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AttestationsRewardsSchema,
    }),
  ),
})

export const getEthV1BeaconBlindedBlocksBlockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconLightClientBootstrapBlockRootHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ block_root: RootSchema })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconLightClientUpdatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ start_period: Uint64Schema, count: Uint64Schema }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconLightClientFinalityUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1BeaconLightClientOptimisticUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV2BeaconPoolAttestationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      slot: Schema.optionalKey(Uint64Schema),
      committee_index: Schema.optionalKey(Uint64Schema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postEthV2BeaconPoolAttestationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(ElectraSingleAttestationSchema),
      Schema.Array(Phase0AttestationSchema),
    ]),
  ),
})

export const getEthV1BeaconPoolPayloadAttestationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ slot: Schema.optionalKey(Uint64Schema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
      data: Schema.Array(GloasPayloadAttestationSchema),
    }),
  ),
})

export const postEthV1BeaconPoolPayloadAttestationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(GloasPayloadAttestationMessageSchema)),
})

export const getEthV2BeaconPoolAttesterSlashingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const postEthV2BeaconPoolAttesterSlashingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      GloasAttesterSlashingSchema,
      ElectraAttesterSlashingSchema,
      Phase0AttesterSlashingSchema,
    ]),
  ),
})

export const getEthV1BeaconPoolProposerSlashingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(Phase0ProposerSlashingSchema) }),
  ),
})

export const postEthV1BeaconPoolProposerSlashingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Phase0ProposerSlashingSchema),
})

export const postEthV1BeaconPoolSyncCommitteesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSignatureSchema)),
})

export const getEthV1BeaconPoolVoluntaryExitsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(Phase0SignedVoluntaryExitSchema) }),
  ),
})

export const postEthV1BeaconPoolVoluntaryExitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Phase0SignedVoluntaryExitSchema),
})

export const getEthV1BeaconPoolBlsToExecutionChangesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(CapellaSignedBLSToExecutionChangeSchema) }),
  ),
})

export const postEthV1BeaconPoolBlsToExecutionChangesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(CapellaSignedBLSToExecutionChangeSchema)),
})

export const getEthV2DebugBeaconStatesStateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV2DebugBeaconHeadsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1DebugForkChoiceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      fork_choice_nodes: Schema.Array(NodeSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Fork choice nodes' }),
      extra_data: Schema.optionalKey(ExtraDataSchema),
    }).annotate({ description: 'Debugging context of fork choice' }),
  ),
})

export const getEthV2DebugForkChoiceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        justified_checkpoint: CheckpointSchema,
        finalized_checkpoint: CheckpointSchema,
        fork_choice_nodes: Schema.Array(NodeV2Schema).check(Schema.isMinLength(1)),
        extra_data: ExtraDataSchema,
      }),
    }),
  ),
})

export const getEthV1NodeIdentityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: NetworkIdentitySchema })),
})

export const getEthV1NodePeersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PeerConnectionDirectionSchema).check(Schema.isUnique())),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1NodePeersPeerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ peer_id: PeerIdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: PeerSchema })),
})

export const getEthV1NodePeerCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        disconnected: Uint64Schema.annotate({ jsonSchemaExamples: ['12'] }),
        connecting: Uint64Schema.annotate({ jsonSchemaExamples: ['34'] }),
        connected: Uint64Schema.annotate({ jsonSchemaExamples: ['56'] }),
        disconnecting: Uint64Schema.annotate({ jsonSchemaExamples: ['5'] }),
      }),
    }),
  ),
})

export const getEthV1NodeVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Struct({ version: VersionSchema }) }),
  ),
})

export const getEthV2NodeVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        beacon_node: ClientVersionV1Schema,
        execution_client: Schema.optionalKey(ClientVersionV1Schema),
      }),
    }),
  ),
})

export const getEthV1NodeSyncingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        head_slot: Uint64Schema.annotate({ description: 'Head slot node is trying to reach' }),
        sync_distance: Uint64Schema.annotate({
          description: 'How many slots node needs to process to reach head. 0 if synced.',
        }),
        is_syncing: Schema.Boolean.annotate({
          description: 'Set to true if the node is syncing, false if the node is synced.',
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
})

export const getEthV1NodeHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getEthV1ConfigForkScheduleHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(ForkSchema) })),
})

export const getEthV1ConfigSpecHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1ConfigDepositContractHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const postEthV1ValidatorDutiesAttesterEpochHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })),
  json: Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: Schema.Array(AttesterDutySchema),
    }),
  ),
})

export const getEthV1ValidatorDutiesProposerEpochHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: Schema.Array(ProposerDutySchema),
    }),
  ),
})

export const getEthV2ValidatorDutiesProposerEpochHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: Schema.Array(ProposerDutySchema),
    }),
  ),
})

export const postEthV1ValidatorDutiesSyncEpochHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })),
  json: Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_optimistic: ExecutionOptimisticSchema,
      data: Schema.Array(AltairSyncDutySchema),
    }),
  ),
})

export const postEthV1ValidatorDutiesPtcEpochHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Uint64Schema).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: Schema.Array(PtcDutySchema),
    }),
  ),
})

export const getEthV3ValidatorBlocksSlotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
      execution_payload_blinded: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
      execution_payload_value: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
      consensus_block_value: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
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
})

export const postEthV4ValidatorBlocksSlotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(GloasBuilderConfigSchema),
  response: Schema.toStandardSchemaV1(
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
})

export const getEthV1ValidatorAttestationDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ slot: Uint64Schema, committee_index: Schema.optionalKey(Uint64Schema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Phase0AttestationDataSchema })),
})

export const getEthV1ValidatorPayloadAttestationDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
      data: GloasPayloadAttestationDataSchema,
    }),
  ),
})

export const getEthV2ValidatorAggregateAttestationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attestation_data_root: RootSchema,
      slot: Uint64Schema,
      committee_index: Uint64Schema,
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postEthV2ValidatorAggregateAndProofsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(GloasSignedAggregateAndProofSchema),
      Schema.Array(ElectraSignedAggregateAndProofSchema),
      Schema.Array(Phase0SignedAggregateAndProofSchema),
    ]),
  ),
})

export const postEthV1ValidatorBeaconCommitteeSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const postEthV1ValidatorSyncCommitteeSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSubscriptionSchema)),
})

export const postEthV1ValidatorBeaconCommitteeSelectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BeaconCommitteeSelectionSchema)),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(BeaconCommitteeSelectionSchema) }),
  ),
})

export const getEthV1ValidatorSyncCommitteeContributionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      slot: Uint64Schema,
      subcommittee_index: Uint64Schema,
      beacon_block_root: RootSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: AltairSyncCommitteeContributionSchema }),
  ),
})

export const postEthV1ValidatorSyncCommitteeSelectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(SyncCommitteeSelectionSchema)),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(SyncCommitteeSelectionSchema) }),
  ),
})

export const postEthV1ValidatorContributionAndProofsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(AltairSignedContributionAndProofSchema)),
})

export const postEthV1ValidatorPrepareBeaconProposerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema }),
    ),
  ),
})

export const postEthV1ValidatorRegisterValidatorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(SignedValidatorRegistrationSchema)),
})

export const postEthV1ValidatorProposerPreferencesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(GloasSignedProposerPreferencesSchema)),
})

export const postEthV1ValidatorBuilderPreferencesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(GloasBuilderPreferencesEntrySchema).check(Schema.isMaxLength(4096)),
  ),
})

export const postEthV1ValidatorLivenessEpochHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })),
  json: Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(Schema.Struct({ index: Uint64Schema, is_live: Schema.Boolean })),
    }),
  ),
})

export const getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ slot: Uint64Schema, beacon_block_root: RootSchema }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
      data: GloasExecutionPayloadEnvelopeSchema,
    }),
  ),
})

export const getEthV1EventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})
