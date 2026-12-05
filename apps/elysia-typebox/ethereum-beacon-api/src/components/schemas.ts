import { t } from 'elysia'

export const BroadcastValidationSchema = t.UnionEnum(
  ['gossip', 'consensus', 'consensus_and_equivocation'],
  {
    description: 'Level of validation that must be applied to a block before it is broadcast.',
    default: undefined,
  },
)

export const Uint64Schema = t.String({ example: '1' })

export const ValidatorStatusSchema = t.UnionEnum(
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
)

export const RootSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
  example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
})

export const ValidatorResponseSchema = t.Object({
  index: Uint64Schema,
  balance: Uint64Schema,
  status: ValidatorStatusSchema,
  validator: t.Object(
    {
      pubkey: t.Unknown(),
      withdrawal_credentials: RootSchema,
      effective_balance: Uint64Schema,
      slashed: t.Boolean({
        example: false,
        description: 'Was validator slashed (not longer active).',
      }),
      activation_eligibility_epoch: Uint64Schema,
      activation_epoch: Uint64Schema,
      exit_epoch: Uint64Schema,
      withdrawable_epoch: Uint64Schema,
    },
    {
      description:
        'The [`Validator`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#validator) object from the CL spec.',
    },
  ),
})

export const ValidatorBalanceResponseSchema = t.Object({
  index: Uint64Schema,
  balance: Uint64Schema,
})

export const ValidatorIdentityResponseSchema = t.Object({
  index: Uint64Schema,
  pubkey: t.Unknown(),
  activation_epoch: Uint64Schema,
})

export const BuilderStatusSchema = t.UnionEnum(['pending', 'active', 'exited'], {
  example: 'active',
  description:
    'Possible statuses:\n- **pending** - When builder has not exited and is not yet active; `builder.withdrawable_epoch == FAR_FUTURE_EPOCH` and `is_active_builder(state, index)` returns `False`.\n- **active** - When builder is active; `is_active_builder(state, index)` returns `True`, i.e. `builder.deposit_epoch < state.finalized_checkpoint.epoch` and `builder.withdrawable_epoch == FAR_FUTURE_EPOCH`.\n- **exited** - When builder has exited; `builder.withdrawable_epoch != FAR_FUTURE_EPOCH`.\n',
  default: undefined,
})

export const ExecutionAddressSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{40}$)',
  example: '0xAbcF8e0d4e9587369b2301D0790347320302cc09',
  description: 'An address on the execution (Ethereum 1) network.',
})

export const GloasBuilderSchema = t.Object(
  {
    pubkey: t.Unknown(),
    version: t.Unknown(),
    execution_address: ExecutionAddressSchema,
    balance: Uint64Schema,
    deposit_epoch: Uint64Schema,
    withdrawable_epoch: Uint64Schema,
  },
  {
    description:
      'The [`Builder`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builder) object from the CL Gloas spec.',
  },
)

export const BuilderResponseSchema = t.Object({
  index: Uint64Schema,
  status: BuilderStatusSchema,
  builder: GloasBuilderSchema,
})

export const CommitteeSchema = t.Object(
  {
    index: Uint64Schema,
    slot: Uint64Schema,
    validators: t.Array(Uint64Schema, {
      description: 'List of validator indices assigned to this committee',
    }),
  },
  {
    description:
      'Group of validators assigned to attest at specific slot and that have the same committee index (shard in phase 1)',
  },
)

export const AttesterDutySchema = t.Object({
  pubkey: t.Unknown(),
  validator_index: Uint64Schema,
  committee_index: Uint64Schema,
  committee_length: Uint64Schema,
  committees_at_slot: Uint64Schema,
  validator_committee_index: Uint64Schema,
  slot: Uint64Schema,
})

export const ProposerDutySchema = t.Object({
  pubkey: t.Unknown(),
  validator_index: Uint64Schema,
  slot: Uint64Schema,
})

export const PtcDutySchema = t.Object({
  pubkey: t.Unknown(),
  validator_index: Uint64Schema,
  slot: Uint64Schema,
})

export const AltairSyncDutySchema = t.Object({
  pubkey: t.Unknown(),
  validator_index: Uint64Schema,
  validator_sync_committee_indices: t.Array(Uint64Schema, {
    minItems: 1,
    description: 'The indices of the validator in the sync committee.',
  }),
})

export const SignatureSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{192}$)',
  example:
    '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
})

export const BeaconCommitteeSelectionSchema = t.Object({
  validator_index: Uint64Schema,
  slot: Uint64Schema,
  selection_proof: SignatureSchema,
})

export const SyncCommitteeSelectionSchema = t.Object({
  validator_index: Uint64Schema,
  slot: Uint64Schema,
  subcommittee_index: Uint64Schema,
  selection_proof: SignatureSchema,
})

export const ForkVersionSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{8}$)',
  example: '0x00000000',
  description: 'a fork version number',
})

export const ForkSchema = t.Object(
  { previous_version: ForkVersionSchema, current_version: ForkVersionSchema, epoch: Uint64Schema },
  {
    description:
      'The [`Fork`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object from the CL spec.',
  },
)

export const CheckpointSchema = t.Object(
  { epoch: Uint64Schema, root: RootSchema },
  {
    description:
      'The [`Checkpoint`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#checkpoint) object from the CL spec.',
  },
)

export const PeerIdSchema = t.String({
  example: 'QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N',
  description:
    'Cryptographic hash of a peer’s public key. [Read more](https://docs.libp2p.io/concepts/peer-id/)',
})

export const NetworkIdentitySchema = t.Object({
  peer_id: PeerIdSchema,
  enr: t.String({
    example:
      'enr:-IS4QHCYrYZbAKWCBRlAy5zzaDZXJBGkcnh4MHcBFZntXNFrdvJjX04jRzjzCBOonrkTfj499SZuOh8R33Ls8RRcy5wBgmlkgnY0gmlwhH8AAAGJc2VjcDI1NmsxoQPKY0yuDUmstAHYpMa2_oxVtw0RW_QAdpzBQA8yWM0xOIN1ZHCCdl8',
    description: 'Ethereum node record. [Read more](https://eips.ethereum.org/EIPS/eip-778)',
  }),
  p2p_addresses: t.Array(
    t.String({
      example: '/ip4/7.7.7.7/tcp/4242/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N',
      description:
        "Node's addresses on which eth2 RPC requests are served. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
    }),
  ),
  discovery_addresses: t.Array(t.Unknown()),
  metadata: t.Object(
    {
      seq_number: Uint64Schema,
      attnets: t.Unknown(),
      syncnets: t.Optional(t.Unknown()),
      custody_group_count: t.Optional(Uint64Schema),
    },
    {
      description:
        'Based on eth2 [Metadata object](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/p2p-interface.md#metadata)',
    },
  ),
})

export const PeerConnectionStateSchema = t.UnionEnum(
  ['disconnected', 'connecting', 'connected', 'disconnecting'],
  { default: undefined },
)

export const PeerConnectionDirectionSchema = t.UnionEnum(['inbound', 'outbound'], {
  default: undefined,
})

export const PeerSchema = t.Object({
  peer_id: PeerIdSchema,
  enr: t.Union([t.Null(), t.Unknown()]),
  last_seen_p2p_address: t.Unknown(),
  state: PeerConnectionStateSchema,
  direction: PeerConnectionDirectionSchema,
})

export const GenesisTimeSchema = t.String({
  example: '1590832934',
  description:
    'The genesis_time configured for the beacon node, which is the unix time in seconds at which the Eth2.0 chain began.',
})

export const VersionSchema = t.String({
  example: 'Lighthouse/v0.1.5 (Linux x86_64)',
  description:
    'A string which uniquely identifies the client implementation and its version; similar to [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3).',
})

export const ClientVersionV1Schema = t.Object(
  {
    code: t.UnionEnum(
      [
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
      ],
      {
        example: 'LS',
        description:
          'A two-character client code that uniquely maps to a client name as defined in the [Engine API](https://github.com/ethereum/execution-apis/blob/1ca0818569467cff85b7f41372f22e728d5daa14/src/engine/identification.md#clientcode).',
        default: undefined,
      },
    ),
    name: t.String({
      example: 'Lodestar',
      description: 'Human-readable name of the client, e.g. `Lighthouse` or `go-ethereum`.',
    }),
    version: t.String({
      example: 'v1.23.4',
      description:
        'The version string of the current implementation e.g. `v4.6.0` or `1.0.0-alpha.1` or `1.0.0+20130313144700`.',
    }),
    commit: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{8}$)',
      example: '0xfa4ff922',
      description:
        '4 bytes - first four bytes of the latest commit hash of this build e.g. `0xfa4ff922`.',
    }),
  },
  {
    description:
      'A structure which uniquely identifies a client implementation and its version. Mirrors the client version specification in the [Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).',
  },
)

export const DependentRootSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
  example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
  description: 'The block root that this response is dependent on.',
})

export const ExecutionOptimisticSchema = t.Boolean({
  example: false,
  description:
    'True if the response references an unverified execution payload. Optimistic information may be invalidated at a later time. If the field is not present, assume the False value.',
})

export const FinalizedSchema = t.Boolean({
  example: false,
  description:
    'True if the response references the finalized history of the chain, as determined by fork choice. If the field is not present, additional calls are necessary to compare the epoch of the requested information with the finalized checkpoint.',
})

export const GraffitiSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
  example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
})

export const ErrorMessageSchema = t.Object({
  code: t.Number({
    example: 404,
    description: 'Either specific error code in case of invalid request or http status code',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})

export const IndexedErrorMessageSchema = t.Object({
  code: t.Number({
    example: 400,
    description: 'Either specific error code in case of invalid request or http status code',
  }),
  message: t.String({ example: 'some failures', description: 'Message describing error' }),
  failures: t.Array(
    t.Object({
      index: t.Number({
        example: 3,
        description: 'Index of item in the request list that caused the error',
      }),
      message: t.String({ example: 'invalid signature', description: 'Message describing error' }),
    }),
    { description: 'List of individual items that have failed' },
  ),
})

export const Phase0AttestationDataSchema = t.Object(
  {
    slot: Uint64Schema,
    index: Uint64Schema,
    beacon_block_root: RootSchema,
    source: CheckpointSchema,
    target: CheckpointSchema,
  },
  {
    description:
      'The [`AttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestationdata) object from the CL spec.',
  },
)

export const Phase0BeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Unknown(),
    block_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: t.Array(RootSchema, {
      description: 'Variable length list, maximum 16777216 items',
    }),
    eth1_data: t.Unknown(),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: t.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: t.Array(t.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: t.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_attestations: t.Array(t.Unknown()),
    current_epoch_attestations: t.Array(
      t.Object(
        {
          aggregation_bits: t.String({
            pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{2,}$)',
            example: '0x01',
            description: 'Attester aggregation bits.',
          }),
          data: Phase0AttestationDataSchema,
          inclusion_delay: Uint64Schema,
          proposer_index: Uint64Schema,
        },
        {
          description:
            'The [`PendingAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#pendingattestation) object from the CL spec.',
        },
      ),
    ),
    justification_bits: t.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beacon-state) object from the CL spec.',
  },
)

export const Phase0SignedBeaconBlockHeaderSchema = t.Object(
  { message: t.Unknown(), signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblockheader) object envelope from the CL spec.',
  },
)

export const Phase0ProposerSlashingSchema = t.Object(
  {
    signed_header_1: Phase0SignedBeaconBlockHeaderSchema,
    signed_header_2: Phase0SignedBeaconBlockHeaderSchema,
  },
  {
    description:
      'The [`ProposerSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#proposerslashing) object from the CL spec.',
  },
)

export const Phase0AttesterSlashingSchema = t.Object(
  {
    attestation_1: t.Object(
      {
        attesting_indices: t.Array(Uint64Schema, {
          maxItems: 2048,
          description: 'Attesting validator indices',
        }),
        data: Phase0AttestationDataSchema,
        signature: SignatureSchema,
      },
      {
        description:
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#indexedattestation) object from the CL spec.',
      },
    ),
    attestation_2: t.Unknown(),
  },
  {
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attesterslashing) object from the CL spec.',
  },
)

export const Phase0AttestationSchema = t.Object(
  { aggregation_bits: t.Unknown(), data: Phase0AttestationDataSchema, signature: SignatureSchema },
  {
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestation) object from the CL spec.',
  },
)

export const Phase0SignedVoluntaryExitSchema = t.Object(
  {
    message: t.Object(
      { epoch: Uint64Schema, validator_index: Uint64Schema },
      {
        description:
          'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
      },
    ),
    signature: SignatureSchema,
  },
  {
    description:
      'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
  },
)

export const Phase0BeaconBlockSchema = t.Intersect(
  [
    t.Object({
      slot: Uint64Schema,
      proposer_index: Uint64Schema,
      parent_root: RootSchema,
      state_root: RootSchema,
    }),
    t.Object({
      body: t.Object(
        {
          randao_reveal: SignatureSchema,
          eth1_data: t.Unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: t.Array(Phase0ProposerSlashingSchema),
          attester_slashings: t.Array(Phase0AttesterSlashingSchema),
          attestations: t.Array(Phase0AttestationSchema),
          deposits: t.Array(t.Unknown()),
          voluntary_exits: t.Array(Phase0SignedVoluntaryExitSchema),
        },
        {
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockbody) object from the CL spec.',
        },
      ),
    }),
  ],
  {
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL spec.',
  },
)

export const Phase0SignedBeaconBlockSchema = t.Object(
  { message: Phase0BeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL spec.',
  },
)

export const Phase0SignedAggregateAndProofSchema = t.Object(
  {
    message: t.Intersect([
      t.Object(
        { aggregator_index: Uint64Schema, aggregate: Phase0AttestationSchema },
        {
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#aggregateandproof) without selection_proof',
        },
      ),
      t.Object({ selection_proof: SignatureSchema }),
    ]),
    signature: SignatureSchema,
  },
  {
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#signedaggregateandproof) object',
  },
)

export const AltairBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      body: t.Object(
        {
          randao_reveal: SignatureSchema,
          eth1_data: t.Unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: t.Array(Phase0ProposerSlashingSchema),
          attester_slashings: t.Array(Phase0AttesterSlashingSchema),
          attestations: t.Array(Phase0AttestationSchema),
          deposits: t.Array(t.Unknown()),
          voluntary_exits: t.Array(Phase0SignedVoluntaryExitSchema),
          sync_aggregate: t.Unknown(),
        },
        {
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconblockbody) object from the CL Altair spec.',
        },
      ),
    }),
  ],
  {
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Altair spec.',
  },
)

export const AltairSignedBeaconBlockSchema = t.Object(
  { message: AltairBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Altair spec.',
  },
)

export const AltairLightClientBootstrapSchema = t.Object({
  header: t.Object({ beacon: t.Unknown() }),
  current_sync_committee: t.Unknown(),
  current_sync_committee_branch: t.Unknown(),
})

export const AltairLightClientUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  next_sync_committee: t.Unknown(),
  next_sync_committee_branch: t.Unknown(),
  finalized_header: t.Unknown(),
  finality_branch: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const AltairLightClientFinalityUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  finalized_header: t.Unknown(),
  finality_branch: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const AltairLightClientOptimisticUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const AltairBeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Unknown(),
    block_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: t.Array(RootSchema, {
      description: 'Variable length list, maximum 16777216 items',
    }),
    eth1_data: t.Unknown(),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: t.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: t.Array(t.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: t.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: t.Unknown(),
    current_epoch_participation: t.Unknown(),
    justification_bits: t.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: t.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. New in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: t.Unknown(),
    next_sync_committee: t.Unknown(),
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconstate) object from the CL Altair spec.',
  },
)

export const AltairSyncCommitteeSignatureSchema = t.Object({
  slot: Uint64Schema,
  beacon_block_root: RootSchema,
  validator_index: Uint64Schema,
  signature: SignatureSchema,
})

export const AltairSyncCommitteeSubscriptionSchema = t.Object({
  validator_index: Uint64Schema,
  sync_committee_indices: t.Array(Uint64Schema),
  until_epoch: Uint64Schema,
})

export const AltairSyncCommitteeContributionSchema = t.Object({
  slot: Uint64Schema,
  beacon_block_root: RootSchema,
  subcommittee_index: Uint64Schema,
  aggregation_bits: t.Unknown(),
  signature: SignatureSchema,
})

export const AltairContributionAndProofSchema = t.Object({
  aggregator_index: Uint64Schema,
  selection_proof: SignatureSchema,
  contribution: AltairSyncCommitteeContributionSchema,
})

export const AltairSignedContributionAndProofSchema = t.Object({
  message: AltairContributionAndProofSchema,
  signature: SignatureSchema,
})

export const AltairSyncCommitteeSchema = t.Object({
  validators: t.Array(Uint64Schema, {
    description: 'all of the validator indices in the current sync committee',
  }),
  validator_aggregates: t.Array(t.Unknown()),
})

export const BellatrixBeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Unknown(),
    block_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: t.Array(RootSchema, {
      description: 'Variable length list, maximum 16777216 items',
    }),
    eth1_data: t.Unknown(),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: t.Array(Uint64Schema, {
      description: 'Validator balances in Gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: t.Array(t.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: t.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: t.Unknown(),
    current_epoch_participation: t.Unknown(),
    justification_bits: t.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: t.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: t.Unknown(),
    next_sync_committee: t.Unknown(),
    latest_execution_payload_header: t.Intersect(
      [t.Unknown(), t.Object({ transactions_root: RootSchema })],
      {
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayloadheader) object from the CL Bellatrix spec.',
      },
    ),
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconstate) object from the Eth2.0 Bellatrix spec.',
  },
)

export const BellatrixBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      body: t.Intersect([
        t.Object(
          {
            randao_reveal: SignatureSchema,
            eth1_data: t.Unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: t.Array(Phase0ProposerSlashingSchema),
            attester_slashings: t.Array(Phase0AttesterSlashingSchema),
            attestations: t.Array(Phase0AttestationSchema),
            deposits: t.Array(t.Unknown()),
            voluntary_exits: t.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: t.Unknown(),
          },
          {
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec.',
          },
        ),
        t.Object({
          execution_payload: t.Intersect([
            t.Object(
              {
                parent_hash: t.Unknown(),
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: t.Unknown(),
                prev_randao: t.Unknown(),
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: t.Unknown(),
                base_fee_per_gas: t.Unknown(),
                block_hash: t.Unknown(),
              },
              {
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayload) object from the CL Bellatrix spec.',
              },
            ),
            t.Object({ transactions: t.Unknown() }),
          ]),
        }),
      ]),
    }),
  ],
  {
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec.',
  },
)

export const BellatrixSignedBeaconBlockSchema = t.Object(
  { message: BellatrixBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec.',
  },
)

export const BellatrixBlindedBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      body: t.Intersect([t.Unknown(), t.Object({ execution_payload_header: t.Unknown() })], {
        description:
          'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec, which contains a transactions root rather than a full transactions list.',
      }),
    }),
  ],
  {
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export const BellatrixSignedBlindedBeaconBlockSchema = t.Object(
  { message: BellatrixBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export const ConsensusVersionSchema = t.UnionEnum(
  ['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'],
  { example: 'gloas', default: undefined },
)

export const SignedValidatorRegistrationSchema = t.Object(
  {
    message: t.Object(
      {
        fee_recipient: ExecutionAddressSchema,
        gas_limit: Uint64Schema,
        timestamp: Uint64Schema,
        pubkey: t.Unknown(),
      },
      { description: 'The `ValidatorRegistration` object from the Builder API specification.' },
    ),
    signature: SignatureSchema,
  },
  { description: 'The `SignedValidatorRegistration` object from the Builder API specification.' },
)

export const CapellaBeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Unknown(),
    block_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: t.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: t.Unknown(),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: t.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: t.Array(t.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: t.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: t.Unknown(),
    current_epoch_participation: t.Unknown(),
    justification_bits: t.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: t.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: t.Unknown(),
    next_sync_committee: t.Unknown(),
    latest_execution_payload_header: t.Intersect(
      [t.Unknown(), t.Object({ transactions_root: RootSchema, withdrawals_root: RootSchema })],
      {
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayloadheader) object from the CL Capella spec.',
      },
    ),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 16777216 items',
    }),
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconstate) object from the Eth2.0 Capella spec.',
  },
)

export const CapellaSignedBLSToExecutionChangeSchema = t.Object(
  {
    message: t.Object(
      {
        validator_index: Uint64Schema,
        from_bls_pubkey: t.Unknown(),
        to_execution_address: ExecutionAddressSchema,
      },
      {
        description:
          'The [`BLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#blstoexecutionchange) object from the CL spec.',
      },
    ),
    signature: SignatureSchema,
  },
  {
    description:
      'The [`SignedBLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#signedblstoexecutionchange) object from the CL spec.',
  },
)

export const CapellaWithdrawalSchema = t.Object({
  index: Uint64Schema,
  validator_index: Uint64Schema,
  address: ExecutionAddressSchema,
  amount: Uint64Schema,
})

export const CapellaBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      body: t.Intersect([
        t.Object(
          {
            randao_reveal: SignatureSchema,
            eth1_data: t.Unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: t.Array(Phase0ProposerSlashingSchema),
            attester_slashings: t.Array(Phase0AttesterSlashingSchema),
            attestations: t.Array(Phase0AttestationSchema),
            deposits: t.Array(t.Unknown()),
            voluntary_exits: t.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: t.Unknown(),
            bls_to_execution_changes: t.Array(CapellaSignedBLSToExecutionChangeSchema),
          },
          {
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec.',
          },
        ),
        t.Object({
          execution_payload: t.Intersect([
            t.Object(
              {
                parent_hash: t.Unknown(),
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: t.Unknown(),
                prev_randao: t.Unknown(),
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: t.Unknown(),
                base_fee_per_gas: t.Unknown(),
                block_hash: t.Unknown(),
              },
              {
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayload) object from the CL Capella spec.',
              },
            ),
            t.Object({
              transactions: t.Array(
                t.String({
                  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{0,2147483648}$)',
                  example:
                    '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
                  description: 'A transaction on the execution (Ethereum 1) network.',
                }),
                { maxItems: 1048576 },
              ),
              withdrawals: t.Array(CapellaWithdrawalSchema, { maxItems: 16 }),
            }),
          ]),
        }),
      ]),
    }),
  ],
  {
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec.',
  },
)

export const CapellaSignedBeaconBlockSchema = t.Object(
  { message: CapellaBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec.',
  },
)

export const CapellaBlindedBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      body: t.Intersect([t.Unknown(), t.Object({ execution_payload_header: t.Unknown() })], {
        description:
          'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec, which contains a transactions root rather than a full transactions list.',
      }),
    }),
  ],
  {
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export const CapellaSignedBlindedBeaconBlockSchema = t.Object(
  { message: CapellaBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export const CapellaLightClientBootstrapSchema = t.Object({
  header: t.Object({ beacon: t.Unknown(), execution: t.Unknown(), execution_branch: t.Unknown() }),
  current_sync_committee: t.Unknown(),
  current_sync_committee_branch: t.Unknown(),
})

export const CapellaLightClientUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  next_sync_committee: t.Unknown(),
  next_sync_committee_branch: t.Unknown(),
  finalized_header: t.Unknown(),
  finality_branch: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const CapellaLightClientFinalityUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  finalized_header: t.Unknown(),
  finality_branch: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const CapellaLightClientOptimisticUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const DenebBeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Unknown(),
    block_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: t.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: t.Unknown(),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: t.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: t.Array(t.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: t.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: t.Unknown(),
    current_epoch_participation: t.Unknown(),
    justification_bits: t.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: t.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: t.Unknown(),
    next_sync_committee: t.Unknown(),
    latest_execution_payload_header: t.Unknown(),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 16777216 items',
    }),
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/deneb/beacon-chain.md#beaconstate) object from the Eth2.0 Deneb spec.',
  },
)

export const DenebBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({ body: t.Intersect([t.Unknown(), t.Object({ execution_payload: t.Unknown() })]) }),
  ],
  {
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec.',
  },
)

export const BlobSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{262144}$)',
  description:
    'A blob is `FIELD_ELEMENTS_PER_BLOB * size_of(BLSFieldElement) = 4096 * 32 = 131072` bytes (`DATA`) representing a Blob as defined in Deneb',
})

export const BlobsSchema = t.Array(BlobSchema, { minItems: 0, maxItems: 4096 })

export const DenebBlockContentsSchema = t.Object(
  { block: DenebBeaconBlockSchema, kzg_proofs: t.Unknown(), blobs: BlobsSchema },
  { description: 'The required object for block production according to the Deneb CL spec.' },
)

export const DenebSignedBeaconBlockSchema = t.Object(
  { message: DenebBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec.',
  },
)

export const DenebSignedBlockContentsSchema = t.Object(
  { signed_block: DenebSignedBeaconBlockSchema, kzg_proofs: t.Unknown(), blobs: BlobsSchema },
  {
    description:
      'The required signed components of block production according to the Deneb CL spec.',
  },
)

export const DenebBlindedBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      body: t.Intersect(
        [
          t.Object(
            {
              randao_reveal: t.Intersect([SignatureSchema, t.Unknown()]),
              eth1_data: t.Unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: t.Array(Phase0ProposerSlashingSchema),
              attester_slashings: t.Array(Phase0AttesterSlashingSchema),
              attestations: t.Array(Phase0AttestationSchema),
              deposits: t.Array(t.Unknown()),
              voluntary_exits: t.Array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: t.Unknown(),
              bls_to_execution_changes: t.Array(CapellaSignedBLSToExecutionChangeSchema),
              blob_kzg_commitments: t.Array(t.Unknown()),
            },
            {
              description:
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec.',
            },
          ),
          t.Object({ execution_payload_header: t.Unknown() }),
        ],
        {
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec, which contains a transactions root rather than a full transactions list.',
        },
      ),
    }),
  ],
  {
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export const DenebSignedBlindedBeaconBlockSchema = t.Object(
  { message: DenebBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export const DenebLightClientBootstrapSchema = t.Object({
  header: t.Unknown(),
  current_sync_committee: t.Unknown(),
  current_sync_committee_branch: t.Array(RootSchema, { minItems: 5, maxItems: 5 }),
})

export const DenebLightClientUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  next_sync_committee: t.Unknown(),
  next_sync_committee_branch: t.Array(RootSchema, { minItems: 5, maxItems: 5 }),
  finalized_header: t.Unknown(),
  finality_branch: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const DenebLightClientFinalityUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  finalized_header: t.Unknown(),
  finality_branch: t.Array(RootSchema, { minItems: 6, maxItems: 6 }),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const DenebLightClientOptimisticUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const VersionedHashSchema = t.String({
  pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
  example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
  description: 'A versioned hash used to identify a Blob.',
})

export const ElectraPendingDepositSchema = t.Object(
  {
    pubkey: t.Unknown(),
    withdrawal_credentials: RootSchema,
    amount: Uint64Schema,
    signature: SignatureSchema,
    slot: Uint64Schema,
  },
  {
    description:
      'The [`PendingDeposit`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingdeposit) object from the CL Electra spec.',
  },
)

export const ElectraPendingDepositsSchema = t.Array(ElectraPendingDepositSchema, {
  maxItems: 134217728,
  description: 'List of pending deposits.',
})

export const ElectraPendingPartialWithdrawalSchema = t.Object(
  { validator_index: Uint64Schema, amount: Uint64Schema, withdrawable_epoch: Uint64Schema },
  {
    description:
      'The [`PendingPartialWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingpartialwithdrawal) object from the CL Electra spec.',
  },
)

export const ElectraPendingPartialWithdrawalsSchema = t.Array(
  ElectraPendingPartialWithdrawalSchema,
  { maxItems: 134217728, description: 'List of pending partial withdrawals.' },
)

export const ElectraPendingConsolidationSchema = t.Object(
  { source_index: Uint64Schema, target_index: Uint64Schema },
  {
    description:
      'The [`PendingConsolidation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingconsolidation) object from the CL Electra spec.',
  },
)

export const ElectraPendingConsolidationsSchema = t.Array(ElectraPendingConsolidationSchema, {
  maxItems: 262144,
  description: 'List of pending consolidations.',
})

export const ElectraBeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Unknown(),
    block_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: t.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: t.Unknown(),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: t.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: t.Array(t.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: t.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: t.Unknown(),
    current_epoch_participation: t.Unknown(),
    justification_bits: t.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: t.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: t.Unknown(),
    next_sync_committee: t.Unknown(),
    latest_execution_payload_header: t.Unknown(),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: t.Array(t.Unknown(), {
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
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconstate) object from the CL Electra spec.',
  },
)

export const ElectraBlockContentsSchema = t.Object(
  { block: t.Unknown(), kzg_proofs: t.Unknown(), blobs: BlobsSchema },
  { description: 'The required object for block production according to the Electra CL spec.' },
)

export const ElectraSignedBeaconBlockSchema = t.Object(
  { message: t.Unknown(), signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec.',
  },
)

export const ElectraSignedBlockContentsSchema = t.Object(
  {
    signed_block: ElectraSignedBeaconBlockSchema,
    kzg_proofs: t.Array(t.Unknown(), { minItems: 0, maxItems: 4096 }),
    blobs: BlobsSchema,
  },
  {
    description:
      'The required signed components of block production according to the Electra CL spec.',
  },
)

export const ElectraAttesterSlashingSchema = t.Object(
  {
    attestation_1: t.Object(
      {
        attesting_indices: t.Array(Uint64Schema, {
          maxItems: 131072,
          description: 'Attesting validator indices',
        }),
        data: Phase0AttestationDataSchema,
        signature: SignatureSchema,
      },
      {
        description:
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#indexedattestation) object from the CL spec.',
      },
    ),
    attestation_2: t.Unknown(),
  },
  {
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
  },
)

export const ElectraAttestationSchema = t.Object(
  {
    aggregation_bits: t.Unknown(),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema,
    committee_bits: t.Unknown(),
  },
  {
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attestation) object from the CL spec.',
  },
)

export const ElectraBlindedBeaconBlockSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      body: t.Intersect(
        [
          t.Object(
            {
              randao_reveal: t.Intersect([SignatureSchema, t.Unknown()]),
              eth1_data: t.Unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: t.Array(Phase0ProposerSlashingSchema),
              attester_slashings: t.Array(ElectraAttesterSlashingSchema),
              attestations: t.Array(ElectraAttestationSchema),
              deposits: t.Array(t.Unknown()),
              voluntary_exits: t.Array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: t.Unknown(),
              bls_to_execution_changes: t.Array(CapellaSignedBLSToExecutionChangeSchema),
              blob_kzg_commitments: t.Array(t.Unknown()),
            },
            {
              description:
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec.',
            },
          ),
          t.Object({
            execution_payload_header: t.Unknown(),
            execution_requests: t.Object(
              {
                deposits: t.Array(t.Unknown(), {
                  maxItems: 8192,
                  description: 'List of deposit requests.',
                }),
                withdrawals: t.Array(t.Unknown(), {
                  maxItems: 16,
                  description: 'List of withdrawal requests.',
                }),
                consolidations: t.Array(t.Unknown(), {
                  maxItems: 2,
                  description: 'List of consolidation requests.',
                }),
              },
              {
                description:
                  'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#executionrequests) object from the CL Electra spec.',
              },
            ),
          }),
        ],
        {
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec, which contains a transactions root rather than a full transactions list.',
        },
      ),
    }),
  ],
  {
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export const ElectraSignedBlindedBeaconBlockSchema = t.Object(
  { message: ElectraBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export const ElectraSingleAttestationSchema = t.Object(
  {
    committee_index: Uint64Schema,
    attester_index: Uint64Schema,
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema,
  },
  {
    description:
      'The [`SingleAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#singleattestation) object from the CL spec.',
  },
)

export const ElectraSignedAggregateAndProofSchema = t.Object(
  {
    message: t.Intersect([
      t.Object(
        { aggregator_index: Uint64Schema, aggregate: ElectraAttestationSchema },
        {
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#aggregateandproof) without selection_proof',
        },
      ),
      t.Object({ selection_proof: SignatureSchema }),
    ]),
    signature: SignatureSchema,
  },
  {
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#signedaggregateandproof) object',
  },
)

export const ElectraLightClientBootstrapSchema = t.Object({
  header: t.Object({
    beacon: t.Unknown(),
    execution: t.Unknown(),
    execution_branch: t.Array(RootSchema, { minItems: 4, maxItems: 4 }),
  }),
  current_sync_committee: t.Unknown(),
  current_sync_committee_branch: t.Array(RootSchema, { minItems: 6, maxItems: 6 }),
})

export const ElectraLightClientUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  next_sync_committee: t.Unknown(),
  next_sync_committee_branch: t.Array(RootSchema, { minItems: 6, maxItems: 6 }),
  finalized_header: t.Unknown(),
  finality_branch: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const ElectraLightClientFinalityUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  finalized_header: t.Unknown(),
  finality_branch: t.Array(RootSchema, { minItems: 7, maxItems: 7 }),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const ElectraLightClientOptimisticUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const FuluBeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Unknown(),
    block_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: t.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: t.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: t.Unknown(),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: t.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: t.Array(t.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: t.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: t.Unknown(),
    current_epoch_participation: t.Array(t.Unknown(), { maxItems: 1099511627776 }),
    justification_bits: t.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: t.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: t.Unknown(),
    next_sync_committee: t.Unknown(),
    latest_execution_payload_header: t.Intersect(
      [
        t.Object(
          {
            parent_hash: t.Unknown(),
            fee_recipient: ExecutionAddressSchema,
            state_root: RootSchema,
            receipts_root: RootSchema,
            logs_bloom: t.Unknown(),
            prev_randao: t.Unknown(),
            block_number: Uint64Schema,
            gas_limit: Uint64Schema,
            gas_used: Uint64Schema,
            timestamp: Uint64Schema,
            extra_data: t.Unknown(),
            base_fee_per_gas: t.Unknown(),
            blob_gas_used: Uint64Schema,
            excess_blob_gas: Uint64Schema,
            block_hash: t.Unknown(),
          },
          {
            description:
              'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayload) object from the CL Deneb spec.',
          },
        ),
        t.Object({ transactions_root: RootSchema, withdrawals_root: RootSchema }),
      ],
      {
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayloadheader) object from the CL Deneb spec.',
      },
    ),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: t.Array(t.Unknown(), {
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
    proposer_lookahead: t.Array(Uint64Schema, { minItems: 64, maxItems: 64 }),
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/beacon-chain.md#beaconstate) object from the CL Fulu spec.',
  },
)

export const GloasPendingDepositsSchema = t.Array(ElectraPendingDepositSchema, {
  description: 'Progressive list of pending deposits.',
})

export const GloasPendingPartialWithdrawalsSchema = t.Array(ElectraPendingPartialWithdrawalSchema, {
  description: 'Progressive list of pending partial withdrawals.',
})

export const GloasPendingConsolidationsSchema = t.Array(ElectraPendingConsolidationSchema, {
  description: 'Progressive list of pending consolidations.',
})

export const GloasBuilderPendingWithdrawalSchema = t.Object(
  { fee_recipient: ExecutionAddressSchema, amount: Uint64Schema, builder_index: Uint64Schema },
  {
    description:
      'The [`BuilderPendingWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingwithdrawal) object from the CL Gloas spec.',
  },
)

export const GloasBuilderPendingPaymentSchema = t.Object(
  {
    weight: Uint64Schema,
    withdrawal: GloasBuilderPendingWithdrawalSchema,
    proposer_index: Uint64Schema,
  },
  {
    description:
      'The [`BuilderPendingPayment`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingpayment) object from the CL Gloas spec.',
  },
)

export const GloasBuilderPendingPaymentsSchema = t.Array(GloasBuilderPendingPaymentSchema, {
  minItems: 64,
  maxItems: 64,
  description: 'Fixed vector of pending builder payments covering two epochs.',
})

export const GloasBuilderPendingWithdrawalsSchema = t.Array(GloasBuilderPendingWithdrawalSchema, {
  description: 'Progressive list of pending builder withdrawals.',
})

export const GloasExecutionPayloadBidSchema = t.Object(
  {
    parent_block_hash: t.Unknown(),
    parent_block_root: RootSchema,
    block_hash: t.Unknown(),
    prev_randao: t.Unknown(),
    fee_recipient: ExecutionAddressSchema,
    gas_limit: Uint64Schema,
    builder_index: Uint64Schema,
    slot: Uint64Schema,
    value: Uint64Schema,
    execution_payment: Uint64Schema,
    blob_kzg_commitments: t.Array(t.Unknown(), { maxItems: 4096 }),
    execution_requests_root: RootSchema,
  },
  {
    description:
      'The [`ExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadbid) object from the CL Gloas spec.',
  },
)

export const GloasPayloadTimelinessCommitteeSchema = t.Array(Uint64Schema, {
  minItems: 512,
  maxItems: 512,
  description:
    'The [`PayloadTimelinessCommittee`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-payloadtimelinesscommittee) vector from the CL Gloas spec. Validator indices are in committee order and may contain duplicates.',
})

export const GloasBeaconStateSchema = t.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: t.Intersect([t.Unknown(), t.Object({ body_root: RootSchema })], {
      description:
        'The [`BeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockheader) object from the CL spec.',
    }),
    block_roots: t.Array(RootSchema, {
      minItems: 8192,
      maxItems: 8192,
      description: 'Fixed vector of 8192 roots.',
    }),
    state_roots: t.Array(RootSchema, {
      minItems: 8192,
      maxItems: 8192,
      description: 'Fixed vector of 8192 roots.',
    }),
    historical_roots: t.Array(RootSchema, {
      maxItems: 16777216,
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by `historical_summaries`.',
    }),
    eth1_data: t.Object(
      { deposit_root: RootSchema, deposit_count: Uint64Schema, block_hash: t.Unknown() },
      {
        description:
          'The [`Eth1Data`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#eth1data) object from the CL spec.',
      },
    ),
    eth1_data_votes: t.Array(t.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: t.Array(t.Unknown(), { description: 'Progressive list of validators.' }),
    balances: t.Array(Uint64Schema, {
      description: 'Progressive list of validator balances in gwei.',
    }),
    randao_mixes: t.Array(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
        example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
      }),
      { minItems: 65536, maxItems: 65536, description: 'Fixed vector of 65536 roots.' },
    ),
    slashings: t.Array(Uint64Schema, {
      minItems: 8192,
      maxItems: 8192,
      description: 'Fixed vector of 8192 per-epoch slashed effective balance totals.',
    }),
    previous_epoch_participation: t.Array(t.Unknown(), {
      description: 'Progressive list of validator participation flags for the previous epoch.',
    }),
    current_epoch_participation: t.Array(
      t.String({
        pattern: '^([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5])$',
        example: '0',
        description: 'Unsigned 8 bit integer, max value 255',
      }),
      { description: 'Progressive list of validator participation flags for the current epoch.' },
    ),
    justification_bits: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{2,}$)',
      example: '0x01',
      description: 'Bit set for every recent justified epoch.',
    }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: t.Array(Uint64Schema, {
      description: 'Progressive list of per-validator inactivity scores.',
    }),
    current_sync_committee: t.Unknown(),
    next_sync_committee: t.Object({
      pubkeys: t.Array(t.Unknown(), { minItems: 512, maxItems: 512 }),
      aggregate_pubkey: t.Unknown(),
    }),
    latest_block_hash: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{64}$)',
      example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
    }),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: t.Array(
      t.Object(
        { block_summary_root: RootSchema, state_summary_root: RootSchema },
        {
          description:
            'The [`HistoricalSummary`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#historicalsummary) object from the CL Capella spec.',
        },
      ),
      { maxItems: 16777216, description: 'Variable length list, maximum 16777216 items.' },
    ),
    deposit_requests_start_index: Uint64Schema,
    deposit_balance_to_consume: Uint64Schema,
    exit_balance_to_consume: Uint64Schema,
    earliest_exit_epoch: Uint64Schema,
    consolidation_balance_to_consume: Uint64Schema,
    earliest_consolidation_epoch: Uint64Schema,
    pending_deposits: GloasPendingDepositsSchema,
    pending_partial_withdrawals: GloasPendingPartialWithdrawalsSchema,
    pending_consolidations: GloasPendingConsolidationsSchema,
    proposer_lookahead: t.Array(Uint64Schema, {
      minItems: 64,
      maxItems: 64,
      description: 'Fixed vector of proposer indices for the current and next epoch.',
    }),
    builders: t.Array(GloasBuilderSchema, { description: 'Progressive list of builders.' }),
    next_withdrawal_builder_index: Uint64Schema,
    execution_payload_availability: t.Unknown(),
    builder_pending_payments: GloasBuilderPendingPaymentsSchema,
    builder_pending_withdrawals: GloasBuilderPendingWithdrawalsSchema,
    latest_execution_payload_bid: GloasExecutionPayloadBidSchema,
    payload_expected_withdrawals: t.Array(CapellaWithdrawalSchema, {
      maxItems: 16,
      description: 'Progressive list of withdrawals expected in the next execution payload.',
    }),
    ptc_window: t.Array(GloasPayloadTimelinessCommitteeSchema, {
      minItems: 96,
      maxItems: 96,
      description: 'Fixed vector of 96 payload-timeliness committees.',
    }),
  },
  {
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconstate) object from the CL Gloas spec.',
  },
)

export const GloasLightClientBootstrapSchema = t.Object({
  header: t.Object(
    {
      beacon: t.Unknown(),
      execution_block_hash: t.Unknown(),
      execution_branch: t.Array(RootSchema, {
        minItems: 11,
        maxItems: 11,
        description:
          'Merkle proof consisting of [`floorlog2(EXECUTION_BLOCK_HASH_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
      }),
    },
    {
      description:
        'The [`LightClientHeader`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#modified-lightclientheader) object from the CL Gloas spec.',
    },
  ),
  current_sync_committee: t.Unknown(),
  current_sync_committee_branch: t.Array(RootSchema, {
    minItems: 11,
    maxItems: 11,
    description:
      'Merkle proof consisting of [`floorlog2(CURRENT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
  }),
})

export const GloasLightClientUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  next_sync_committee: t.Unknown(),
  next_sync_committee_branch: t.Array(RootSchema, {
    minItems: 11,
    maxItems: 11,
    description:
      'Merkle proof consisting of [`floorlog2(NEXT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
  }),
  finalized_header: t.Unknown(),
  finality_branch: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const GloasLightClientFinalityUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  finalized_header: t.Unknown(),
  finality_branch: t.Array(RootSchema, {
    minItems: 9,
    maxItems: 9,
    description:
      'Merkle proof consisting of [`floorlog2(FINALIZED_ROOT_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
  }),
  sync_aggregate: t.Object(
    { sync_committee_bits: t.Unknown(), sync_committee_signature: SignatureSchema },
    {
      description:
        'The [`SyncAggregate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#syncaggregate) object from the CL Altair spec.',
    },
  ),
  signature_slot: Uint64Schema,
})

export const GloasLightClientOptimisticUpdateSchema = t.Object({
  attested_header: t.Unknown(),
  sync_aggregate: t.Unknown(),
  signature_slot: Uint64Schema,
})

export const GloasAttesterSlashingSchema = t.Object(
  {
    attestation_1: t.Object(
      {
        attesting_indices: t.Array(Uint64Schema, {
          maxItems: 131072,
          description: 'Progressive list of attesting validator indices.',
        }),
        data: Phase0AttestationDataSchema,
        signature: SignatureSchema,
      },
      {
        description:
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#indexedattestation) object from the CL Gloas spec.',
      },
    ),
    attestation_2: t.Unknown(),
  },
  {
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
  },
)

export const GloasAttestationSchema = t.Object(
  {
    aggregation_bits: t.Unknown(),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema,
    committee_bits: t.Unknown(),
  },
  {
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#attestation) object from the CL Gloas spec.',
  },
)

export const GloasSignedExecutionPayloadBidSchema = t.Object(
  { message: GloasExecutionPayloadBidSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadbid) object from the CL Gloas spec.',
  },
)

export const GloasPayloadAttestationDataSchema = t.Object(
  {
    beacon_block_root: RootSchema,
    slot: Uint64Schema,
    payload_present: t.Boolean({
      description:
        'True if a `SignedExecutionPayloadEnvelope` has been seen referencing this block',
    }),
    blob_data_available: t.Boolean({
      description: 'True if blob data is available for this block',
    }),
  },
  {
    description:
      'The [`PayloadAttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationdata) object from the CL Gloas spec.',
  },
)

export const GloasPayloadAttestationSchema = t.Object(
  {
    aggregation_bits: t.Unknown(),
    data: GloasPayloadAttestationDataSchema,
    signature: SignatureSchema,
  },
  {
    description:
      'The [`PayloadAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestation) object from the CL Gloas spec.',
  },
)

export const GloasBeaconBlockSchema = t.Intersect(
  [
    t.Object({
      slot: Uint64Schema,
      proposer_index: Uint64Schema,
      parent_root: RootSchema,
      state_root: RootSchema,
    }),
    t.Object({
      body: t.Object(
        {
          randao_reveal: SignatureSchema,
          eth1_data: t.Unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: t.Array(Phase0ProposerSlashingSchema, { maxItems: 16 }),
          attester_slashings: t.Array(GloasAttesterSlashingSchema, { maxItems: 1 }),
          attestations: t.Array(GloasAttestationSchema, { maxItems: 8 }),
          deposits: t.Array(
            t.Object(
              {
                proof: t.Array(RootSchema, {
                  minItems: 33,
                  maxItems: 33,
                  description: 'Branch in the deposit tree.',
                }),
                data: t.Object(
                  {
                    pubkey: t.Unknown(),
                    withdrawal_credentials: RootSchema,
                    amount: Uint64Schema,
                    signature: SignatureSchema,
                  },
                  {
                    description:
                      'The [`DepositData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#depositdata) object from the CL spec.',
                  },
                ),
              },
              {
                description:
                  'The [`Deposit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#deposit) object from the CL spec.',
              },
            ),
            {
              maxItems: 0,
              description:
                'Legacy deposits have been disabled since Fulu. This list must be empty.',
            },
          ),
          voluntary_exits: t.Array(Phase0SignedVoluntaryExitSchema, { maxItems: 16 }),
          sync_aggregate: t.Unknown(),
          bls_to_execution_changes: t.Array(CapellaSignedBLSToExecutionChangeSchema, {
            maxItems: 16,
          }),
          signed_execution_payload_bid: GloasSignedExecutionPayloadBidSchema,
          payload_attestations: t.Array(GloasPayloadAttestationSchema, {
            maxItems: 4,
            description: 'Payload attestations for the parent beacon block.',
          }),
          parent_execution_requests: t.Unknown(),
        },
        {
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconblockbody) object from the CL Gloas spec.',
        },
      ),
    }),
  ],
  {
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#beaconblock) object from the CL Gloas spec.',
  },
)

export const GloasSignedBeaconBlockSchema = t.Object(
  { message: GloasBeaconBlockSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Gloas spec.',
  },
)

export const GloasExecutionPayloadSchema = t.Object(
  {
    parent_hash: t.Unknown(),
    fee_recipient: ExecutionAddressSchema,
    state_root: t.Unknown(),
    receipts_root: t.Unknown(),
    logs_bloom: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{512}$)',
      example:
        '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
    }),
    prev_randao: t.Unknown(),
    block_number: Uint64Schema,
    gas_limit: Uint64Schema,
    gas_used: Uint64Schema,
    timestamp: Uint64Schema,
    extra_data: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{0,64}$)',
      example: '0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2',
      description: 'Extra data on the execution (Ethereum 1) network.',
    }),
    base_fee_per_gas: t.Unknown(),
    block_hash: t.Unknown(),
    transactions: t.Array(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x([a-fA-F0-9]{2})*$)',
        example:
          '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
        description: 'A transaction encoded as a `ProgressiveByteList`.',
      }),
      { maxItems: 1048576, description: 'Progressive list of transactions.' },
    ),
    withdrawals: t.Array(CapellaWithdrawalSchema, {
      maxItems: 16,
      description: 'Progressive list of withdrawals.',
    }),
    blob_gas_used: Uint64Schema,
    excess_blob_gas: Uint64Schema,
    block_access_list: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x([a-fA-F0-9]{2})*$)',
      example: '0xe5e494abcf8e0d4e9587369b2301d0790347320302cc09c0c0cac90187b1a2bc2ec50000c0c0',
      description:
        'RLP encoded `BlockAccessList` represented as a `ProgressiveByteList`, as defined in [EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)',
    }),
    slot_number: Uint64Schema,
  },
  {
    description:
      'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayload) object from the CL Gloas spec.',
  },
)

export const GloasExecutionPayloadEnvelopeSchema = t.Object(
  {
    payload: GloasExecutionPayloadSchema,
    execution_requests: t.Object(
      {
        deposits: t.Array(
          t.Object(
            {
              pubkey: t.Unknown(),
              withdrawal_credentials: RootSchema,
              amount: Uint64Schema,
              signature: SignatureSchema,
              index: Uint64Schema,
            },
            {
              description:
                'The [`DepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#depositrequest) object from the CL Electra spec.',
            },
          ),
          { description: 'Progressive list of deposit requests.' },
        ),
        withdrawals: t.Array(
          t.Object(
            {
              source_address: ExecutionAddressSchema,
              validator_pubkey: t.Unknown(),
              amount: Uint64Schema,
            },
            {
              description:
                'The [`WithdrawalRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#withdrawalrequest) object from the CL Electra spec.',
            },
          ),
          { maxItems: 16, description: 'Progressive list of withdrawal requests.' },
        ),
        consolidations: t.Array(
          t.Object(
            {
              source_address: ExecutionAddressSchema,
              source_pubkey: t.Unknown(),
              target_pubkey: t.Unknown(),
            },
            {
              description:
                'The [`ConsolidationRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#consolidationrequest) object from the CL Electra spec.',
            },
          ),
          { maxItems: 2, description: 'Progressive list of consolidation requests.' },
        ),
        builder_deposits: t.Array(
          t.Object(
            {
              pubkey: t.Unknown(),
              withdrawal_credentials: t.Unknown(),
              amount: Uint64Schema,
              signature: SignatureSchema,
            },
            {
              description:
                'The [`BuilderDepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderdepositrequest) object from the CL Gloas spec.',
            },
          ),
          { maxItems: 64, description: 'Progressive list of builder deposit requests.' },
        ),
        builder_exits: t.Array(
          t.Object(
            { source_address: ExecutionAddressSchema, pubkey: t.Unknown() },
            {
              description:
                'The [`BuilderExitRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderexitrequest) object from the CL Gloas spec.',
            },
          ),
          { maxItems: 16, description: 'Progressive list of builder exit requests.' },
        ),
      },
      {
        description:
          'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionrequests) object from the CL Gloas spec.',
      },
    ),
    builder_index: Uint64Schema,
    beacon_block_root: RootSchema,
    parent_beacon_block_root: RootSchema,
  },
  {
    description:
      'The [`ExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadenvelope) object from the CL Gloas spec.',
  },
)

export const GloasBlockContentsSchema = t.Object(
  {
    block: GloasBeaconBlockSchema,
    execution_payload_envelope: GloasExecutionPayloadEnvelopeSchema,
    kzg_proofs: t.Unknown(),
    blobs: BlobsSchema,
  },
  {
    description:
      'Block contents for self-building, including the execution payload envelope\nand blobs. This enables stateless failover to another beacon node for publishing,\nas all required data is returned in a single response.\n',
  },
)

export const GloasSignedExecutionPayloadEnvelopeSchema = t.Object(
  { message: GloasExecutionPayloadEnvelopeSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadenvelope) object from the CL Gloas spec.',
  },
)

export const GloasSignedExecutionPayloadEnvelopeContentsSchema = t.Object(
  {
    signed_execution_payload_envelope: GloasSignedExecutionPayloadEnvelopeSchema,
    kzg_proofs: t.Array(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{96}$)',
        description:
          'A G1 curve point. Used for verifying that the `KZGCommitment` for a given `Blob` is correct.',
      }),
      { minItems: 0, maxItems: 524288 },
    ),
    blobs: BlobsSchema,
  },
  {
    description:
      'Signed execution payload envelope bundled with blobs and KZG proofs for stateless\npublishing. Used when the validator client publishes to a beacon node that does not\nhave the blobs cached (e.g. multi-BN setups, distributed validators, failover).\n',
  },
)

export const GloasPayloadAttestationMessageSchema = t.Object(
  {
    validator_index: Uint64Schema,
    data: GloasPayloadAttestationDataSchema,
    signature: SignatureSchema,
  },
  {
    description:
      'The [`PayloadAttestationMessage`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationmessage) object from the CL Gloas spec.',
  },
)

export const GloasSignedAggregateAndProofSchema = t.Object(
  {
    message: t.Intersect([
      t.Object(
        { aggregator_index: Uint64Schema, aggregate: GloasAttestationSchema },
        {
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#aggregateandproof) without selection_proof',
        },
      ),
      t.Object({ selection_proof: SignatureSchema }),
    ]),
    signature: SignatureSchema,
  },
  {
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#signedaggregateandproof) object',
  },
)

export const GloasProposerPreferencesSchema = t.Object(
  {
    dependent_root: RootSchema,
    proposal_slot: Uint64Schema,
    validator_index: Uint64Schema,
    fee_recipient: ExecutionAddressSchema,
    target_gas_limit: Uint64Schema,
  },
  {
    description:
      'The [`ProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-proposerpreferences) object from the CL Gloas spec.',
  },
)

export const GloasSignedProposerPreferencesSchema = t.Object(
  { message: GloasProposerPreferencesSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-signedproposerpreferences) object from the CL Gloas spec.',
  },
)

export const FuluBlockContentsSchema = t.Object(
  {
    block: t.Intersect(
      [
        t.Unknown(),
        t.Object({
          body: t.Intersect([
            t.Unknown(),
            t.Object({
              execution_payload: t.Intersect([
                t.Unknown(),
                t.Object({ transactions: t.Unknown(), withdrawals: t.Unknown() }),
              ]),
              execution_requests: t.Unknown(),
            }),
          ]),
        }),
      ],
      {
        description:
          'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec.',
      },
    ),
    kzg_proofs: t.Unknown(),
    blobs: BlobsSchema,
  },
  { description: 'The required object for block production according to the Fulu CL spec.' },
)

export const FuluSignedBlockContentsSchema = t.Object(
  { signed_block: ElectraSignedBeaconBlockSchema, kzg_proofs: t.Unknown(), blobs: BlobsSchema },
  {
    description:
      'The required signed components of block production according to the Fulu CL spec.',
  },
)

export const FuluDataColumnSidecarsSchema = t.Array(
  t.Object(
    {
      index: Uint64Schema,
      column: t.Array(t.Unknown(), { minItems: 0, maxItems: 4096 }),
      kzg_commitments: t.Array(
        t.String({
          pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{96}$)',
          example:
            '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
          description:
            'A G1 curve point. Same as BLS standard "is valid pubkey" check but also allows `0x00..00` for point-at-infinity',
        }),
        { minItems: 0, maxItems: 4096 },
      ),
      kzg_proofs: t.Array(t.Unknown(), { minItems: 0, maxItems: 4096 }),
      signed_block_header: Phase0SignedBeaconBlockHeaderSchema,
      kzg_commitments_inclusion_proof: t.Array(t.Unknown(), { minItems: 4, maxItems: 4 }),
    },
    {
      description:
        'A [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/das-core.md#datacolumnsidecar) as defined in the Fulu consensus spec.',
    },
  ),
  { minItems: 0, maxItems: 128 },
)

export const GloasDataColumnSidecarsSchema = t.Array(
  t.Object(
    {
      index: Uint64Schema,
      column: t.Array(
        t.String({
          pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{4096}$)',
          description:
            'A data column is `FIELD_ELEMENTS_PER_CELL * size_of(BLSFieldElement) = 64 * 32 = 2048` bytes (`DATA`) representing a Cell as defined in Fulu',
        }),
        { maxItems: 4096, description: 'Progressive list of cells.' },
      ),
      kzg_proofs: t.Array(t.Unknown(), {
        maxItems: 4096,
        description: 'Progressive list of KZG proofs.',
      }),
      slot: Uint64Schema,
      beacon_block_root: RootSchema,
    },
    {
      description:
        'The [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#modified-datacolumnsidecar) object from the CL Gloas spec.',
    },
  ),
  { minItems: 0, maxItems: 128 },
)

export const GloasBuilderRequestAuthSchema = t.Object(
  {
    data: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x(?:[a-fA-F0-9]{2}){1,4096}$)',
      example: '0x1234567890abcdef',
      description:
        "Opaque authentication data unique to the builder, agreed upon out of band. The meaning of\nthe up to `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes is left to the two parties; the builder checks the\nexact bytes when it verifies. When no value has been agreed out of band, implementations\nSHOULD default to the builder's hostname derived from its URL, see\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data),\nso proposers with no prior relationship can construct an identical `data`\ndeterministically. A zero-length `data` is invalid.\n",
    }),
    slot: t.Intersect([Uint64Schema, t.Unknown()]),
  },
  {
    description:
      'The [`BuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#builderrequestauth) object from the Builder API Gloas spec.',
  },
)

export const GloasSignedBuilderRequestAuthSchema = t.Object(
  { message: GloasBuilderRequestAuthSchema, signature: SignatureSchema },
  {
    description:
      'The [`SignedBuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#signedbuilderrequestauth) object from the Builder API Gloas spec.',
  },
)

export const GloasBuilderEntrySchema = t.Object(
  {
    url: t.String({
      format: 'uri',
      maxLength: 2048,
      example: 'https://builder.example.com',
      description: "Where this entry's bid request is sent.",
    }),
    auth: t.Intersect([GloasSignedBuilderRequestAuthSchema, t.Unknown()]),
    builder_pubkeys: t.Array(t.Intersect([t.Unknown(), t.Unknown()]), {
      maxItems: 64,
      description:
        'The builder BLS public keys this entry accepts bids from. Empty accepts any builder; otherwise a bid not signed by one of them MUST NOT be accepted.',
    }),
    max_execution_payment: t.Intersect([Uint64Schema, t.Unknown()]),
    min_bid: t.Intersect([Uint64Schema, t.Unknown()]),
    builder_boost_factor: t.Intersect([Uint64Schema, t.Unknown()]),
  },
  {
    description:
      "A per-builder input the validator client supplies on a block-production request.\n\nEach entry is a bid request sent to its `url`, authenticated by its `auth`, which the\nbuilder requires on every request. No two entries may share both their `url` and their\n`auth`'s `data`, and one request is made per entry, so several MAY share a `url` with\ndifferent `data`.\n\n`auth` is the `SignedBuilderRequestAuth` object from the Builder API Gloas spec.\n\nA `BuilderEntry` never reaches a builder, so it has no Builder API definition. Its SSZ\ncontainer and constants are:\n\n    MAX_BUILDER_ENTRIES = 64\n    MAX_BUILDER_URL_SIZE = 2048\n    MAX_BUILDER_PUBKEYS = 64\n\n    class BuilderEntry(Container):\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        builder_pubkeys: List[BLSPubkey, MAX_BUILDER_PUBKEYS]\n        max_execution_payment: Gwei\n        min_bid: Gwei\n        builder_boost_factor: uint64\n\nIn either encoding, a zero-length `url` is invalid.\n",
  },
)

export const GloasBuilderConfigSchema = t.Object(
  {
    min_bid: t.Intersect([Uint64Schema, t.Unknown()]),
    builder_boost_factor: t.Intersect([Uint64Schema, t.Unknown()]),
    builders: t.Array(GloasBuilderEntrySchema, {
      maxItems: 64,
      description:
        'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
    }),
  },
  {
    description:
      'The resolved per-key builder config the validator client sends on a block-production request.\nEntries arrive fully resolved, so a requested bid is governed by its own `BuilderEntry`; the\ntop-level `min_bid` and `builder_boost_factor` apply to bids received over p2p.\n\nIts SSZ container is:\n\n    class BuilderConfig(Container):\n        min_bid: Gwei\n        builder_boost_factor: uint64\n        builders: List[BuilderEntry, MAX_BUILDER_ENTRIES]\n',
  },
)

export const GloasBuilderPreferencesEntrySchema = t.Object(
  {
    proposer_pubkey: t.String({
      pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{96}$)',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._",
    }),
    url: t.String({
      format: 'uri',
      maxLength: 2048,
      example: 'https://builder.example.com',
      description:
        "The URL this entry's preferences are submitted to. Multiple entries MAY share a `url`; the beacon node makes one submission per entry.",
    }),
    auth: GloasSignedBuilderRequestAuthSchema,
    max_execution_payment: t.Intersect([Uint64Schema, t.Unknown()]),
  },
  {
    description:
      "A per-builder preference the validator client asks the beacon node to submit ahead of the bid\nrequest, one entry per builder per proposer. A single submission batches these across the\nvalidator client's proposers, so each entry names the proposer it belongs to in\n`proposer_pubkey`. It is a dedicated type, distinct from the block-production `BuilderEntry`.\n\nThe entry pairs the beacon node's routing with the payload the builder receives, so like\n`BuilderEntry` it has no Builder API definition. Its SSZ container uses that type's constants\nand the `SignedBuilderRequestAuth` object from the Builder API Gloas spec:\n\n    class BuilderPreferencesEntry(Container):\n        proposer_pubkey: BLSPubkey  # the proposer these preferences belong to\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        max_execution_payment: Gwei\n\nIn either encoding, a zero-length `url` is invalid.\n",
  },
)

export const ExtraDataSchema = t.Object(
  {},
  {
    description:
      'Extra data that may differ between clients, or an empty object if none is provided.',
  },
)

export const NodeSchema = t.Object(
  {
    slot: Uint64Schema,
    block_root: RootSchema,
    parent_root: RootSchema,
    justified_epoch: Uint64Schema,
    finalized_epoch: Uint64Schema,
    weight: Uint64Schema,
    validity: t.UnionEnum(['valid', 'invalid', 'optimistic'], { default: undefined }),
    execution_block_hash: t.Unknown(),
    extra_data: t.Optional(ExtraDataSchema),
  },
  { description: 'fork choice node attributes' },
)

export const NodeV2Schema = t.Object(
  {
    slot: Uint64Schema,
    block_root: RootSchema,
    payload_status: t.UnionEnum(['pending', 'empty', 'full'], {
      description:
        "- `pending`: the parent of this block's `empty` and `full` nodes. This node remains after the payload is received.\n- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n",
      default: undefined,
    }),
    parent_root: RootSchema,
    parent_payload_status: t.Union(
      [t.Null(), t.UnionEnum(['pending', 'empty', 'full'], { default: undefined })],
      {
        description:
          'The payload status of the parent fork choice node. Null if the parent is not retained in the fork choice tree.',
      },
    ),
    justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    weight: Uint64Schema,
    validity: t.UnionEnum(['valid', 'invalid', 'optimistic'], {
      description: 'The execution validity of the chain ending at `execution_block_hash`.',
      default: undefined,
    }),
    execution_block_hash: t.Unknown(),
    payload_attester_count: Uint64Schema,
    payload_availability_yes_count: Uint64Schema,
    payload_data_availability_yes_count: Uint64Schema,
    extra_data: ExtraDataSchema,
  },
  { description: 'A fork choice node, identified by its block root and payload status.' },
)

export const SyncCommitteeRewardsSchema = t.Array(
  t.Object(
    {
      validator_index: Uint64Schema,
      reward: t.String({
        example: '2000',
        description: 'sync committee reward in gwei for the validator',
      }),
    },
    { description: 'Rewards info for a single sync committee member' },
  ),
  { description: 'Rewards info for sync committee members' },
)

export const BlockRewardsSchema = t.Object(
  {
    proposer_index: Uint64Schema,
    total: Uint64Schema,
    attestations: Uint64Schema,
    sync_aggregate: Uint64Schema,
    proposer_slashings: Uint64Schema,
    attester_slashings: Uint64Schema,
  },
  { description: 'Rewards info for a single block' },
)

export const AttestationsRewardsSchema = t.Object(
  {
    ideal_rewards: t.Array(
      t.Object(
        {
          effective_balance: Uint64Schema,
          head: t.Unknown(),
          target: t.Unknown(),
          source: t.Unknown(),
          inclusion_delay: t.Optional(Uint64Schema),
          inactivity: t.Unknown(),
        },
        { description: 'Ideal rewards info for a single attestation' },
      ),
    ),
    total_rewards: t.Array(
      t.Object(
        {
          validator_index: Uint64Schema,
          head: t.Unknown(),
          target: t.Unknown(),
          source: t.Unknown(),
          inclusion_delay: t.Optional(Uint64Schema),
          inactivity: t.Unknown(),
        },
        { description: 'Rewards info for a single attestation' },
      ),
    ),
  },
  { description: 'Rewards info for attestations' },
)
