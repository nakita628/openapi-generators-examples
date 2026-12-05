import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const BroadcastValidationSchema = Type.Union(
  [Type.Literal('gossip'), Type.Literal('consensus'), Type.Literal('consensus_and_equivocation')],
  {
    ref: 'BroadcastValidation',
    description: 'Level of validation that must be applied to a block before it is broadcast.',
  },
)

export type BroadcastValidation = Static<typeof BroadcastValidationSchema>

export const Uint64Schema = Type.String({ ref: 'Uint64', examples: ['1'] })

export type Uint64 = Static<typeof Uint64Schema>

export const ValidatorStatusSchema = Type.Union(
  [
    Type.Literal('pending_initialized'),
    Type.Literal('pending_queued'),
    Type.Literal('active_ongoing'),
    Type.Literal('active_exiting'),
    Type.Literal('active_slashed'),
    Type.Literal('exited_unslashed'),
    Type.Literal('exited_slashed'),
    Type.Literal('withdrawal_possible'),
    Type.Literal('withdrawal_done'),
  ],
  {
    ref: 'ValidatorStatus',
    description:
      "Possible statuses, where `current_epoch` is the epoch of the state and `balance` is `state.balances[index]`:\n- **pending_initialized** - When the first deposit is processed, but not enough funds are available (or not yet the end of the first epoch) to get validator into the activation queue; `validator.activation_eligibility_epoch == FAR_FUTURE_EPOCH`.\n- **pending_queued** - When validator is waiting to get activated, and have enough funds etc. while in the queue, validator activation epoch keeps changing until it gets to the front and make it through (finalization is a requirement here too); `validator.activation_eligibility_epoch < FAR_FUTURE_EPOCH` and `validator.activation_epoch > current_epoch`.\n- **active_ongoing** - When validator must be attesting, and have not initiated any exit; `validator.activation_epoch <= current_epoch` and `validator.exit_epoch == FAR_FUTURE_EPOCH`.\n- **active_exiting** - When validator is still active, but filed a voluntary request to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `not validator.slashed`.\n- **active_slashed** - When validator is still active, but have a slashed status and is scheduled to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `validator.slashed`.\n- **exited_unslashed** - When validator has reached regular exit epoch, not being slashed, and doesn't have to attest any more, but cannot withdraw yet; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `not validator.slashed`.\n- **exited_slashed** - When validator has reached regular exit epoch, but was slashed, have to wait for a longer withdrawal period; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `validator.slashed`.\n- **withdrawal_possible** - After validator has exited, a while later is permitted to move funds, and is truly out of the system; `validator.withdrawable_epoch <= current_epoch` and `balance != 0`.\n- **withdrawal_done** - (not possible in phase0, except slashing full balance) - actually having moved funds away; `validator.withdrawable_epoch <= current_epoch` and `balance == 0`.\n",
    examples: ['active_ongoing'],
  },
)

export type ValidatorStatus = Static<typeof ValidatorStatusSchema>

export const RootSchema = Type.String({
  ref: 'Root',
  pattern: '^0x[a-fA-F0-9]{64}$',
  examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type Root = Static<typeof RootSchema>

export const ValidatorResponseSchema = Type.Object(
  {
    index: Uint64Schema,
    balance: Uint64Schema,
    status: ValidatorStatusSchema,
    validator: Type.Object(
      {
        pubkey: Type.Unknown(),
        withdrawal_credentials: RootSchema,
        effective_balance: Uint64Schema,
        slashed: Type.Boolean({
          description: 'Was validator slashed (not longer active).',
          examples: [false],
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
  },
  { ref: 'ValidatorResponse' },
)

export type ValidatorResponse = Static<typeof ValidatorResponseSchema>

export const ValidatorBalanceResponseSchema = Type.Object(
  { index: Uint64Schema, balance: Uint64Schema },
  { ref: 'ValidatorBalanceResponse' },
)

export type ValidatorBalanceResponse = Static<typeof ValidatorBalanceResponseSchema>

export const ValidatorIdentityResponseSchema = Type.Object(
  { index: Uint64Schema, pubkey: Type.Unknown(), activation_epoch: Uint64Schema },
  { ref: 'ValidatorIdentityResponse' },
)

export type ValidatorIdentityResponse = Static<typeof ValidatorIdentityResponseSchema>

export const BuilderStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('active'), Type.Literal('exited')],
  {
    ref: 'BuilderStatus',
    description:
      'Possible statuses:\n- **pending** - When builder has not exited and is not yet active; `builder.withdrawable_epoch == FAR_FUTURE_EPOCH` and `is_active_builder(state, index)` returns `False`.\n- **active** - When builder is active; `is_active_builder(state, index)` returns `True`, i.e. `builder.deposit_epoch < state.finalized_checkpoint.epoch` and `builder.withdrawable_epoch == FAR_FUTURE_EPOCH`.\n- **exited** - When builder has exited; `builder.withdrawable_epoch != FAR_FUTURE_EPOCH`.\n',
    examples: ['active'],
  },
)

export type BuilderStatus = Static<typeof BuilderStatusSchema>

export const ExecutionAddressSchema = Type.String({
  ref: 'ExecutionAddress',
  pattern: '^0x[a-fA-F0-9]{40}$',
  description: 'An address on the execution (Ethereum 1) network.',
  examples: ['0xAbcF8e0d4e9587369b2301D0790347320302cc09'],
})

export type ExecutionAddress = Static<typeof ExecutionAddressSchema>

export const GloasBuilderSchema = Type.Object(
  {
    pubkey: Type.Unknown(),
    version: Type.Unknown(),
    execution_address: ExecutionAddressSchema,
    balance: Uint64Schema,
    deposit_epoch: Uint64Schema,
    withdrawable_epoch: Uint64Schema,
  },
  {
    ref: 'Gloas.Builder',
    description:
      'The [`Builder`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builder) object from the CL Gloas spec.',
  },
)

export type GloasBuilder = Static<typeof GloasBuilderSchema>

export const BuilderResponseSchema = Type.Object(
  { index: Uint64Schema, status: BuilderStatusSchema, builder: GloasBuilderSchema },
  { ref: 'BuilderResponse' },
)

export type BuilderResponse = Static<typeof BuilderResponseSchema>

export const CommitteeSchema = Type.Object(
  {
    index: Uint64Schema,
    slot: Uint64Schema,
    validators: Type.Array(Uint64Schema, {
      description: 'List of validator indices assigned to this committee',
    }),
  },
  {
    ref: 'Committee',
    description:
      'Group of validators assigned to attest at specific slot and that have the same committee index (shard in phase 1)',
  },
)

export type Committee = Static<typeof CommitteeSchema>

export const AttesterDutySchema = Type.Object(
  {
    pubkey: Type.Unknown(),
    validator_index: Uint64Schema,
    committee_index: Uint64Schema,
    committee_length: Uint64Schema,
    committees_at_slot: Uint64Schema,
    validator_committee_index: Uint64Schema,
    slot: Uint64Schema,
  },
  { ref: 'AttesterDuty' },
)

export type AttesterDuty = Static<typeof AttesterDutySchema>

export const ProposerDutySchema = Type.Object(
  { pubkey: Type.Unknown(), validator_index: Uint64Schema, slot: Uint64Schema },
  { ref: 'ProposerDuty' },
)

export type ProposerDuty = Static<typeof ProposerDutySchema>

export const PtcDutySchema = Type.Object(
  { pubkey: Type.Unknown(), validator_index: Uint64Schema, slot: Uint64Schema },
  { ref: 'PtcDuty' },
)

export type PtcDuty = Static<typeof PtcDutySchema>

export const AltairSyncDutySchema = Type.Object(
  {
    pubkey: Type.Unknown(),
    validator_index: Uint64Schema,
    validator_sync_committee_indices: Type.Array(Uint64Schema, {
      minItems: 1,
      description: 'The indices of the validator in the sync committee.',
    }),
  },
  { ref: 'Altair.SyncDuty' },
)

export type AltairSyncDuty = Static<typeof AltairSyncDutySchema>

export const SignatureSchema = Type.String({
  ref: 'Signature',
  pattern: '^0x[a-fA-F0-9]{192}$',
  examples: [
    '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
  ],
})

export type Signature = Static<typeof SignatureSchema>

export const BeaconCommitteeSelectionSchema = Type.Object(
  { validator_index: Uint64Schema, slot: Uint64Schema, selection_proof: SignatureSchema },
  { ref: 'BeaconCommitteeSelection' },
)

export type BeaconCommitteeSelection = Static<typeof BeaconCommitteeSelectionSchema>

export const SyncCommitteeSelectionSchema = Type.Object(
  {
    validator_index: Uint64Schema,
    slot: Uint64Schema,
    subcommittee_index: Uint64Schema,
    selection_proof: SignatureSchema,
  },
  { ref: 'SyncCommitteeSelection' },
)

export type SyncCommitteeSelection = Static<typeof SyncCommitteeSelectionSchema>

export const ForkVersionSchema = Type.String({
  ref: 'ForkVersion',
  pattern: '^0x[a-fA-F0-9]{8}$',
  description: 'a fork version number',
  examples: ['0x00000000'],
})

export type ForkVersion = Static<typeof ForkVersionSchema>

export const ForkSchema = Type.Object(
  { previous_version: ForkVersionSchema, current_version: ForkVersionSchema, epoch: Uint64Schema },
  {
    ref: 'Fork',
    description:
      'The [`Fork`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object from the CL spec.',
  },
)

export type Fork = Static<typeof ForkSchema>

export const CheckpointSchema = Type.Object(
  { epoch: Uint64Schema, root: RootSchema },
  {
    ref: 'Checkpoint',
    description:
      'The [`Checkpoint`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#checkpoint) object from the CL spec.',
  },
)

export type Checkpoint = Static<typeof CheckpointSchema>

export const PeerIdSchema = Type.String({
  ref: 'PeerId',
  description:
    'Cryptographic hash of a peer’s public key. [Read more](https://docs.libp2p.io/concepts/peer-id/)',
  examples: ['QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
})

export type PeerId = Static<typeof PeerIdSchema>

export const NetworkIdentitySchema = Type.Object(
  {
    peer_id: PeerIdSchema,
    enr: Type.String({
      description: 'Ethereum node record. [Read more](https://eips.ethereum.org/EIPS/eip-778)',
      examples: [
        'enr:-IS4QHCYrYZbAKWCBRlAy5zzaDZXJBGkcnh4MHcBFZntXNFrdvJjX04jRzjzCBOonrkTfj499SZuOh8R33Ls8RRcy5wBgmlkgnY0gmlwhH8AAAGJc2VjcDI1NmsxoQPKY0yuDUmstAHYpMa2_oxVtw0RW_QAdpzBQA8yWM0xOIN1ZHCCdl8',
      ],
    }),
    p2p_addresses: Type.Array(
      Type.String({
        description:
          "Node's addresses on which eth2 RPC requests are served. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
        examples: ['/ip4/7.7.7.7/tcp/4242/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
      }),
    ),
    discovery_addresses: Type.Array(Type.Unknown()),
    metadata: Type.Object(
      {
        seq_number: Uint64Schema,
        attnets: Type.Unknown(),
        syncnets: Type.Optional(Type.Unknown()),
        custody_group_count: Type.Optional(Uint64Schema),
      },
      {
        description:
          'Based on eth2 [Metadata object](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/p2p-interface.md#metadata)',
      },
    ),
  },
  { ref: 'NetworkIdentity' },
)

export type NetworkIdentity = Static<typeof NetworkIdentitySchema>

export const PeerConnectionStateSchema = Type.Union(
  [
    Type.Literal('disconnected'),
    Type.Literal('connecting'),
    Type.Literal('connected'),
    Type.Literal('disconnecting'),
  ],
  { ref: 'PeerConnectionState' },
)

export type PeerConnectionState = Static<typeof PeerConnectionStateSchema>

export const PeerConnectionDirectionSchema = Type.Union(
  [Type.Literal('inbound'), Type.Literal('outbound')],
  { ref: 'PeerConnectionDirection' },
)

export type PeerConnectionDirection = Static<typeof PeerConnectionDirectionSchema>

export const PeerSchema = Type.Object(
  {
    peer_id: PeerIdSchema,
    enr: Type.Union([Type.Null(), Type.Unknown()]),
    last_seen_p2p_address: Type.Unknown(),
    state: PeerConnectionStateSchema,
    direction: PeerConnectionDirectionSchema,
  },
  { ref: 'Peer' },
)

export type Peer = Static<typeof PeerSchema>

export const GenesisTimeSchema = Type.String({
  ref: 'GenesisTime',
  description:
    'The genesis_time configured for the beacon node, which is the unix time in seconds at which the Eth2.0 chain began.',
  examples: ['1590832934'],
})

export type GenesisTime = Static<typeof GenesisTimeSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  description:
    'A string which uniquely identifies the client implementation and its version; similar to [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3).',
  examples: ['Lighthouse/v0.1.5 (Linux x86_64)'],
})

export type Version = Static<typeof VersionSchema>

export const ClientVersionV1Schema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('BU'),
        Type.Literal('CN'),
        Type.Literal('EJ'),
        Type.Literal('EG'),
        Type.Literal('EX'),
        Type.Literal('GE'),
        Type.Literal('GR'),
        Type.Literal('LA'),
        Type.Literal('LH'),
        Type.Literal('LS'),
        Type.Literal('NM'),
        Type.Literal('NB'),
        Type.Literal('NE'),
        Type.Literal('TE'),
        Type.Literal('TK'),
        Type.Literal('PM'),
        Type.Literal('RH'),
      ],
      {
        description:
          'A two-character client code that uniquely maps to a client name as defined in the [Engine API](https://github.com/ethereum/execution-apis/blob/1ca0818569467cff85b7f41372f22e728d5daa14/src/engine/identification.md#clientcode).',
        examples: ['LS'],
      },
    ),
    name: Type.String({
      description: 'Human-readable name of the client, e.g. `Lighthouse` or `go-ethereum`.',
      examples: ['Lodestar'],
    }),
    version: Type.String({
      description:
        'The version string of the current implementation e.g. `v4.6.0` or `1.0.0-alpha.1` or `1.0.0+20130313144700`.',
      examples: ['v1.23.4'],
    }),
    commit: Type.String({
      pattern: '^0x[a-fA-F0-9]{8}$',
      description:
        '4 bytes - first four bytes of the latest commit hash of this build e.g. `0xfa4ff922`.',
      examples: ['0xfa4ff922'],
    }),
  },
  {
    ref: 'ClientVersionV1',
    description:
      'A structure which uniquely identifies a client implementation and its version. Mirrors the client version specification in the [Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).',
  },
)

export type ClientVersionV1 = Static<typeof ClientVersionV1Schema>

export const DependentRootSchema = Type.String({
  ref: 'DependentRoot',
  pattern: '^0x[a-fA-F0-9]{64}$',
  description: 'The block root that this response is dependent on.',
  examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type DependentRoot = Static<typeof DependentRootSchema>

export const ExecutionOptimisticSchema = Type.Boolean({
  ref: 'ExecutionOptimistic',
  description:
    'True if the response references an unverified execution payload. Optimistic information may be invalidated at a later time. If the field is not present, assume the False value.',
  examples: [false],
})

export type ExecutionOptimistic = Static<typeof ExecutionOptimisticSchema>

export const FinalizedSchema = Type.Boolean({
  ref: 'Finalized',
  description:
    'True if the response references the finalized history of the chain, as determined by fork choice. If the field is not present, additional calls are necessary to compare the epoch of the requested information with the finalized checkpoint.',
  examples: [false],
})

export type Finalized = Static<typeof FinalizedSchema>

export const GraffitiSchema = Type.String({
  ref: 'Graffiti',
  pattern: '^0x[a-fA-F0-9]{64}$',
  examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type Graffiti = Static<typeof GraffitiSchema>

export const ErrorMessageSchema = Type.Object(
  {
    code: Type.Number({
      description: 'Either specific error code in case of invalid request or http status code',
      examples: [404],
    }),
    message: Type.String({ description: 'Message describing error' }),
    stacktraces: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional stacktraces, sent when node is in debug mode',
      }),
    ),
  },
  { ref: 'ErrorMessage' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const IndexedErrorMessageSchema = Type.Object(
  {
    code: Type.Number({
      description: 'Either specific error code in case of invalid request or http status code',
      examples: [400],
    }),
    message: Type.String({ description: 'Message describing error', examples: ['some failures'] }),
    failures: Type.Array(
      Type.Object({
        index: Type.Number({
          description: 'Index of item in the request list that caused the error',
          examples: [3],
        }),
        message: Type.String({
          description: 'Message describing error',
          examples: ['invalid signature'],
        }),
      }),
      { description: 'List of individual items that have failed' },
    ),
  },
  { ref: 'IndexedErrorMessage' },
)

export type IndexedErrorMessage = Static<typeof IndexedErrorMessageSchema>

export const Phase0AttestationDataSchema = Type.Object(
  {
    slot: Uint64Schema,
    index: Uint64Schema,
    beacon_block_root: RootSchema,
    source: CheckpointSchema,
    target: CheckpointSchema,
  },
  {
    ref: 'Phase0.AttestationData',
    description:
      'The [`AttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestationdata) object from the CL spec.',
  },
)

export type Phase0AttestationData = Static<typeof Phase0AttestationDataSchema>

export const Phase0BeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Unknown(),
    block_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: Type.Array(RootSchema, {
      description: 'Variable length list, maximum 16777216 items',
    }),
    eth1_data: Type.Unknown(),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: Type.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: Type.Array(Type.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: Type.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_attestations: Type.Array(Type.Unknown()),
    current_epoch_attestations: Type.Array(
      Type.Object(
        {
          aggregation_bits: Type.String({
            pattern: '^0x[a-fA-F0-9]{2,}$',
            description: 'Attester aggregation bits.',
            examples: ['0x01'],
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
    justification_bits: Type.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
  },
  {
    ref: 'Phase0.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beacon-state) object from the CL spec.',
  },
)

export type Phase0BeaconState = Static<typeof Phase0BeaconStateSchema>

export const Phase0SignedBeaconBlockHeaderSchema = Type.Object(
  { message: Type.Unknown(), signature: SignatureSchema },
  {
    ref: 'Phase0.SignedBeaconBlockHeader',
    description:
      'The [`SignedBeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblockheader) object envelope from the CL spec.',
  },
)

export type Phase0SignedBeaconBlockHeader = Static<typeof Phase0SignedBeaconBlockHeaderSchema>

export const Phase0ProposerSlashingSchema = Type.Object(
  {
    signed_header_1: Phase0SignedBeaconBlockHeaderSchema,
    signed_header_2: Phase0SignedBeaconBlockHeaderSchema,
  },
  {
    ref: 'Phase0.ProposerSlashing',
    description:
      'The [`ProposerSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#proposerslashing) object from the CL spec.',
  },
)

export type Phase0ProposerSlashing = Static<typeof Phase0ProposerSlashingSchema>

export const Phase0AttesterSlashingSchema = Type.Object(
  {
    attestation_1: Type.Object(
      {
        attesting_indices: Type.Array(Uint64Schema, {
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
    attestation_2:
      Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf3PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
  },
  {
    ref: 'Phase0.AttesterSlashing',
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attesterslashing) object from the CL spec.',
  },
)

export type Phase0AttesterSlashing = Static<typeof Phase0AttesterSlashingSchema>

export const Phase0AttestationSchema = Type.Object(
  {
    aggregation_bits: Type.Unknown(),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema,
  },
  {
    ref: 'Phase0.Attestation',
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestation) object from the CL spec.',
  },
)

export type Phase0Attestation = Static<typeof Phase0AttestationSchema>

export const Phase0SignedVoluntaryExitSchema = Type.Object(
  {
    message: Type.Object(
      { epoch: Uint64Schema, validator_index: Uint64Schema },
      {
        description:
          'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
      },
    ),
    signature: SignatureSchema,
  },
  {
    ref: 'Phase0.SignedVoluntaryExit',
    description:
      'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
  },
)

export type Phase0SignedVoluntaryExit = Static<typeof Phase0SignedVoluntaryExitSchema>

export const Phase0BeaconBlockSchema = Type.Intersect(
  [
    Type.Object({
      slot: Uint64Schema,
      proposer_index: Uint64Schema,
      parent_root: RootSchema,
      state_root: RootSchema,
    }),
    Type.Object({
      body: Type.Object(
        {
          randao_reveal: SignatureSchema,
          eth1_data: Type.Unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: Type.Array(Phase0ProposerSlashingSchema),
          attester_slashings: Type.Array(Phase0AttesterSlashingSchema),
          attestations: Type.Array(Phase0AttestationSchema),
          deposits: Type.Array(Type.Unknown()),
          voluntary_exits: Type.Array(Phase0SignedVoluntaryExitSchema),
        },
        {
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockbody) object from the CL spec.',
        },
      ),
    }),
  ],
  {
    ref: 'Phase0.BeaconBlock',
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL spec.',
  },
)

export type Phase0BeaconBlock = Static<typeof Phase0BeaconBlockSchema>

export const Phase0SignedBeaconBlockSchema = Type.Object(
  { message: Phase0BeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Phase0.SignedBeaconBlock',
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL spec.',
  },
)

export type Phase0SignedBeaconBlock = Static<typeof Phase0SignedBeaconBlockSchema>

export const Phase0SignedAggregateAndProofSchema = Type.Object(
  {
    message: Type.Intersect([
      Type.Object(
        { aggregator_index: Uint64Schema, aggregate: Phase0AttestationSchema },
        {
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#aggregateandproof) without selection_proof',
        },
      ),
      Type.Object({ selection_proof: SignatureSchema }),
    ]),
    signature: SignatureSchema,
  },
  {
    ref: 'Phase0.SignedAggregateAndProof',
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#signedaggregateandproof) object',
  },
)

export type Phase0SignedAggregateAndProof = Static<typeof Phase0SignedAggregateAndProofSchema>

export const AltairBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Object(
        {
          randao_reveal: SignatureSchema,
          eth1_data: Type.Unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: Type.Array(Phase0ProposerSlashingSchema),
          attester_slashings: Type.Array(Phase0AttesterSlashingSchema),
          attestations: Type.Array(Phase0AttestationSchema),
          deposits: Type.Array(Type.Unknown()),
          voluntary_exits: Type.Array(Phase0SignedVoluntaryExitSchema),
          sync_aggregate: Type.Unknown(),
        },
        {
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconblockbody) object from the CL Altair spec.',
        },
      ),
    }),
  ],
  {
    ref: 'Altair.BeaconBlock',
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Altair spec.',
  },
)

export type AltairBeaconBlock = Static<typeof AltairBeaconBlockSchema>

export const AltairSignedBeaconBlockSchema = Type.Object(
  { message: AltairBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Altair.SignedBeaconBlock',
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Altair spec.',
  },
)

export type AltairSignedBeaconBlock = Static<typeof AltairSignedBeaconBlockSchema>

export const AltairLightClientBootstrapSchema = Type.Object(
  {
    header: Type.Object({ beacon: Type.Unknown() }),
    current_sync_committee: Type.Unknown(),
    current_sync_committee_branch: Type.Unknown(),
  },
  { ref: 'Altair.LightClientBootstrap' },
)

export type AltairLightClientBootstrap = Static<typeof AltairLightClientBootstrapSchema>

export const AltairLightClientUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    next_sync_committee_branch: Type.Unknown(),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Unknown(),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Altair.LightClientUpdate' },
)

export type AltairLightClientUpdate = Static<typeof AltairLightClientUpdateSchema>

export const AltairLightClientFinalityUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Unknown(),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Altair.LightClientFinalityUpdate' },
)

export type AltairLightClientFinalityUpdate = Static<typeof AltairLightClientFinalityUpdateSchema>

export const AltairLightClientOptimisticUpdateSchema = Type.Object(
  { attested_header: Type.Unknown(), sync_aggregate: Type.Unknown(), signature_slot: Uint64Schema },
  { ref: 'Altair.LightClientOptimisticUpdate' },
)

export type AltairLightClientOptimisticUpdate = Static<
  typeof AltairLightClientOptimisticUpdateSchema
>

export const AltairBeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Unknown(),
    block_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: Type.Array(RootSchema, {
      description: 'Variable length list, maximum 16777216 items',
    }),
    eth1_data: Type.Unknown(),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: Type.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: Type.Array(Type.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: Type.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: Type.Unknown(),
    current_epoch_participation: Type.Unknown(),
    justification_bits: Type.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: Type.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. New in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
  },
  {
    ref: 'Altair.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconstate) object from the CL Altair spec.',
  },
)

export type AltairBeaconState = Static<typeof AltairBeaconStateSchema>

export const AltairSyncCommitteeSignatureSchema = Type.Object(
  {
    slot: Uint64Schema,
    beacon_block_root: RootSchema,
    validator_index: Uint64Schema,
    signature: SignatureSchema,
  },
  { ref: 'Altair.SyncCommitteeSignature' },
)

export type AltairSyncCommitteeSignature = Static<typeof AltairSyncCommitteeSignatureSchema>

export const AltairSyncCommitteeSubscriptionSchema = Type.Object(
  {
    validator_index: Uint64Schema,
    sync_committee_indices: Type.Array(Uint64Schema),
    until_epoch: Uint64Schema,
  },
  { ref: 'Altair.SyncCommitteeSubscription' },
)

export type AltairSyncCommitteeSubscription = Static<typeof AltairSyncCommitteeSubscriptionSchema>

export const AltairSyncCommitteeContributionSchema = Type.Object(
  {
    slot: Uint64Schema,
    beacon_block_root: RootSchema,
    subcommittee_index: Uint64Schema,
    aggregation_bits: Type.Unknown(),
    signature: SignatureSchema,
  },
  { ref: 'Altair.SyncCommitteeContribution' },
)

export type AltairSyncCommitteeContribution = Static<typeof AltairSyncCommitteeContributionSchema>

export const AltairContributionAndProofSchema = Type.Object(
  {
    aggregator_index: Uint64Schema,
    selection_proof: SignatureSchema,
    contribution: AltairSyncCommitteeContributionSchema,
  },
  { ref: 'Altair.ContributionAndProof' },
)

export type AltairContributionAndProof = Static<typeof AltairContributionAndProofSchema>

export const AltairSignedContributionAndProofSchema = Type.Object(
  { message: AltairContributionAndProofSchema, signature: SignatureSchema },
  { ref: 'Altair.SignedContributionAndProof' },
)

export type AltairSignedContributionAndProof = Static<typeof AltairSignedContributionAndProofSchema>

export const AltairSyncCommitteeSchema = Type.Object(
  {
    validators: Type.Array(Uint64Schema, {
      description: 'all of the validator indices in the current sync committee',
    }),
    validator_aggregates: Type.Array(Type.Unknown()),
  },
  { ref: 'Altair.SyncCommittee' },
)

export type AltairSyncCommittee = Static<typeof AltairSyncCommitteeSchema>

export const BellatrixBeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Unknown(),
    block_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: Type.Array(RootSchema, {
      description: 'Variable length list, maximum 16777216 items',
    }),
    eth1_data: Type.Unknown(),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: Type.Array(Uint64Schema, {
      description: 'Validator balances in Gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: Type.Array(Type.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: Type.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: Type.Unknown(),
    current_epoch_participation: Type.Unknown(),
    justification_bits: Type.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: Type.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    latest_execution_payload_header: Type.Intersect(
      [Type.Unknown(), Type.Object({ transactions_root: RootSchema })],
      {
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayloadheader) object from the CL Bellatrix spec.',
      },
    ),
  },
  {
    ref: 'Bellatrix.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconstate) object from the Eth2.0 Bellatrix spec.',
  },
)

export type BellatrixBeaconState = Static<typeof BellatrixBeaconStateSchema>

export const BellatrixBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Intersect([
        Type.Object(
          {
            randao_reveal: SignatureSchema,
            eth1_data: Type.Unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: Type.Array(Phase0ProposerSlashingSchema),
            attester_slashings: Type.Array(Phase0AttesterSlashingSchema),
            attestations: Type.Array(Phase0AttestationSchema),
            deposits: Type.Array(Type.Unknown()),
            voluntary_exits: Type.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: Type.Unknown(),
          },
          {
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec.',
          },
        ),
        Type.Object({
          execution_payload: Type.Intersect([
            Type.Object(
              {
                parent_hash: Type.Unknown(),
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: Type.Unknown(),
                prev_randao: Type.Unknown(),
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: Type.Unknown(),
                base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                block_hash: Type.Unknown(),
              },
              {
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayload) object from the CL Bellatrix spec.',
              },
            ),
            Type.Object({ transactions: Type.Unknown() }),
          ]),
        }),
      ]),
    }),
  ],
  {
    ref: 'Bellatrix.BeaconBlock',
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec.',
  },
)

export type BellatrixBeaconBlock = Static<typeof BellatrixBeaconBlockSchema>

export const BellatrixSignedBeaconBlockSchema = Type.Object(
  { message: BellatrixBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Bellatrix.SignedBeaconBlock',
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec.',
  },
)

export type BellatrixSignedBeaconBlock = Static<typeof BellatrixSignedBeaconBlockSchema>

export const BellatrixBlindedBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Intersect(
        [Type.Unknown(), Type.Object({ execution_payload_header: Type.Unknown() })],
        {
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec, which contains a transactions root rather than a full transactions list.',
        },
      ),
    }),
  ],
  {
    ref: 'Bellatrix.BlindedBeaconBlock',
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export type BellatrixBlindedBeaconBlock = Static<typeof BellatrixBlindedBeaconBlockSchema>

export const BellatrixSignedBlindedBeaconBlockSchema = Type.Object(
  { message: BellatrixBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Bellatrix.SignedBlindedBeaconBlock',
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export type BellatrixSignedBlindedBeaconBlock = Static<
  typeof BellatrixSignedBlindedBeaconBlockSchema
>

export const ConsensusVersionSchema = Type.Union(
  [
    Type.Literal('phase0'),
    Type.Literal('altair'),
    Type.Literal('bellatrix'),
    Type.Literal('capella'),
    Type.Literal('deneb'),
    Type.Literal('electra'),
    Type.Literal('fulu'),
    Type.Literal('gloas'),
  ],
  { ref: 'ConsensusVersion', examples: ['gloas'] },
)

export type ConsensusVersion = Static<typeof ConsensusVersionSchema>

export const SignedValidatorRegistrationSchema = Type.Object(
  {
    message: Type.Object(
      {
        fee_recipient: ExecutionAddressSchema,
        gas_limit: Uint64Schema,
        timestamp: Uint64Schema,
        pubkey: Type.Unknown(),
      },
      { description: 'The `ValidatorRegistration` object from the Builder API specification.' },
    ),
    signature: SignatureSchema,
  },
  {
    ref: 'SignedValidatorRegistration',
    description: 'The `SignedValidatorRegistration` object from the Builder API specification.',
  },
)

export type SignedValidatorRegistration = Static<typeof SignedValidatorRegistrationSchema>

export const CapellaBeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Unknown(),
    block_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: Type.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: Type.Unknown(),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: Type.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: Type.Array(Type.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: Type.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: Type.Unknown(),
    current_epoch_participation: Type.Unknown(),
    justification_bits: Type.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: Type.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    latest_execution_payload_header: Type.Intersect(
      [
        Type.Unknown(),
        Type.Object({ transactions_root: RootSchema, withdrawals_root: RootSchema }),
      ],
      {
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayloadheader) object from the CL Capella spec.',
      },
    ),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 16777216 items',
    }),
  },
  {
    ref: 'Capella.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconstate) object from the Eth2.0 Capella spec.',
  },
)

export type CapellaBeaconState = Static<typeof CapellaBeaconStateSchema>

export const CapellaSignedBLSToExecutionChangeSchema = Type.Object(
  {
    message: Type.Object(
      {
        validator_index: Uint64Schema,
        from_bls_pubkey: Type.Unknown(),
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
    ref: 'Capella.SignedBLSToExecutionChange',
    description:
      'The [`SignedBLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#signedblstoexecutionchange) object from the CL spec.',
  },
)

export type CapellaSignedBLSToExecutionChange = Static<
  typeof CapellaSignedBLSToExecutionChangeSchema
>

export const CapellaWithdrawalSchema = Type.Object(
  {
    index: Uint64Schema,
    validator_index: Uint64Schema,
    address: ExecutionAddressSchema,
    amount: Uint64Schema,
  },
  { ref: 'Capella.Withdrawal' },
)

export type CapellaWithdrawal = Static<typeof CapellaWithdrawalSchema>

export const CapellaBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Intersect([
        Type.Object(
          {
            randao_reveal: SignatureSchema,
            eth1_data: Type.Unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: Type.Array(Phase0ProposerSlashingSchema),
            attester_slashings: Type.Array(Phase0AttesterSlashingSchema),
            attestations: Type.Array(Phase0AttestationSchema),
            deposits: Type.Array(Type.Unknown()),
            voluntary_exits: Type.Array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: Type.Unknown(),
            bls_to_execution_changes: Type.Array(CapellaSignedBLSToExecutionChangeSchema),
          },
          {
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec.',
          },
        ),
        Type.Object({
          execution_payload: Type.Intersect([
            Type.Object(
              {
                parent_hash: Type.Unknown(),
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: Type.Unknown(),
                prev_randao: Type.Unknown(),
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: Type.Unknown(),
                base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                block_hash: Type.Unknown(),
              },
              {
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayload) object from the CL Capella spec.',
              },
            ),
            Type.Object({
              transactions: Type.Array(
                Type.String({
                  pattern: '^0x[a-fA-F0-9]{0,2147483648}$',
                  description: 'A transaction on the execution (Ethereum 1) network.',
                  examples: [
                    '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
                  ],
                }),
                { maxItems: 1048576 },
              ),
              withdrawals: Type.Array(CapellaWithdrawalSchema, { maxItems: 16 }),
            }),
          ]),
        }),
      ]),
    }),
  ],
  {
    ref: 'Capella.BeaconBlock',
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec.',
  },
)

export type CapellaBeaconBlock = Static<typeof CapellaBeaconBlockSchema>

export const CapellaSignedBeaconBlockSchema = Type.Object(
  { message: CapellaBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Capella.SignedBeaconBlock',
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec.',
  },
)

export type CapellaSignedBeaconBlock = Static<typeof CapellaSignedBeaconBlockSchema>

export const CapellaBlindedBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Intersect(
        [Type.Unknown(), Type.Object({ execution_payload_header: Type.Unknown() })],
        {
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec, which contains a transactions root rather than a full transactions list.',
        },
      ),
    }),
  ],
  {
    ref: 'Capella.BlindedBeaconBlock',
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export type CapellaBlindedBeaconBlock = Static<typeof CapellaBlindedBeaconBlockSchema>

export const CapellaSignedBlindedBeaconBlockSchema = Type.Object(
  { message: CapellaBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Capella.SignedBlindedBeaconBlock',
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export type CapellaSignedBlindedBeaconBlock = Static<typeof CapellaSignedBlindedBeaconBlockSchema>

export const CapellaLightClientBootstrapSchema = Type.Object(
  {
    header: Type.Object({
      beacon: Type.Unknown(),
      execution: Type.Unknown(),
      execution_branch:
        Paths1eth1v11beacon1lightClient1updatesGetResponses200ContentApplication1jsonSchemaItemsPropertiesDataAnyOf1PropertiesAttestedHeaderPropertiesExecutionBranch,
    }),
    current_sync_committee: Type.Unknown(),
    current_sync_committee_branch: Type.Unknown(),
  },
  { ref: 'Capella.LightClientBootstrap' },
)

export type CapellaLightClientBootstrap = Static<typeof CapellaLightClientBootstrapSchema>

export const CapellaLightClientUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    next_sync_committee_branch: Type.Unknown(),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Unknown(),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Capella.LightClientUpdate' },
)

export type CapellaLightClientUpdate = Static<typeof CapellaLightClientUpdateSchema>

export const CapellaLightClientFinalityUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Unknown(),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Capella.LightClientFinalityUpdate' },
)

export type CapellaLightClientFinalityUpdate = Static<typeof CapellaLightClientFinalityUpdateSchema>

export const CapellaLightClientOptimisticUpdateSchema = Type.Object(
  { attested_header: Type.Unknown(), sync_aggregate: Type.Unknown(), signature_slot: Uint64Schema },
  { ref: 'Capella.LightClientOptimisticUpdate' },
)

export type CapellaLightClientOptimisticUpdate = Static<
  typeof CapellaLightClientOptimisticUpdateSchema
>

export const DenebBeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Unknown(),
    block_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: Type.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: Type.Unknown(),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: Type.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: Type.Array(Type.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: Type.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: Type.Unknown(),
    current_epoch_participation: Type.Unknown(),
    justification_bits: Type.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: Type.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    latest_execution_payload_header: Type.Unknown(),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 16777216 items',
    }),
  },
  {
    ref: 'Deneb.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/deneb/beacon-chain.md#beaconstate) object from the Eth2.0 Deneb spec.',
  },
)

export type DenebBeaconState = Static<typeof DenebBeaconStateSchema>

export const DenebBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Intersect([
        Type.Unknown(),
        Type.Object({
          execution_payload:
            Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayload,
        }),
      ]),
    }),
  ],
  {
    ref: 'Deneb.BeaconBlock',
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec.',
  },
)

export type DenebBeaconBlock = Static<typeof DenebBeaconBlockSchema>

export const BlobSchema = Type.String({
  ref: 'Blob',
  pattern: '^0x[a-fA-F0-9]{262144}$',
  description:
    'A blob is `FIELD_ELEMENTS_PER_BLOB * size_of(BLSFieldElement) = 4096 * 32 = 131072` bytes (`DATA`) representing a Blob as defined in Deneb',
})

export type Blob = Static<typeof BlobSchema>

export const BlobsSchema = Type.Array(BlobSchema, { ref: 'Blobs', minItems: 0, maxItems: 4096 })

export type Blobs = Static<typeof BlobsSchema>

export const DenebBlockContentsSchema = Type.Object(
  { block: DenebBeaconBlockSchema, kzg_proofs: Type.Unknown(), blobs: BlobsSchema },
  {
    ref: 'Deneb.BlockContents',
    description: 'The required object for block production according to the Deneb CL spec.',
  },
)

export type DenebBlockContents = Static<typeof DenebBlockContentsSchema>

export const DenebSignedBeaconBlockSchema = Type.Object(
  { message: DenebBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Deneb.SignedBeaconBlock',
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec.',
  },
)

export type DenebSignedBeaconBlock = Static<typeof DenebSignedBeaconBlockSchema>

export const DenebSignedBlockContentsSchema = Type.Object(
  { signed_block: DenebSignedBeaconBlockSchema, kzg_proofs: Type.Unknown(), blobs: BlobsSchema },
  {
    ref: 'Deneb.SignedBlockContents',
    description:
      'The required signed components of block production according to the Deneb CL spec.',
  },
)

export type DenebSignedBlockContents = Static<typeof DenebSignedBlockContentsSchema>

export const DenebBlindedBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Intersect(
        [
          Type.Object(
            {
              randao_reveal: Type.Intersect([
                SignatureSchema,
                Type.Any({ description: 'The RANDAO reveal value provided by the validator.' }),
              ]),
              eth1_data: Type.Unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: Type.Array(Phase0ProposerSlashingSchema),
              attester_slashings: Type.Array(Phase0AttesterSlashingSchema),
              attestations: Type.Array(Phase0AttestationSchema),
              deposits: Type.Array(Type.Unknown()),
              voluntary_exits: Type.Array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: Type.Unknown(),
              bls_to_execution_changes: Type.Array(CapellaSignedBLSToExecutionChangeSchema),
              blob_kzg_commitments: Type.Array(Type.Unknown()),
            },
            {
              description:
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec.',
            },
          ),
          Type.Object({ execution_payload_header: Type.Unknown() }),
        ],
        {
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec, which contains a transactions root rather than a full transactions list.',
        },
      ),
    }),
  ],
  {
    ref: 'Deneb.BlindedBeaconBlock',
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export type DenebBlindedBeaconBlock = Static<typeof DenebBlindedBeaconBlockSchema>

export const DenebSignedBlindedBeaconBlockSchema = Type.Object(
  { message: DenebBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Deneb.SignedBlindedBeaconBlock',
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export type DenebSignedBlindedBeaconBlock = Static<typeof DenebSignedBlindedBeaconBlockSchema>

export const DenebLightClientBootstrapSchema = Type.Object(
  {
    header: Type.Unknown(),
    current_sync_committee: Type.Unknown(),
    current_sync_committee_branch: Type.Array(RootSchema, { minItems: 5, maxItems: 5 }),
  },
  { ref: 'Deneb.LightClientBootstrap' },
)

export type DenebLightClientBootstrap = Static<typeof DenebLightClientBootstrapSchema>

export const DenebLightClientUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    next_sync_committee_branch: Type.Array(RootSchema, { minItems: 5, maxItems: 5 }),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Unknown(),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Deneb.LightClientUpdate' },
)

export type DenebLightClientUpdate = Static<typeof DenebLightClientUpdateSchema>

export const DenebLightClientFinalityUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Array(RootSchema, { minItems: 6, maxItems: 6 }),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Deneb.LightClientFinalityUpdate' },
)

export type DenebLightClientFinalityUpdate = Static<typeof DenebLightClientFinalityUpdateSchema>

export const DenebLightClientOptimisticUpdateSchema = Type.Object(
  { attested_header: Type.Unknown(), sync_aggregate: Type.Unknown(), signature_slot: Uint64Schema },
  { ref: 'Deneb.LightClientOptimisticUpdate' },
)

export type DenebLightClientOptimisticUpdate = Static<typeof DenebLightClientOptimisticUpdateSchema>

export const VersionedHashSchema = Type.String({
  ref: 'VersionedHash',
  pattern: '^0x[a-fA-F0-9]{64}$',
  description: 'A versioned hash used to identify a Blob.',
  examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
})

export type VersionedHash = Static<typeof VersionedHashSchema>

export const ElectraPendingDepositSchema = Type.Object(
  {
    pubkey: Type.Unknown(),
    withdrawal_credentials: RootSchema,
    amount: Uint64Schema,
    signature: SignatureSchema,
    slot: Uint64Schema,
  },
  {
    ref: 'Electra.PendingDeposit',
    description:
      'The [`PendingDeposit`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingdeposit) object from the CL Electra spec.',
  },
)

export type ElectraPendingDeposit = Static<typeof ElectraPendingDepositSchema>

export const ElectraPendingDepositsSchema = Type.Array(ElectraPendingDepositSchema, {
  ref: 'Electra.PendingDeposits',
  maxItems: 134217728,
  description: 'List of pending deposits.',
})

export type ElectraPendingDeposits = Static<typeof ElectraPendingDepositsSchema>

export const ElectraPendingPartialWithdrawalSchema = Type.Object(
  { validator_index: Uint64Schema, amount: Uint64Schema, withdrawable_epoch: Uint64Schema },
  {
    ref: 'Electra.PendingPartialWithdrawal',
    description:
      'The [`PendingPartialWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingpartialwithdrawal) object from the CL Electra spec.',
  },
)

export type ElectraPendingPartialWithdrawal = Static<typeof ElectraPendingPartialWithdrawalSchema>

export const ElectraPendingPartialWithdrawalsSchema = Type.Array(
  ElectraPendingPartialWithdrawalSchema,
  {
    ref: 'Electra.PendingPartialWithdrawals',
    maxItems: 134217728,
    description: 'List of pending partial withdrawals.',
  },
)

export type ElectraPendingPartialWithdrawals = Static<typeof ElectraPendingPartialWithdrawalsSchema>

export const ElectraPendingConsolidationSchema = Type.Object(
  { source_index: Uint64Schema, target_index: Uint64Schema },
  {
    ref: 'Electra.PendingConsolidation',
    description:
      'The [`PendingConsolidation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingconsolidation) object from the CL Electra spec.',
  },
)

export type ElectraPendingConsolidation = Static<typeof ElectraPendingConsolidationSchema>

export const ElectraPendingConsolidationsSchema = Type.Array(ElectraPendingConsolidationSchema, {
  ref: 'Electra.PendingConsolidations',
  maxItems: 262144,
  description: 'List of pending consolidations.',
})

export type ElectraPendingConsolidations = Static<typeof ElectraPendingConsolidationsSchema>

export const ElectraBeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Unknown(),
    block_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: Type.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: Type.Unknown(),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: Type.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: Type.Array(Type.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: Type.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: Type.Unknown(),
    current_epoch_participation: Type.Unknown(),
    justification_bits: Type.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: Type.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    latest_execution_payload_header: Type.Unknown(),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: Type.Array(Type.Unknown(), {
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
    ref: 'Electra.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconstate) object from the CL Electra spec.',
  },
)

export type ElectraBeaconState = Static<typeof ElectraBeaconStateSchema>

export const ElectraBlockContentsSchema = Type.Object(
  { block: Type.Unknown(), kzg_proofs: Type.Unknown(), blobs: BlobsSchema },
  {
    ref: 'Electra.BlockContents',
    description: 'The required object for block production according to the Electra CL spec.',
  },
)

export type ElectraBlockContents = Static<typeof ElectraBlockContentsSchema>

export const ElectraSignedBeaconBlockSchema = Type.Object(
  { message: Type.Unknown(), signature: SignatureSchema },
  {
    ref: 'Electra.SignedBeaconBlock',
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec.',
  },
)

export type ElectraSignedBeaconBlock = Static<typeof ElectraSignedBeaconBlockSchema>

export const ElectraSignedBlockContentsSchema = Type.Object(
  {
    signed_block: ElectraSignedBeaconBlockSchema,
    kzg_proofs: Type.Array(
      Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
      { minItems: 0, maxItems: 4096 },
    ),
    blobs: BlobsSchema,
  },
  {
    ref: 'Electra.SignedBlockContents',
    description:
      'The required signed components of block production according to the Electra CL spec.',
  },
)

export type ElectraSignedBlockContents = Static<typeof ElectraSignedBlockContentsSchema>

export const ElectraAttesterSlashingSchema = Type.Object(
  {
    attestation_1: Type.Object(
      {
        attesting_indices: Type.Array(Uint64Schema, {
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
    attestation_2:
      Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
  },
  {
    ref: 'Electra.AttesterSlashing',
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
  },
)

export type ElectraAttesterSlashing = Static<typeof ElectraAttesterSlashingSchema>

export const ElectraAttestationSchema = Type.Object(
  {
    aggregation_bits: Type.Unknown(),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema,
    committee_bits: Type.Unknown(),
  },
  {
    ref: 'Electra.Attestation',
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attestation) object from the CL spec.',
  },
)

export type ElectraAttestation = Static<typeof ElectraAttestationSchema>

export const ElectraBlindedBeaconBlockSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      body: Type.Intersect(
        [
          Type.Object(
            {
              randao_reveal: Type.Intersect([
                SignatureSchema,
                Type.Any({ description: 'The RANDAO reveal value provided by the validator.' }),
              ]),
              eth1_data: Type.Unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: Type.Array(Phase0ProposerSlashingSchema),
              attester_slashings: Type.Array(ElectraAttesterSlashingSchema),
              attestations: Type.Array(ElectraAttestationSchema),
              deposits: Type.Array(Type.Unknown()),
              voluntary_exits: Type.Array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: Type.Unknown(),
              bls_to_execution_changes: Type.Array(CapellaSignedBLSToExecutionChangeSchema),
              blob_kzg_commitments: Type.Array(Type.Unknown()),
            },
            {
              description:
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec.',
            },
          ),
          Type.Object({
            execution_payload_header: Type.Unknown(),
            execution_requests: Type.Object(
              {
                deposits: Type.Array(
                  Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesDepositsItems,
                  { maxItems: 8192, description: 'List of deposit requests.' },
                ),
                withdrawals: Type.Array(
                  Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesWithdrawalsItems,
                  { maxItems: 16, description: 'List of withdrawal requests.' },
                ),
                consolidations: Type.Array(
                  Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesConsolidationsItems,
                  { maxItems: 2, description: 'List of consolidation requests.' },
                ),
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
    ref: 'Electra.BlindedBeaconBlock',
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  },
)

export type ElectraBlindedBeaconBlock = Static<typeof ElectraBlindedBeaconBlockSchema>

export const ElectraSignedBlindedBeaconBlockSchema = Type.Object(
  { message: ElectraBlindedBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Electra.SignedBlindedBeaconBlock',
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  },
)

export type ElectraSignedBlindedBeaconBlock = Static<typeof ElectraSignedBlindedBeaconBlockSchema>

export const ElectraSingleAttestationSchema = Type.Object(
  {
    committee_index: Uint64Schema,
    attester_index: Uint64Schema,
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema,
  },
  {
    ref: 'Electra.SingleAttestation',
    description:
      'The [`SingleAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#singleattestation) object from the CL spec.',
  },
)

export type ElectraSingleAttestation = Static<typeof ElectraSingleAttestationSchema>

export const ElectraSignedAggregateAndProofSchema = Type.Object(
  {
    message: Type.Intersect([
      Type.Object(
        { aggregator_index: Uint64Schema, aggregate: ElectraAttestationSchema },
        {
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#aggregateandproof) without selection_proof',
        },
      ),
      Type.Object({ selection_proof: SignatureSchema }),
    ]),
    signature: SignatureSchema,
  },
  {
    ref: 'Electra.SignedAggregateAndProof',
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#signedaggregateandproof) object',
  },
)

export type ElectraSignedAggregateAndProof = Static<typeof ElectraSignedAggregateAndProofSchema>

export const ElectraLightClientBootstrapSchema = Type.Object(
  {
    header: Type.Object({
      beacon: Type.Unknown(),
      execution: Type.Unknown(),
      execution_branch: Type.Array(RootSchema, { minItems: 4, maxItems: 4 }),
    }),
    current_sync_committee: Type.Unknown(),
    current_sync_committee_branch: Type.Array(RootSchema, { minItems: 6, maxItems: 6 }),
  },
  { ref: 'Electra.LightClientBootstrap' },
)

export type ElectraLightClientBootstrap = Static<typeof ElectraLightClientBootstrapSchema>

export const ElectraLightClientUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    next_sync_committee_branch: Type.Array(RootSchema, { minItems: 6, maxItems: 6 }),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Unknown(),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Electra.LightClientUpdate' },
)

export type ElectraLightClientUpdate = Static<typeof ElectraLightClientUpdateSchema>

export const ElectraLightClientFinalityUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Array(RootSchema, { minItems: 7, maxItems: 7 }),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Electra.LightClientFinalityUpdate' },
)

export type ElectraLightClientFinalityUpdate = Static<typeof ElectraLightClientFinalityUpdateSchema>

export const ElectraLightClientOptimisticUpdateSchema = Type.Object(
  { attested_header: Type.Unknown(), sync_aggregate: Type.Unknown(), signature_slot: Uint64Schema },
  { ref: 'Electra.LightClientOptimisticUpdate' },
)

export type ElectraLightClientOptimisticUpdate = Static<
  typeof ElectraLightClientOptimisticUpdateSchema
>

export const FuluBeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Unknown(),
    block_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    state_roots: Type.Array(RootSchema, { description: 'Fixed length of 8192 items' }),
    historical_roots: Type.Array(RootSchema, {
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
    }),
    eth1_data: Type.Unknown(),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), {
      description: 'Variable length list, maximum 1099511627776 items',
    }),
    balances: Type.Array(Uint64Schema, {
      description: 'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
    }),
    randao_mixes: Type.Array(Type.Unknown(), { description: 'Fixed length of 65536 items' }),
    slashings: Type.Array(Uint64Schema, {
      description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
    }),
    previous_epoch_participation: Type.Unknown(),
    current_epoch_participation: Type.Array(Type.Unknown(), { maxItems: 1099511627776 }),
    justification_bits: Type.Unknown(),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: Type.Array(Uint64Schema, {
      description:
        'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
    }),
    current_sync_committee: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    latest_execution_payload_header: Type.Intersect(
      [
        Type.Object(
          {
            parent_hash: Type.Unknown(),
            fee_recipient: ExecutionAddressSchema,
            state_root: RootSchema,
            receipts_root: RootSchema,
            logs_bloom: Type.Unknown(),
            prev_randao: Type.Unknown(),
            block_number: Uint64Schema,
            gas_limit: Uint64Schema,
            gas_used: Uint64Schema,
            timestamp: Uint64Schema,
            extra_data: Type.Unknown(),
            base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
            blob_gas_used: Uint64Schema,
            excess_blob_gas: Uint64Schema,
            block_hash: Type.Unknown(),
          },
          {
            description:
              'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayload) object from the CL Deneb spec.',
          },
        ),
        Type.Object({ transactions_root: RootSchema, withdrawals_root: RootSchema }),
      ],
      {
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayloadheader) object from the CL Deneb spec.',
      },
    ),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: Type.Array(Type.Unknown(), {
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
    proposer_lookahead: Type.Array(Uint64Schema, { minItems: 64, maxItems: 64 }),
  },
  {
    ref: 'Fulu.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/beacon-chain.md#beaconstate) object from the CL Fulu spec.',
  },
)

export type FuluBeaconState = Static<typeof FuluBeaconStateSchema>

export const GloasPendingDepositsSchema = Type.Array(ElectraPendingDepositSchema, {
  ref: 'Gloas.PendingDeposits',
  description: 'Progressive list of pending deposits.',
})

export type GloasPendingDeposits = Static<typeof GloasPendingDepositsSchema>

export const GloasPendingPartialWithdrawalsSchema = Type.Array(
  ElectraPendingPartialWithdrawalSchema,
  {
    ref: 'Gloas.PendingPartialWithdrawals',
    description: 'Progressive list of pending partial withdrawals.',
  },
)

export type GloasPendingPartialWithdrawals = Static<typeof GloasPendingPartialWithdrawalsSchema>

export const GloasPendingConsolidationsSchema = Type.Array(ElectraPendingConsolidationSchema, {
  ref: 'Gloas.PendingConsolidations',
  description: 'Progressive list of pending consolidations.',
})

export type GloasPendingConsolidations = Static<typeof GloasPendingConsolidationsSchema>

export const GloasBuilderPendingWithdrawalSchema = Type.Object(
  { fee_recipient: ExecutionAddressSchema, amount: Uint64Schema, builder_index: Uint64Schema },
  {
    ref: 'Gloas.BuilderPendingWithdrawal',
    description:
      'The [`BuilderPendingWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingwithdrawal) object from the CL Gloas spec.',
  },
)

export type GloasBuilderPendingWithdrawal = Static<typeof GloasBuilderPendingWithdrawalSchema>

export const GloasBuilderPendingPaymentSchema = Type.Object(
  {
    weight: Uint64Schema,
    withdrawal: GloasBuilderPendingWithdrawalSchema,
    proposer_index: Uint64Schema,
  },
  {
    ref: 'Gloas.BuilderPendingPayment',
    description:
      'The [`BuilderPendingPayment`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingpayment) object from the CL Gloas spec.',
  },
)

export type GloasBuilderPendingPayment = Static<typeof GloasBuilderPendingPaymentSchema>

export const GloasBuilderPendingPaymentsSchema = Type.Array(GloasBuilderPendingPaymentSchema, {
  ref: 'Gloas.BuilderPendingPayments',
  minItems: 64,
  maxItems: 64,
  description: 'Fixed vector of pending builder payments covering two epochs.',
})

export type GloasBuilderPendingPayments = Static<typeof GloasBuilderPendingPaymentsSchema>

export const GloasBuilderPendingWithdrawalsSchema = Type.Array(
  GloasBuilderPendingWithdrawalSchema,
  {
    ref: 'Gloas.BuilderPendingWithdrawals',
    description: 'Progressive list of pending builder withdrawals.',
  },
)

export type GloasBuilderPendingWithdrawals = Static<typeof GloasBuilderPendingWithdrawalsSchema>

export const GloasExecutionPayloadBidSchema = Type.Object(
  {
    parent_block_hash: Type.Unknown(),
    parent_block_root: RootSchema,
    block_hash: Type.Unknown(),
    prev_randao: Type.Unknown(),
    fee_recipient: ExecutionAddressSchema,
    gas_limit: Uint64Schema,
    builder_index: Uint64Schema,
    slot: Uint64Schema,
    value: Uint64Schema,
    execution_payment: Uint64Schema,
    blob_kzg_commitments: Type.Array(Type.Unknown(), { maxItems: 4096 }),
    execution_requests_root: RootSchema,
  },
  {
    ref: 'Gloas.ExecutionPayloadBid',
    description:
      'The [`ExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadbid) object from the CL Gloas spec.',
  },
)

export type GloasExecutionPayloadBid = Static<typeof GloasExecutionPayloadBidSchema>

export const GloasPayloadTimelinessCommitteeSchema = Type.Array(Uint64Schema, {
  ref: 'Gloas.PayloadTimelinessCommittee',
  minItems: 512,
  maxItems: 512,
  description:
    'The [`PayloadTimelinessCommittee`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-payloadtimelinesscommittee) vector from the CL Gloas spec. Validator indices are in committee order and may contain duplicates.',
})

export type GloasPayloadTimelinessCommittee = Static<typeof GloasPayloadTimelinessCommitteeSchema>

export const GloasBeaconStateSchema = Type.Object(
  {
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: Type.Intersect([Type.Unknown(), Type.Object({ body_root: RootSchema })], {
      description:
        'The [`BeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockheader) object from the CL spec.',
    }),
    block_roots: Type.Array(RootSchema, {
      minItems: 8192,
      maxItems: 8192,
      description: 'Fixed vector of 8192 roots.',
    }),
    state_roots: Type.Array(RootSchema, {
      minItems: 8192,
      maxItems: 8192,
      description: 'Fixed vector of 8192 roots.',
    }),
    historical_roots: Type.Array(RootSchema, {
      maxItems: 16777216,
      description:
        'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by `historical_summaries`.',
    }),
    eth1_data: Type.Object(
      { deposit_root: RootSchema, deposit_count: Uint64Schema, block_hash: Type.Unknown() },
      {
        description:
          'The [`Eth1Data`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#eth1data) object from the CL spec.',
      },
    ),
    eth1_data_votes: Type.Array(Type.Unknown(), {
      maxItems: 2048,
      description: 'Variable length list, maximum 2048 items.',
    }),
    eth1_deposit_index: Uint64Schema,
    validators: Type.Array(Type.Unknown(), { description: 'Progressive list of validators.' }),
    balances: Type.Array(Uint64Schema, {
      description: 'Progressive list of validator balances in gwei.',
    }),
    randao_mixes: Type.Array(
      Type.String({
        pattern: '^0x[a-fA-F0-9]{64}$',
        examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
      }),
      { minItems: 65536, maxItems: 65536, description: 'Fixed vector of 65536 roots.' },
    ),
    slashings: Type.Array(Uint64Schema, {
      minItems: 8192,
      maxItems: 8192,
      description: 'Fixed vector of 8192 per-epoch slashed effective balance totals.',
    }),
    previous_epoch_participation: Type.Array(Type.Unknown(), {
      description: 'Progressive list of validator participation flags for the previous epoch.',
    }),
    current_epoch_participation: Type.Array(
      Type.String({
        pattern: '^([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5])$',
        description: 'Unsigned 8 bit integer, max value 255',
        examples: ['0'],
      }),
      { description: 'Progressive list of validator participation flags for the current epoch.' },
    ),
    justification_bits: Type.String({
      pattern: '^0x[a-fA-F0-9]{2,}$',
      description: 'Bit set for every recent justified epoch.',
      examples: ['0x01'],
    }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: Type.Array(Uint64Schema, {
      description: 'Progressive list of per-validator inactivity scores.',
    }),
    current_sync_committee: Type.Unknown(),
    next_sync_committee: Type.Object({
      pubkeys: Type.Array(Type.Unknown(), { minItems: 512, maxItems: 512 }),
      aggregate_pubkey: Type.Unknown(),
    }),
    latest_block_hash: Type.String({
      pattern: '^0x[a-fA-F0-9]{64}$',
      examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
    }),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: Type.Array(
      Type.Object(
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
    proposer_lookahead: Type.Array(Uint64Schema, {
      minItems: 64,
      maxItems: 64,
      description: 'Fixed vector of proposer indices for the current and next epoch.',
    }),
    builders: Type.Array(GloasBuilderSchema, { description: 'Progressive list of builders.' }),
    next_withdrawal_builder_index: Uint64Schema,
    execution_payload_availability: Type.Unknown(),
    builder_pending_payments: GloasBuilderPendingPaymentsSchema,
    builder_pending_withdrawals: GloasBuilderPendingWithdrawalsSchema,
    latest_execution_payload_bid: GloasExecutionPayloadBidSchema,
    payload_expected_withdrawals: Type.Array(CapellaWithdrawalSchema, {
      maxItems: 16,
      description: 'Progressive list of withdrawals expected in the next execution payload.',
    }),
    ptc_window: Type.Array(GloasPayloadTimelinessCommitteeSchema, {
      minItems: 96,
      maxItems: 96,
      description: 'Fixed vector of 96 payload-timeliness committees.',
    }),
  },
  {
    ref: 'Gloas.BeaconState',
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconstate) object from the CL Gloas spec.',
  },
)

export type GloasBeaconState = Static<typeof GloasBeaconStateSchema>

export const GloasLightClientBootstrapSchema = Type.Object(
  {
    header: Type.Object(
      {
        beacon: Type.Unknown(),
        execution_block_hash: Type.Unknown(),
        execution_branch: Type.Array(RootSchema, {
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
    current_sync_committee: Type.Unknown(),
    current_sync_committee_branch: Type.Array(RootSchema, {
      minItems: 11,
      maxItems: 11,
      description:
        'Merkle proof consisting of [`floorlog2(CURRENT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
  },
  { ref: 'Gloas.LightClientBootstrap' },
)

export type GloasLightClientBootstrap = Static<typeof GloasLightClientBootstrapSchema>

export const GloasLightClientUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    next_sync_committee: Type.Unknown(),
    next_sync_committee_branch: Type.Array(RootSchema, {
      minItems: 11,
      maxItems: 11,
      description:
        'Merkle proof consisting of [`floorlog2(NEXT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Unknown(),
    sync_aggregate: Type.Unknown(),
    signature_slot: Uint64Schema,
  },
  { ref: 'Gloas.LightClientUpdate' },
)

export type GloasLightClientUpdate = Static<typeof GloasLightClientUpdateSchema>

export const GloasLightClientFinalityUpdateSchema = Type.Object(
  {
    attested_header: Type.Unknown(),
    finalized_header: Type.Unknown(),
    finality_branch: Type.Array(RootSchema, {
      minItems: 9,
      maxItems: 9,
      description:
        'Merkle proof consisting of [`floorlog2(FINALIZED_ROOT_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
    sync_aggregate: Type.Object(
      { sync_committee_bits: Type.Unknown(), sync_committee_signature: SignatureSchema },
      {
        description:
          'The [`SyncAggregate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#syncaggregate) object from the CL Altair spec.',
      },
    ),
    signature_slot: Uint64Schema,
  },
  { ref: 'Gloas.LightClientFinalityUpdate' },
)

export type GloasLightClientFinalityUpdate = Static<typeof GloasLightClientFinalityUpdateSchema>

export const GloasLightClientOptimisticUpdateSchema = Type.Object(
  { attested_header: Type.Unknown(), sync_aggregate: Type.Unknown(), signature_slot: Uint64Schema },
  { ref: 'Gloas.LightClientOptimisticUpdate' },
)

export type GloasLightClientOptimisticUpdate = Static<typeof GloasLightClientOptimisticUpdateSchema>

export const GloasAttesterSlashingSchema = Type.Object(
  {
    attestation_1: Type.Object(
      {
        attesting_indices: Type.Array(Uint64Schema, {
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
    attestation_2: Type.Unknown(),
  },
  {
    ref: 'Gloas.AttesterSlashing',
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
  },
)

export type GloasAttesterSlashing = Static<typeof GloasAttesterSlashingSchema>

export const GloasAttestationSchema = Type.Object(
  {
    aggregation_bits: Type.Unknown(),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema,
    committee_bits: Type.Unknown(),
  },
  {
    ref: 'Gloas.Attestation',
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#attestation) object from the CL Gloas spec.',
  },
)

export type GloasAttestation = Static<typeof GloasAttestationSchema>

export const GloasSignedExecutionPayloadBidSchema = Type.Object(
  { message: GloasExecutionPayloadBidSchema, signature: SignatureSchema },
  {
    ref: 'Gloas.SignedExecutionPayloadBid',
    description:
      'The [`SignedExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadbid) object from the CL Gloas spec.',
  },
)

export type GloasSignedExecutionPayloadBid = Static<typeof GloasSignedExecutionPayloadBidSchema>

export const GloasPayloadAttestationDataSchema = Type.Object(
  {
    beacon_block_root: RootSchema,
    slot: Uint64Schema,
    payload_present: Type.Boolean({
      description:
        'True if a `SignedExecutionPayloadEnvelope` has been seen referencing this block',
    }),
    blob_data_available: Type.Boolean({
      description: 'True if blob data is available for this block',
    }),
  },
  {
    ref: 'Gloas.PayloadAttestationData',
    description:
      'The [`PayloadAttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationdata) object from the CL Gloas spec.',
  },
)

export type GloasPayloadAttestationData = Static<typeof GloasPayloadAttestationDataSchema>

export const GloasPayloadAttestationSchema = Type.Object(
  {
    aggregation_bits: Type.Unknown(),
    data: GloasPayloadAttestationDataSchema,
    signature: SignatureSchema,
  },
  {
    ref: 'Gloas.PayloadAttestation',
    description:
      'The [`PayloadAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestation) object from the CL Gloas spec.',
  },
)

export type GloasPayloadAttestation = Static<typeof GloasPayloadAttestationSchema>

export const GloasBeaconBlockSchema = Type.Intersect(
  [
    Type.Object({
      slot: Uint64Schema,
      proposer_index: Uint64Schema,
      parent_root: RootSchema,
      state_root: RootSchema,
    }),
    Type.Object({
      body: Type.Object(
        {
          randao_reveal: SignatureSchema,
          eth1_data: Type.Unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: Type.Array(Phase0ProposerSlashingSchema, { maxItems: 16 }),
          attester_slashings: Type.Array(GloasAttesterSlashingSchema, { maxItems: 1 }),
          attestations: Type.Array(GloasAttestationSchema, { maxItems: 8 }),
          deposits: Type.Array(
            Type.Object(
              {
                proof: Type.Array(RootSchema, {
                  minItems: 33,
                  maxItems: 33,
                  description: 'Branch in the deposit tree.',
                }),
                data: Type.Object(
                  {
                    pubkey: Type.Unknown(),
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
          voluntary_exits: Type.Array(Phase0SignedVoluntaryExitSchema, { maxItems: 16 }),
          sync_aggregate: Type.Unknown(),
          bls_to_execution_changes: Type.Array(CapellaSignedBLSToExecutionChangeSchema, {
            maxItems: 16,
          }),
          signed_execution_payload_bid: GloasSignedExecutionPayloadBidSchema,
          payload_attestations: Type.Array(GloasPayloadAttestationSchema, {
            maxItems: 4,
            description: 'Payload attestations for the parent beacon block.',
          }),
          parent_execution_requests: Type.Unknown(),
        },
        {
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconblockbody) object from the CL Gloas spec.',
        },
      ),
    }),
  ],
  {
    ref: 'Gloas.BeaconBlock',
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#beaconblock) object from the CL Gloas spec.',
  },
)

export type GloasBeaconBlock = Static<typeof GloasBeaconBlockSchema>

export const GloasSignedBeaconBlockSchema = Type.Object(
  { message: GloasBeaconBlockSchema, signature: SignatureSchema },
  {
    ref: 'Gloas.SignedBeaconBlock',
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Gloas spec.',
  },
)

export type GloasSignedBeaconBlock = Static<typeof GloasSignedBeaconBlockSchema>

export const GloasExecutionPayloadSchema = Type.Object(
  {
    parent_hash: Type.Unknown(),
    fee_recipient: ExecutionAddressSchema,
    state_root: Type.Unknown(),
    receipts_root: Type.Unknown(),
    logs_bloom: Type.String({
      pattern: '^0x[a-fA-F0-9]{512}$',
      examples: [
        '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
      ],
    }),
    prev_randao: Type.Unknown(),
    block_number: Uint64Schema,
    gas_limit: Uint64Schema,
    gas_used: Uint64Schema,
    timestamp: Uint64Schema,
    extra_data: Type.String({
      pattern: '^0x[a-fA-F0-9]{0,64}$',
      description: 'Extra data on the execution (Ethereum 1) network.',
      examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
    }),
    base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
    block_hash: Type.Unknown(),
    transactions: Type.Array(
      Type.String({
        pattern: '^0x([a-fA-F0-9]{2})*$',
        description: 'A transaction encoded as a `ProgressiveByteList`.',
        examples: [
          '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
        ],
      }),
      { maxItems: 1048576, description: 'Progressive list of transactions.' },
    ),
    withdrawals: Type.Array(CapellaWithdrawalSchema, {
      maxItems: 16,
      description: 'Progressive list of withdrawals.',
    }),
    blob_gas_used: Uint64Schema,
    excess_blob_gas: Uint64Schema,
    block_access_list: Type.String({
      pattern: '^0x([a-fA-F0-9]{2})*$',
      description:
        'RLP encoded `BlockAccessList` represented as a `ProgressiveByteList`, as defined in [EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)',
      examples: ['0xe5e494abcf8e0d4e9587369b2301d0790347320302cc09c0c0cac90187b1a2bc2ec50000c0c0'],
    }),
    slot_number: Uint64Schema,
  },
  {
    ref: 'Gloas.ExecutionPayload',
    description:
      'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayload) object from the CL Gloas spec.',
  },
)

export type GloasExecutionPayload = Static<typeof GloasExecutionPayloadSchema>

export const GloasExecutionPayloadEnvelopeSchema = Type.Object(
  {
    payload: GloasExecutionPayloadSchema,
    execution_requests: Type.Object(
      {
        deposits: Type.Array(
          Type.Object(
            {
              pubkey: Type.Unknown(),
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
        withdrawals: Type.Array(
          Type.Object(
            {
              source_address: ExecutionAddressSchema,
              validator_pubkey: Type.Unknown(),
              amount: Uint64Schema,
            },
            {
              description:
                'The [`WithdrawalRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#withdrawalrequest) object from the CL Electra spec.',
            },
          ),
          { maxItems: 16, description: 'Progressive list of withdrawal requests.' },
        ),
        consolidations: Type.Array(
          Type.Object(
            {
              source_address: ExecutionAddressSchema,
              source_pubkey: Type.Unknown(),
              target_pubkey: Type.Unknown(),
            },
            {
              description:
                'The [`ConsolidationRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#consolidationrequest) object from the CL Electra spec.',
            },
          ),
          { maxItems: 2, description: 'Progressive list of consolidation requests.' },
        ),
        builder_deposits: Type.Array(
          Type.Object(
            {
              pubkey: Type.Unknown(),
              withdrawal_credentials: Type.Unknown(),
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
        builder_exits: Type.Array(
          Type.Object(
            { source_address: ExecutionAddressSchema, pubkey: Type.Unknown() },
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
    ref: 'Gloas.ExecutionPayloadEnvelope',
    description:
      'The [`ExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadenvelope) object from the CL Gloas spec.',
  },
)

export type GloasExecutionPayloadEnvelope = Static<typeof GloasExecutionPayloadEnvelopeSchema>

export const GloasBlockContentsSchema = Type.Object(
  {
    block: GloasBeaconBlockSchema,
    execution_payload_envelope: GloasExecutionPayloadEnvelopeSchema,
    kzg_proofs: Type.Unknown(),
    blobs: BlobsSchema,
  },
  {
    ref: 'Gloas.BlockContents',
    description:
      'Block contents for self-building, including the execution payload envelope\nand blobs. This enables stateless failover to another beacon node for publishing,\nas all required data is returned in a single response.\n',
  },
)

export type GloasBlockContents = Static<typeof GloasBlockContentsSchema>

export const GloasSignedExecutionPayloadEnvelopeSchema = Type.Object(
  { message: GloasExecutionPayloadEnvelopeSchema, signature: SignatureSchema },
  {
    ref: 'Gloas.SignedExecutionPayloadEnvelope',
    description:
      'The [`SignedExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadenvelope) object from the CL Gloas spec.',
  },
)

export type GloasSignedExecutionPayloadEnvelope = Static<
  typeof GloasSignedExecutionPayloadEnvelopeSchema
>

export const GloasSignedExecutionPayloadEnvelopeContentsSchema = Type.Object(
  {
    signed_execution_payload_envelope: GloasSignedExecutionPayloadEnvelopeSchema,
    kzg_proofs: Type.Array(
      Type.String({
        pattern: '^0x[a-fA-F0-9]{96}$',
        description:
          'A G1 curve point. Used for verifying that the `KZGCommitment` for a given `Blob` is correct.',
      }),
      { minItems: 0, maxItems: 524288 },
    ),
    blobs: BlobsSchema,
  },
  {
    ref: 'Gloas.SignedExecutionPayloadEnvelopeContents',
    description:
      'Signed execution payload envelope bundled with blobs and KZG proofs for stateless\npublishing. Used when the validator client publishes to a beacon node that does not\nhave the blobs cached (e.g. multi-BN setups, distributed validators, failover).\n',
  },
)

export type GloasSignedExecutionPayloadEnvelopeContents = Static<
  typeof GloasSignedExecutionPayloadEnvelopeContentsSchema
>

export const GloasPayloadAttestationMessageSchema = Type.Object(
  {
    validator_index: Uint64Schema,
    data: GloasPayloadAttestationDataSchema,
    signature: SignatureSchema,
  },
  {
    ref: 'Gloas.PayloadAttestationMessage',
    description:
      'The [`PayloadAttestationMessage`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationmessage) object from the CL Gloas spec.',
  },
)

export type GloasPayloadAttestationMessage = Static<typeof GloasPayloadAttestationMessageSchema>

export const GloasSignedAggregateAndProofSchema = Type.Object(
  {
    message: Type.Intersect([
      Type.Object(
        { aggregator_index: Uint64Schema, aggregate: GloasAttestationSchema },
        {
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#aggregateandproof) without selection_proof',
        },
      ),
      Type.Object({ selection_proof: SignatureSchema }),
    ]),
    signature: SignatureSchema,
  },
  {
    ref: 'Gloas.SignedAggregateAndProof',
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#signedaggregateandproof) object',
  },
)

export type GloasSignedAggregateAndProof = Static<typeof GloasSignedAggregateAndProofSchema>

export const GloasProposerPreferencesSchema = Type.Object(
  {
    dependent_root: RootSchema,
    proposal_slot: Uint64Schema,
    validator_index: Uint64Schema,
    fee_recipient: ExecutionAddressSchema,
    target_gas_limit: Uint64Schema,
  },
  {
    ref: 'Gloas.ProposerPreferences',
    description:
      'The [`ProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-proposerpreferences) object from the CL Gloas spec.',
  },
)

export type GloasProposerPreferences = Static<typeof GloasProposerPreferencesSchema>

export const GloasSignedProposerPreferencesSchema = Type.Object(
  { message: GloasProposerPreferencesSchema, signature: SignatureSchema },
  {
    ref: 'Gloas.SignedProposerPreferences',
    description:
      'The [`SignedProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-signedproposerpreferences) object from the CL Gloas spec.',
  },
)

export type GloasSignedProposerPreferences = Static<typeof GloasSignedProposerPreferencesSchema>

export const FuluBlockContentsSchema = Type.Object(
  {
    block: Type.Intersect(
      [
        Type.Unknown(),
        Type.Object({
          body: Type.Intersect([
            Type.Unknown(),
            Type.Object({
              execution_payload: Type.Intersect([
                Paths1eth1v21beacon1blindedBlocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayloadHeaderAllOf0,
                Type.Object({ transactions: Type.Unknown(), withdrawals: Type.Unknown() }),
              ]),
              execution_requests: Type.Unknown(),
            }),
          ]),
        }),
      ],
      {
        description:
          'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec.',
      },
    ),
    kzg_proofs: Type.Unknown(),
    blobs: BlobsSchema,
  },
  {
    ref: 'Fulu.BlockContents',
    description: 'The required object for block production according to the Fulu CL spec.',
  },
)

export type FuluBlockContents = Static<typeof FuluBlockContentsSchema>

export const FuluSignedBlockContentsSchema = Type.Object(
  { signed_block: ElectraSignedBeaconBlockSchema, kzg_proofs: Type.Unknown(), blobs: BlobsSchema },
  {
    ref: 'Fulu.SignedBlockContents',
    description:
      'The required signed components of block production according to the Fulu CL spec.',
  },
)

export type FuluSignedBlockContents = Static<typeof FuluSignedBlockContentsSchema>

export const FuluDataColumnSidecarsSchema = Type.Array(
  Type.Object(
    {
      index: Uint64Schema,
      column: Type.Array(Type.Unknown(), { minItems: 0, maxItems: 4096 }),
      kzg_commitments: Type.Array(
        Type.String({
          pattern: '^0x[a-fA-F0-9]{96}$',
          description:
            'A G1 curve point. Same as BLS standard "is valid pubkey" check but also allows `0x00..00` for point-at-infinity',
          examples: [
            '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
          ],
        }),
        { minItems: 0, maxItems: 4096 },
      ),
      kzg_proofs: Type.Array(
        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
        { minItems: 0, maxItems: 4096 },
      ),
      signed_block_header: Phase0SignedBeaconBlockHeaderSchema,
      kzg_commitments_inclusion_proof: Type.Array(Type.Unknown(), { minItems: 4, maxItems: 4 }),
    },
    {
      description:
        'A [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/das-core.md#datacolumnsidecar) as defined in the Fulu consensus spec.',
    },
  ),
  { ref: 'Fulu.DataColumnSidecars', minItems: 0, maxItems: 128 },
)

export type FuluDataColumnSidecars = Static<typeof FuluDataColumnSidecarsSchema>

export const GloasDataColumnSidecarsSchema = Type.Array(
  Type.Object(
    {
      index: Uint64Schema,
      column: Type.Array(
        Type.String({
          pattern: '^0x[a-fA-F0-9]{4096}$',
          description:
            'A data column is `FIELD_ELEMENTS_PER_CELL * size_of(BLSFieldElement) = 64 * 32 = 2048` bytes (`DATA`) representing a Cell as defined in Fulu',
        }),
        { maxItems: 4096, description: 'Progressive list of cells.' },
      ),
      kzg_proofs: Type.Array(
        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
        { maxItems: 4096, description: 'Progressive list of KZG proofs.' },
      ),
      slot: Uint64Schema,
      beacon_block_root: RootSchema,
    },
    {
      description:
        'The [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#modified-datacolumnsidecar) object from the CL Gloas spec.',
    },
  ),
  { ref: 'Gloas.DataColumnSidecars', minItems: 0, maxItems: 128 },
)

export type GloasDataColumnSidecars = Static<typeof GloasDataColumnSidecarsSchema>

export const GloasBuilderRequestAuthSchema = Type.Object(
  {
    data: Type.String({
      pattern: '^0x(?:[a-fA-F0-9]{2}){1,4096}$',
      description:
        "Opaque authentication data unique to the builder, agreed upon out of band. The meaning of\nthe up to `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes is left to the two parties; the builder checks the\nexact bytes when it verifies. When no value has been agreed out of band, implementations\nSHOULD default to the builder's hostname derived from its URL, see\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data),\nso proposers with no prior relationship can construct an identical `data`\ndeterministically. A zero-length `data` is invalid.\n",
      examples: ['0x1234567890abcdef'],
    }),
    slot: Type.Intersect([
      Uint64Schema,
      Type.Any({ description: 'The proposal slot this request is authorized for.' }),
    ]),
  },
  {
    ref: 'Gloas.BuilderRequestAuth',
    description:
      'The [`BuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#builderrequestauth) object from the Builder API Gloas spec.',
  },
)

export type GloasBuilderRequestAuth = Static<typeof GloasBuilderRequestAuthSchema>

export const GloasSignedBuilderRequestAuthSchema = Type.Object(
  { message: GloasBuilderRequestAuthSchema, signature: SignatureSchema },
  {
    ref: 'Gloas.SignedBuilderRequestAuth',
    description:
      'The [`SignedBuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#signedbuilderrequestauth) object from the Builder API Gloas spec.',
  },
)

export type GloasSignedBuilderRequestAuth = Static<typeof GloasSignedBuilderRequestAuthSchema>

export const GloasBuilderEntrySchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      maxLength: 2048,
      description: "Where this entry's bid request is sent.",
      examples: ['https://builder.example.com'],
    }),
    auth: Type.Intersect([
      GloasSignedBuilderRequestAuthSchema,
      Type.Any({
        description:
          "Authenticates this entry's bid request to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.",
      }),
    ]),
    builder_pubkeys: Type.Array(
      Type.Intersect([Type.Unknown(), Type.Any({ description: "A builder's BLS public key." })]),
      {
        maxItems: 64,
        description:
          'The builder BLS public keys this entry accepts bids from. Empty accepts any builder; otherwise a bid not signed by one of them MUST NOT be accepted.',
      },
    ),
    max_execution_payment: Type.Intersect([
      Uint64Schema,
      Type.Any({
        description:
          "Cap, in Gwei, on the `execution_payment` counted. The builder's bid is valued at `value` plus `min(execution_payment, max_execution_payment)`, for both the `min_bid` floor and the bid weighting. A builder with stored preferences MUST NOT set `execution_payment` above it, per the builder-specs.",
        examples: ['1000000000'],
      }),
    ]),
    min_bid: Type.Intersect([
      Uint64Schema,
      Type.Any({
        description:
          'Minimum total payment, in Gwei, accepted from this builder. A bid whose `value` plus counted `execution_payment` (see `max_execution_payment`) is below this MUST be rejected.',
        examples: ['10000000'],
      }),
    ]),
    builder_boost_factor: Type.Intersect([
      Uint64Schema,
      Type.Any({
        description:
          "Percentage multiplier applied to this builder's bid once it has passed the `min_bid`\ncheck. Its weighted value is `builder_boost_factor * builder_bid_value`, where\n`builder_bid_value` is the bid's `value` plus `min(execution_payment, max_execution_payment)`.\nThe sum saturates at `2**64 - 1`, so the weighted value fits in 128 bits.\n\nBids are compared by weighted value. Against the local payload, the local value is\nweighted by `100`, so a factor below `100` favors the local payload and one above\n`100` favors this builder.\n\nServers must support the following values, which encode common preferences:\n\n* `builder_boost_factor=0`: prefer the local payload unless an error makes it unviable.\n* `builder_boost_factor=100`: profit maximization mode; choose whichever pays more.\n* `builder_boost_factor=2**64 - 1`: prefer this builder unless an error or health check\n  makes it unviable.\n\nServers should compute weighted values without overflow or loss of precision.\n",
        examples: ['100'],
      }),
    ]),
  },
  {
    ref: 'Gloas.BuilderEntry',
    description:
      "A per-builder input the validator client supplies on a block-production request.\n\nEach entry is a bid request sent to its `url`, authenticated by its `auth`, which the\nbuilder requires on every request. No two entries may share both their `url` and their\n`auth`'s `data`, and one request is made per entry, so several MAY share a `url` with\ndifferent `data`.\n\n`auth` is the `SignedBuilderRequestAuth` object from the Builder API Gloas spec.\n\nA `BuilderEntry` never reaches a builder, so it has no Builder API definition. Its SSZ\ncontainer and constants are:\n\n    MAX_BUILDER_ENTRIES = 64\n    MAX_BUILDER_URL_SIZE = 2048\n    MAX_BUILDER_PUBKEYS = 64\n\n    class BuilderEntry(Container):\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        builder_pubkeys: List[BLSPubkey, MAX_BUILDER_PUBKEYS]\n        max_execution_payment: Gwei\n        min_bid: Gwei\n        builder_boost_factor: uint64\n\nIn either encoding, a zero-length `url` is invalid.\n",
  },
)

export type GloasBuilderEntry = Static<typeof GloasBuilderEntrySchema>

export const GloasBuilderConfigSchema = Type.Object(
  {
    min_bid: Type.Intersect([
      Uint64Schema,
      Type.Any({
        description:
          'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
        examples: ['10000000'],
      }),
    ]),
    builder_boost_factor: Type.Intersect([
      Uint64Schema,
      Type.Any({
        description:
          "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
        examples: ['100'],
      }),
    ]),
    builders: Type.Array(GloasBuilderEntrySchema, {
      maxItems: 64,
      description:
        'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
    }),
  },
  {
    ref: 'Gloas.BuilderConfig',
    description:
      'The resolved per-key builder config the validator client sends on a block-production request.\nEntries arrive fully resolved, so a requested bid is governed by its own `BuilderEntry`; the\ntop-level `min_bid` and `builder_boost_factor` apply to bids received over p2p.\n\nIts SSZ container is:\n\n    class BuilderConfig(Container):\n        min_bid: Gwei\n        builder_boost_factor: uint64\n        builders: List[BuilderEntry, MAX_BUILDER_ENTRIES]\n',
  },
)

export type GloasBuilderConfig = Static<typeof GloasBuilderConfigSchema>

export const GloasBuilderPreferencesEntrySchema = Type.Object(
  {
    proposer_pubkey: Type.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._",
      examples: [
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      ],
    }),
    url: Type.String({
      format: 'uri',
      maxLength: 2048,
      description:
        "The URL this entry's preferences are submitted to. Multiple entries MAY share a `url`; the beacon node makes one submission per entry.",
      examples: ['https://builder.example.com'],
    }),
    auth: GloasSignedBuilderRequestAuthSchema,
    max_execution_payment: Type.Intersect([
      Uint64Schema,
      Type.Any({
        description:
          'Maximum execution-layer payment, in Gwei, submitted to this builder so it can shape its bid.',
        examples: ['1000000000'],
      }),
    ]),
  },
  {
    ref: 'Gloas.BuilderPreferencesEntry',
    description:
      "A per-builder preference the validator client asks the beacon node to submit ahead of the bid\nrequest, one entry per builder per proposer. A single submission batches these across the\nvalidator client's proposers, so each entry names the proposer it belongs to in\n`proposer_pubkey`. It is a dedicated type, distinct from the block-production `BuilderEntry`.\n\nThe entry pairs the beacon node's routing with the payload the builder receives, so like\n`BuilderEntry` it has no Builder API definition. Its SSZ container uses that type's constants\nand the `SignedBuilderRequestAuth` object from the Builder API Gloas spec:\n\n    class BuilderPreferencesEntry(Container):\n        proposer_pubkey: BLSPubkey  # the proposer these preferences belong to\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        max_execution_payment: Gwei\n\nIn either encoding, a zero-length `url` is invalid.\n",
  },
)

export type GloasBuilderPreferencesEntry = Static<typeof GloasBuilderPreferencesEntrySchema>

export const ExtraDataSchema = Type.Object(
  {},
  {
    ref: 'ExtraData',
    description:
      'Extra data that may differ between clients, or an empty object if none is provided.',
  },
)

export type ExtraData = Static<typeof ExtraDataSchema>

export const NodeSchema = Type.Object(
  {
    slot: Uint64Schema,
    block_root: RootSchema,
    parent_root: RootSchema,
    justified_epoch: Uint64Schema,
    finalized_epoch: Uint64Schema,
    weight: Uint64Schema,
    validity: Type.Union([
      Type.Literal('valid'),
      Type.Literal('invalid'),
      Type.Literal('optimistic'),
    ]),
    execution_block_hash: Type.Unknown(),
    extra_data: Type.Optional(ExtraDataSchema),
  },
  { ref: 'Node', description: 'fork choice node attributes' },
)

export type Node = Static<typeof NodeSchema>

export const NodeV2Schema = Type.Object(
  {
    slot: Uint64Schema,
    block_root: RootSchema,
    payload_status: Type.Union(
      [Type.Literal('pending'), Type.Literal('empty'), Type.Literal('full')],
      {
        description:
          "- `pending`: the parent of this block's `empty` and `full` nodes. This node remains after the payload is received.\n- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n",
      },
    ),
    parent_root: RootSchema,
    parent_payload_status: Type.Union(
      [
        Type.Null(),
        Type.Union([Type.Literal('pending'), Type.Literal('empty'), Type.Literal('full')]),
      ],
      {
        description:
          'The payload status of the parent fork choice node. Null if the parent is not retained in the fork choice tree.',
      },
    ),
    justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    weight: Uint64Schema,
    validity: Type.Union(
      [Type.Literal('valid'), Type.Literal('invalid'), Type.Literal('optimistic')],
      { description: 'The execution validity of the chain ending at `execution_block_hash`.' },
    ),
    execution_block_hash: Type.Unknown(),
    payload_attester_count: Uint64Schema,
    payload_availability_yes_count: Uint64Schema,
    payload_data_availability_yes_count: Uint64Schema,
    extra_data: ExtraDataSchema,
  },
  {
    ref: 'NodeV2',
    description: 'A fork choice node, identified by its block root and payload status.',
  },
)

export type NodeV2 = Static<typeof NodeV2Schema>

export const SyncCommitteeRewardsSchema = Type.Array(
  Type.Object(
    {
      validator_index: Uint64Schema,
      reward: Type.String({
        description: 'sync committee reward in gwei for the validator',
        examples: ['2000'],
      }),
    },
    { description: 'Rewards info for a single sync committee member' },
  ),
  { ref: 'SyncCommitteeRewards', description: 'Rewards info for sync committee members' },
)

export type SyncCommitteeRewards = Static<typeof SyncCommitteeRewardsSchema>

export const BlockRewardsSchema = Type.Object(
  {
    proposer_index: Uint64Schema,
    total: Uint64Schema,
    attestations: Uint64Schema,
    sync_aggregate: Uint64Schema,
    proposer_slashings: Uint64Schema,
    attester_slashings: Uint64Schema,
  },
  { ref: 'BlockRewards', description: 'Rewards info for a single block' },
)

export type BlockRewards = Static<typeof BlockRewardsSchema>

export const AttestationsRewardsSchema = Type.Object(
  {
    ideal_rewards: Type.Array(
      Type.Object(
        {
          effective_balance: Uint64Schema,
          head: Type.Unknown(),
          target: Type.Unknown(),
          source: Type.Unknown(),
          inclusion_delay: Type.Optional(Uint64Schema),
          inactivity: Type.Unknown(),
        },
        { description: 'Ideal rewards info for a single attestation' },
      ),
    ),
    total_rewards: Type.Array(
      Type.Object(
        {
          validator_index: Uint64Schema,
          head: Type.Unknown(),
          target: Type.Unknown(),
          source: Type.Unknown(),
          inclusion_delay: Type.Optional(Uint64Schema),
          inactivity: Type.Unknown(),
        },
        { description: 'Rewards info for a single attestation' },
      ),
    ),
  },
  { ref: 'AttestationsRewards', description: 'Rewards info for attestations' },
)

export type AttestationsRewards = Static<typeof AttestationsRewardsSchema>

export const StateIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BlockIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BlockRootParamsSchema = resolver(toStandardSchemaV1(RootSchema))
export const SkipRandaoVerificationParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 0, maxLength: 0 })),
)

export const EthConsensusVersionHeaderSchema = resolver(toStandardSchemaV1(ConsensusVersionSchema))
export const EthExecutionPayloadBlindedHeaderSchema = resolver(toStandardSchemaV1(Type.Boolean()))
export const EthExecutionPayloadValueHeaderSchema = resolver(
  toStandardSchemaV1(EthConsensusBlockValueSchemaHeaderSchema),
)
export const EthConsensusBlockValueHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1'] })),
)
export const EthExecutionPayloadIncludedHeaderSchema = resolver(toStandardSchemaV1(Type.Boolean()))

export const InvalidRequestResponse = {
  description: 'Invalid request syntax.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Number({
              description:
                'Either specific error code in case of invalid request or http status code',
              examples: [400],
            }),
            message: Type.String({ description: 'Message describing error' }),
            stacktraces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Optional stacktraces, sent when node is in debug mode',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Number({
              description:
                'Either specific error code in case of invalid request or http status code',
              examples: [404],
            }),
            message: Type.String({ description: 'Message describing error' }),
            stacktraces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Optional stacktraces, sent when node is in debug mode',
              }),
            ),
          }),
        ),
      ),
      example: { code: 404, message: 'Requested item not found' },
    },
  },
}
export const NotAcceptableResponse = {
  description: 'Accepted media type is not supported.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Number({
              description:
                'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
              examples: [406],
            }),
            message: Type.String({ description: 'Message describing error' }),
            stacktraces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Optional stacktraces, sent when node is in debug mode',
              }),
            ),
          }),
        ),
      ),
      example: { code: 406, message: 'Accepted media type not supported' },
    },
  },
}
export const UnsupportedMediaTypeResponse = {
  description: 'Supplied content-type is not supported.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Number({
              description:
                'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
              examples: [415],
            }),
            message: Type.String({ description: 'Message describing error' }),
            stacktraces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Optional stacktraces, sent when node is in debug mode',
              }),
            ),
          }),
        ),
      ),
      example: { code: 415, message: 'Cannot read the supplied content type.' },
    },
  },
}
export const InternalErrorResponse = {
  description: 'Beacon node internal error.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Number({
              description:
                'Either specific error code in case of invalid request or http status code',
              examples: [500],
            }),
            message: Type.String({ description: 'Message describing error' }),
            stacktraces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Optional stacktraces, sent when node is in debug mode',
              }),
            ),
          }),
        ),
      ),
      example: { code: 500, message: 'Internal server error' },
    },
  },
}
export const NotImplementedErrorResponse = {
  description: 'Endpoint not implemented.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Number({
              description:
                'Either specific error code in case of invalid request or http status code',
              examples: [501],
            }),
            message: Type.String({ description: 'Message describing error' }),
            stacktraces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Optional stacktraces, sent when node is in debug mode',
              }),
            ),
          }),
        ),
      ),
      example: { code: 501, message: 'Endpoint not implemented' },
    },
  },
}
export const CurrentlySyncingResponse = {
  description: 'Beacon node is currently syncing, try again later.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Number({
              description:
                'Either specific error code in case of invalid request or http status code',
              examples: [503],
            }),
            message: Type.String({ description: 'Message describing error' }),
            stacktraces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Optional stacktraces, sent when node is in debug mode',
              }),
            ),
          }),
        ),
      ),
      example: {
        code: 503,
        message: 'Beacon node is currently syncing and not serving request on that endpoint',
      },
    },
  },
}
