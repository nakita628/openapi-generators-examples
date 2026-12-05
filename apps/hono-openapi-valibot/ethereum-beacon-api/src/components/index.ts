import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BroadcastValidationSchema = v.pipe(
  v.pipe(
    v.picklist(['gossip', 'consensus', 'consensus_and_equivocation']),
    v.description('Level of validation that must be applied to a block before it is broadcast.'),
  ),
  v.metadata({ ref: 'BroadcastValidation' }),
)

export type BroadcastValidation = v.InferOutput<typeof BroadcastValidationSchema>

export const Uint64Schema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['1'] })),
  v.metadata({ ref: 'Uint64' }),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const ValidatorStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'pending_initialized',
      'pending_queued',
      'active_ongoing',
      'active_exiting',
      'active_slashed',
      'exited_unslashed',
      'exited_slashed',
      'withdrawal_possible',
      'withdrawal_done',
    ]),
    v.description(
      "Possible statuses, where `current_epoch` is the epoch of the state and `balance` is `state.balances[index]`:\n- **pending_initialized** - When the first deposit is processed, but not enough funds are available (or not yet the end of the first epoch) to get validator into the activation queue; `validator.activation_eligibility_epoch == FAR_FUTURE_EPOCH`.\n- **pending_queued** - When validator is waiting to get activated, and have enough funds etc. while in the queue, validator activation epoch keeps changing until it gets to the front and make it through (finalization is a requirement here too); `validator.activation_eligibility_epoch < FAR_FUTURE_EPOCH` and `validator.activation_epoch > current_epoch`.\n- **active_ongoing** - When validator must be attesting, and have not initiated any exit; `validator.activation_epoch <= current_epoch` and `validator.exit_epoch == FAR_FUTURE_EPOCH`.\n- **active_exiting** - When validator is still active, but filed a voluntary request to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `not validator.slashed`.\n- **active_slashed** - When validator is still active, but have a slashed status and is scheduled to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `validator.slashed`.\n- **exited_unslashed** - When validator has reached regular exit epoch, not being slashed, and doesn't have to attest any more, but cannot withdraw yet; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `not validator.slashed`.\n- **exited_slashed** - When validator has reached regular exit epoch, but was slashed, have to wait for a longer withdrawal period; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `validator.slashed`.\n- **withdrawal_possible** - After validator has exited, a while later is permitted to move funds, and is truly out of the system; `validator.withdrawable_epoch <= current_epoch` and `balance != 0`.\n- **withdrawal_done** - (not possible in phase0, except slashing full balance) - actually having moved funds away; `validator.withdrawable_epoch <= current_epoch` and `balance == 0`.\n",
    ),
    v.metadata({ examples: ['active_ongoing'] }),
  ),
  v.metadata({ ref: 'ValidatorStatus' }),
)

export type ValidatorStatus = v.InferOutput<typeof ValidatorStatusSchema>

export const RootSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{64}$/)),
    v.metadata({
      examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
    }),
  ),
  v.metadata({ ref: 'Root' }),
)

export type Root = v.InferOutput<typeof RootSchema>

export const ValidatorResponseSchema = v.pipe(
  v.object({
    index: v.pipe(Uint64Schema, v.description('Index of validator in validator registry.')),
    balance: v.pipe(Uint64Schema, v.description('Current validator balance in gwei.')),
    status: ValidatorStatusSchema,
    validator: v.pipe(
      v.object({
        pubkey: v.unknown(),
        withdrawal_credentials: v.pipe(RootSchema, v.description('Root of withdrawal credentials')),
        effective_balance: v.pipe(Uint64Schema, v.description('Balance at stake in Gwei.')),
        slashed: v.pipe(
          v.boolean(),
          v.description('Was validator slashed (not longer active).'),
          v.metadata({ examples: [false] }),
        ),
        activation_eligibility_epoch: v.pipe(
          Uint64Schema,
          v.description('When criteria for activation were met.'),
        ),
        activation_epoch: v.pipe(
          Uint64Schema,
          v.description("Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated"),
        ),
        exit_epoch: v.pipe(
          Uint64Schema,
          v.description("Epoch when validator exited. 'FAR_FUTURE_EPOCH' if not exited."),
        ),
        withdrawable_epoch: v.pipe(
          Uint64Schema,
          v.description(
            "When validator can withdraw or transfer funds. 'FAR_FUTURE_EPOCH' if not defined",
          ),
        ),
      }),
      v.description(
        'The [`Validator`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#validator) object from the CL spec.',
      ),
    ),
  }),
  v.metadata({ ref: 'ValidatorResponse' }),
)

export type ValidatorResponse = v.InferOutput<typeof ValidatorResponseSchema>

export const ValidatorBalanceResponseSchema = v.pipe(
  v.object({
    index: v.pipe(Uint64Schema, v.description('Index of validator in validator registry.')),
    balance: v.pipe(Uint64Schema, v.description('Current validator balance in gwei.')),
  }),
  v.metadata({ ref: 'ValidatorBalanceResponse' }),
)

export type ValidatorBalanceResponse = v.InferOutput<typeof ValidatorBalanceResponseSchema>

export const ValidatorIdentityResponseSchema = v.pipe(
  v.object({
    index: v.pipe(Uint64Schema, v.description('Index of validator in validator registry.')),
    pubkey: v.pipe(v.unknown(), v.description('Public key of validator.')),
    activation_epoch: v.pipe(
      Uint64Schema,
      v.description("Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated"),
    ),
  }),
  v.metadata({ ref: 'ValidatorIdentityResponse' }),
)

export type ValidatorIdentityResponse = v.InferOutput<typeof ValidatorIdentityResponseSchema>

export const BuilderStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'active', 'exited']),
    v.description(
      'Possible statuses:\n- **pending** - When builder has not exited and is not yet active; `builder.withdrawable_epoch == FAR_FUTURE_EPOCH` and `is_active_builder(state, index)` returns `False`.\n- **active** - When builder is active; `is_active_builder(state, index)` returns `True`, i.e. `builder.deposit_epoch < state.finalized_checkpoint.epoch` and `builder.withdrawable_epoch == FAR_FUTURE_EPOCH`.\n- **exited** - When builder has exited; `builder.withdrawable_epoch != FAR_FUTURE_EPOCH`.\n',
    ),
    v.metadata({ examples: ['active'] }),
  ),
  v.metadata({ ref: 'BuilderStatus' }),
)

export type BuilderStatus = v.InferOutput<typeof BuilderStatusSchema>

export const ExecutionAddressSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
    v.description('An address on the execution (Ethereum 1) network.'),
    v.metadata({ examples: ['0xAbcF8e0d4e9587369b2301D0790347320302cc09'] }),
  ),
  v.metadata({ ref: 'ExecutionAddress' }),
)

export type ExecutionAddress = v.InferOutput<typeof ExecutionAddressSchema>

export const GloasBuilderSchema = v.pipe(
  v.pipe(
    v.object({
      pubkey: v.unknown(),
      version: v.pipe(v.unknown(), v.description('Builder version.')),
      execution_address: v.pipe(
        ExecutionAddressSchema,
        v.description('Execution-layer address that receives builder withdrawals.'),
      ),
      balance: v.pipe(Uint64Schema, v.description('Current builder balance in gwei.')),
      deposit_epoch: v.pipe(
        Uint64Schema,
        v.description('Epoch when the builder deposit was processed.'),
      ),
      withdrawable_epoch: v.pipe(
        Uint64Schema,
        v.description("Epoch when the builder can withdraw. 'FAR_FUTURE_EPOCH' if not exiting."),
      ),
    }),
    v.description(
      'The [`Builder`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builder) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.Builder' }),
)

export type GloasBuilder = v.InferOutput<typeof GloasBuilderSchema>

export const BuilderResponseSchema = v.pipe(
  v.object({
    index: v.pipe(Uint64Schema, v.description('Index of builder in builder registry.')),
    status: BuilderStatusSchema,
    builder: GloasBuilderSchema,
  }),
  v.metadata({ ref: 'BuilderResponse' }),
)

export type BuilderResponse = v.InferOutput<typeof BuilderResponseSchema>

export const CommitteeSchema = v.pipe(
  v.pipe(
    v.object({
      index: v.pipe(Uint64Schema, v.description('Committee index at a slot')),
      slot: Uint64Schema,
      validators: v.pipe(
        v.array(Uint64Schema),
        v.description('List of validator indices assigned to this committee'),
      ),
    }),
    v.description(
      'Group of validators assigned to attest at specific slot and that have the same committee index (shard in phase 1)',
    ),
  ),
  v.metadata({ ref: 'Committee' }),
)

export type Committee = v.InferOutput<typeof CommitteeSchema>

export const AttesterDutySchema = v.pipe(
  v.object({
    pubkey: v.unknown(),
    validator_index: v.pipe(
      Uint64Schema,
      v.description('Index of validator in validator registry'),
    ),
    committee_index: v.pipe(Uint64Schema, v.description('The committee index')),
    committee_length: v.pipe(Uint64Schema, v.description('Number of validators in committee')),
    committees_at_slot: v.pipe(
      Uint64Schema,
      v.description('Number of committees at the provided slot'),
    ),
    validator_committee_index: v.pipe(
      Uint64Schema,
      v.description('Index of validator in committee'),
    ),
    slot: v.pipe(Uint64Schema, v.description('The slot at which the validator must attest.')),
  }),
  v.metadata({ ref: 'AttesterDuty' }),
)

export type AttesterDuty = v.InferOutput<typeof AttesterDutySchema>

export const ProposerDutySchema = v.pipe(
  v.object({
    pubkey: v.unknown(),
    validator_index: v.pipe(
      Uint64Schema,
      v.description('Index of validator in validator registry.'),
    ),
    slot: v.pipe(
      Uint64Schema,
      v.description('The slot at which the validator must propose block.'),
    ),
  }),
  v.metadata({ ref: 'ProposerDuty' }),
)

export type ProposerDuty = v.InferOutput<typeof ProposerDutySchema>

export const PtcDutySchema = v.pipe(
  v.object({
    pubkey: v.unknown(),
    validator_index: v.pipe(
      Uint64Schema,
      v.description('Index of validator in validator registry.'),
    ),
    slot: v.pipe(
      Uint64Schema,
      v.description('The slot at which the validator must perform PTC duties.'),
    ),
  }),
  v.metadata({ ref: 'PtcDuty' }),
)

export type PtcDuty = v.InferOutput<typeof PtcDutySchema>

export const AltairSyncDutySchema = v.pipe(
  v.object({
    pubkey: v.unknown(),
    validator_index: v.pipe(
      Uint64Schema,
      v.description('Index of validator in validator registry.'),
    ),
    validator_sync_committee_indices: v.pipe(
      v.pipe(v.array(Uint64Schema), v.minLength(1)),
      v.description('The indices of the validator in the sync committee.'),
    ),
  }),
  v.metadata({ ref: 'Altair.SyncDuty' }),
)

export type AltairSyncDuty = v.InferOutput<typeof AltairSyncDutySchema>

export const SignatureSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{192}$/)),
    v.metadata({
      examples: [
        '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
      ],
    }),
  ),
  v.metadata({ ref: 'Signature' }),
)

export type Signature = v.InferOutput<typeof SignatureSchema>

export const BeaconCommitteeSelectionSchema = v.pipe(
  v.object({
    validator_index: v.pipe(Uint64Schema, v.description('Index of the validator')),
    slot: v.pipe(
      Uint64Schema,
      v.description('The slot at which a validator is assigned to attest'),
    ),
    selection_proof: v.pipe(
      SignatureSchema,
      v.description(
        'The `slot_signature` calculated by the validator for the upcoming attestation slot',
      ),
    ),
  }),
  v.metadata({ ref: 'BeaconCommitteeSelection' }),
)

export type BeaconCommitteeSelection = v.InferOutput<typeof BeaconCommitteeSelectionSchema>

export const SyncCommitteeSelectionSchema = v.pipe(
  v.object({
    validator_index: v.pipe(Uint64Schema, v.description('Index of the validator')),
    slot: v.pipe(
      Uint64Schema,
      v.description(
        'The slot at which validator is assigned to produce a sync committee contribution',
      ),
    ),
    subcommittee_index: v.pipe(
      Uint64Schema,
      v.description('SubcommitteeIndex to which the validator is assigned'),
    ),
    selection_proof: v.pipe(
      SignatureSchema,
      v.description(
        'The `slot_signature` calculated by the validator for the upcoming sync committee slot',
      ),
    ),
  }),
  v.metadata({ ref: 'SyncCommitteeSelection' }),
)

export type SyncCommitteeSelection = v.InferOutput<typeof SyncCommitteeSelectionSchema>

export const ForkVersionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{8}$/)),
    v.description('a fork version number'),
    v.metadata({ examples: ['0x00000000'] }),
  ),
  v.metadata({ ref: 'ForkVersion' }),
)

export type ForkVersion = v.InferOutput<typeof ForkVersionSchema>

export const ForkSchema = v.pipe(
  v.pipe(
    v.object({
      previous_version: ForkVersionSchema,
      current_version: ForkVersionSchema,
      epoch: Uint64Schema,
    }),
    v.description(
      'The [`Fork`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Fork' }),
)

export type Fork = v.InferOutput<typeof ForkSchema>

export const CheckpointSchema = v.pipe(
  v.pipe(
    v.object({ epoch: Uint64Schema, root: RootSchema }),
    v.description(
      'The [`Checkpoint`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#checkpoint) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Checkpoint' }),
)

export type Checkpoint = v.InferOutput<typeof CheckpointSchema>

export const PeerIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Cryptographic hash of a peer’s public key. [Read more](https://docs.libp2p.io/concepts/peer-id/)',
    ),
    v.metadata({ examples: ['QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'] }),
  ),
  v.metadata({ ref: 'PeerId' }),
)

export type PeerId = v.InferOutput<typeof PeerIdSchema>

export const NetworkIdentitySchema = v.pipe(
  v.object({
    peer_id: PeerIdSchema,
    enr: v.pipe(
      v.string(),
      v.description('Ethereum node record. [Read more](https://eips.ethereum.org/EIPS/eip-778)'),
      v.metadata({
        examples: [
          'enr:-IS4QHCYrYZbAKWCBRlAy5zzaDZXJBGkcnh4MHcBFZntXNFrdvJjX04jRzjzCBOonrkTfj499SZuOh8R33Ls8RRcy5wBgmlkgnY0gmlwhH8AAAGJc2VjcDI1NmsxoQPKY0yuDUmstAHYpMa2_oxVtw0RW_QAdpzBQA8yWM0xOIN1ZHCCdl8',
        ],
      }),
    ),
    p2p_addresses: v.array(
      v.pipe(
        v.string(),
        v.description(
          "Node's addresses on which eth2 RPC requests are served. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
        ),
        v.metadata({
          examples: ['/ip4/7.7.7.7/tcp/4242/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
        }),
      ),
    ),
    discovery_addresses: v.array(
      v.pipe(
        v.unknown(),
        v.description(
          "Node's addresses on which is listening for discv5 requests. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
        ),
        v.metadata({
          examples: ['/ip4/7.7.7.7/udp/30303/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
        }),
      ),
    ),
    metadata: v.pipe(
      v.object({
        seq_number: v.pipe(
          Uint64Schema,
          v.description(
            "Uint64 starting at 0 used to version the node's metadata. If any other field in the local MetaData changes, the node MUST increment seq_number by 1.",
          ),
        ),
        attnets: v.pipe(
          v.unknown(),
          v.description(
            "Bitvector representing the node's persistent attestation subnet subscriptions.",
          ),
          v.metadata({ examples: ['0x0000000000000000'] }),
        ),
        syncnets: v.optional(
          v.pipe(
            v.unknown(),
            v.description(
              "Bitvector representing the node's sync committee subnet subscriptions. This metadata is not present in phase0, but will be present in Altair.",
            ),
            v.metadata({ examples: ['0x0f'] }),
          ),
        ),
        custody_group_count: v.optional(
          v.pipe(
            Uint64Schema,
            v.description(
              "Uint64 representing the node's custody group count. The metadata is present from the Fulu fork.",
            ),
          ),
        ),
      }),
      v.description(
        'Based on eth2 [Metadata object](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/p2p-interface.md#metadata)',
      ),
    ),
  }),
  v.metadata({ ref: 'NetworkIdentity' }),
)

export type NetworkIdentity = v.InferOutput<typeof NetworkIdentitySchema>

export const PeerConnectionStateSchema = v.pipe(
  v.picklist(['disconnected', 'connecting', 'connected', 'disconnecting']),
  v.metadata({ ref: 'PeerConnectionState' }),
)

export type PeerConnectionState = v.InferOutput<typeof PeerConnectionStateSchema>

export const PeerConnectionDirectionSchema = v.pipe(
  v.picklist(['inbound', 'outbound']),
  v.metadata({ ref: 'PeerConnectionDirection' }),
)

export type PeerConnectionDirection = v.InferOutput<typeof PeerConnectionDirectionSchema>

export const PeerSchema = v.pipe(
  v.object({
    peer_id: PeerIdSchema,
    enr: v.union([v.null(), v.unknown()]),
    last_seen_p2p_address: v.pipe(
      v.unknown(),
      v.description('Multiaddrs used in last peer connection.'),
    ),
    state: PeerConnectionStateSchema,
    direction: PeerConnectionDirectionSchema,
  }),
  v.metadata({ ref: 'Peer' }),
)

export type Peer = v.InferOutput<typeof PeerSchema>

export const GenesisTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The genesis_time configured for the beacon node, which is the unix time in seconds at which the Eth2.0 chain began.',
    ),
    v.metadata({ examples: ['1590832934'] }),
  ),
  v.metadata({ ref: 'GenesisTime' }),
)

export type GenesisTime = v.InferOutput<typeof GenesisTimeSchema>

export const VersionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A string which uniquely identifies the client implementation and its version; similar to [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3).',
    ),
    v.metadata({ examples: ['Lighthouse/v0.1.5 (Linux x86_64)'] }),
  ),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ClientVersionV1Schema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'A two-character client code that uniquely maps to a client name as defined in the [Engine API](https://github.com/ethereum/execution-apis/blob/1ca0818569467cff85b7f41372f22e728d5daa14/src/engine/identification.md#clientcode).',
        ),
        v.metadata({ examples: ['LS'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Human-readable name of the client, e.g. `Lighthouse` or `go-ethereum`.'),
        v.metadata({ examples: ['Lodestar'] }),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'The version string of the current implementation e.g. `v4.6.0` or `1.0.0-alpha.1` or `1.0.0+20130313144700`.',
        ),
        v.metadata({ examples: ['v1.23.4'] }),
      ),
      commit: v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{8}$/)),
        v.description(
          '4 bytes - first four bytes of the latest commit hash of this build e.g. `0xfa4ff922`.',
        ),
        v.metadata({ examples: ['0xfa4ff922'] }),
      ),
    }),
    v.description(
      'A structure which uniquely identifies a client implementation and its version. Mirrors the client version specification in the [Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).',
    ),
  ),
  v.metadata({ ref: 'ClientVersionV1' }),
)

export type ClientVersionV1 = v.InferOutput<typeof ClientVersionV1Schema>

export const DependentRootSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{64}$/)),
    v.description('The block root that this response is dependent on.'),
    v.metadata({
      examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
    }),
  ),
  v.metadata({ ref: 'DependentRoot' }),
)

export type DependentRoot = v.InferOutput<typeof DependentRootSchema>

export const ExecutionOptimisticSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'True if the response references an unverified execution payload. Optimistic information may be invalidated at a later time. If the field is not present, assume the False value.',
    ),
    v.metadata({ examples: [false] }),
  ),
  v.metadata({ ref: 'ExecutionOptimistic' }),
)

export type ExecutionOptimistic = v.InferOutput<typeof ExecutionOptimisticSchema>

export const FinalizedSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'True if the response references the finalized history of the chain, as determined by fork choice. If the field is not present, additional calls are necessary to compare the epoch of the requested information with the finalized checkpoint.',
    ),
    v.metadata({ examples: [false] }),
  ),
  v.metadata({ ref: 'Finalized' }),
)

export type Finalized = v.InferOutput<typeof FinalizedSchema>

export const GraffitiSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{64}$/)),
    v.metadata({
      examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
    }),
  ),
  v.metadata({ ref: 'Graffiti' }),
)

export type Graffiti = v.InferOutput<typeof GraffitiSchema>

export const ErrorMessageSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.number(),
      v.description('Either specific error code in case of invalid request or http status code'),
      v.metadata({ examples: [404] }),
    ),
    message: v.pipe(v.string(), v.description('Message describing error')),
    stacktraces: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Optional stacktraces, sent when node is in debug mode'),
      ),
    ),
  }),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const IndexedErrorMessageSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.number(),
      v.description('Either specific error code in case of invalid request or http status code'),
      v.metadata({ examples: [400] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Message describing error'),
      v.metadata({ examples: ['some failures'] }),
    ),
    failures: v.pipe(
      v.array(
        v.object({
          index: v.pipe(
            v.number(),
            v.description('Index of item in the request list that caused the error'),
            v.metadata({ examples: [3] }),
          ),
          message: v.pipe(
            v.string(),
            v.description('Message describing error'),
            v.metadata({ examples: ['invalid signature'] }),
          ),
        }),
      ),
      v.description('List of individual items that have failed'),
    ),
  }),
  v.metadata({ ref: 'IndexedErrorMessage' }),
)

export type IndexedErrorMessage = v.InferOutput<typeof IndexedErrorMessageSchema>

export const Phase0AttestationDataSchema = v.pipe(
  v.pipe(
    v.object({
      slot: Uint64Schema,
      index: v.pipe(Uint64Schema, v.metadata({ examples: ['0'] })),
      beacon_block_root: v.pipe(RootSchema, v.description('LMD GHOST vote.')),
      source: CheckpointSchema,
      target: CheckpointSchema,
    }),
    v.description(
      'The [`AttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestationdata) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.AttestationData' }),
)

export type Phase0AttestationData = v.InferOutput<typeof Phase0AttestationDataSchema>

export const Phase0BeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.unknown(),
      block_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      state_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      historical_roots: v.pipe(
        v.array(RootSchema),
        v.description('Variable length list, maximum 16777216 items'),
      ),
      eth1_data: v.unknown(),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 1099511627776 items'),
      ),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
        ),
      ),
      randao_mixes: v.pipe(v.array(v.unknown()), v.description('Fixed length of 65536 items')),
      slashings: v.pipe(
        v.array(Uint64Schema),
        v.description('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
      ),
      previous_epoch_attestations: v.array(v.unknown()),
      current_epoch_attestations: v.array(
        v.pipe(
          v.object({
            aggregation_bits: v.pipe(
              v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{2,}$/)),
              v.description('Attester aggregation bits.'),
              v.metadata({ examples: ['0x01'] }),
            ),
            data: Phase0AttestationDataSchema,
            inclusion_delay: Uint64Schema,
            proposer_index: Uint64Schema,
          }),
          v.description(
            'The [`PendingAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#pendingattestation) object from the CL spec.',
          ),
        ),
      ),
      justification_bits: v.pipe(
        v.unknown(),
        v.description('Bit set for every recent justified epoch'),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beacon-state) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.BeaconState' }),
)

export type Phase0BeaconState = v.InferOutput<typeof Phase0BeaconStateSchema>

export const Phase0SignedBeaconBlockHeaderSchema = v.pipe(
  v.pipe(
    v.object({ message: v.unknown(), signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblockheader) object envelope from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.SignedBeaconBlockHeader' }),
)

export type Phase0SignedBeaconBlockHeader = v.InferOutput<
  typeof Phase0SignedBeaconBlockHeaderSchema
>

export const Phase0ProposerSlashingSchema = v.pipe(
  v.pipe(
    v.object({
      signed_header_1: Phase0SignedBeaconBlockHeaderSchema,
      signed_header_2: Phase0SignedBeaconBlockHeaderSchema,
    }),
    v.description(
      'The [`ProposerSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#proposerslashing) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.ProposerSlashing' }),
)

export type Phase0ProposerSlashing = v.InferOutput<typeof Phase0ProposerSlashingSchema>

export const Phase0AttesterSlashingSchema = v.pipe(
  v.pipe(
    v.object({
      attestation_1: v.pipe(
        v.object({
          attesting_indices: v.pipe(
            v.pipe(v.array(Uint64Schema), v.maxLength(2048)),
            v.description('Attesting validator indices'),
          ),
          data: Phase0AttestationDataSchema,
          signature: v.pipe(
            SignatureSchema,
            v.description(
              'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
            ),
          ),
        }),
        v.description(
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#indexedattestation) object from the CL spec.',
        ),
      ),
      attestation_2: v.lazy(
        () =>
          Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf3PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
      ),
    }),
    v.description(
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attesterslashing) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.AttesterSlashing' }),
)

export type Phase0AttesterSlashing = v.InferOutput<typeof Phase0AttesterSlashingSchema>

export const Phase0AttestationSchema = v.pipe(
  v.pipe(
    v.object({
      aggregation_bits: v.pipe(v.unknown(), v.description('Attester aggregation bits.')),
      data: Phase0AttestationDataSchema,
      signature: v.pipe(SignatureSchema, v.description('BLS aggregate signature.')),
    }),
    v.description(
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestation) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.Attestation' }),
)

export type Phase0Attestation = v.InferOutput<typeof Phase0AttestationSchema>

export const Phase0SignedVoluntaryExitSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.pipe(
        v.object({
          epoch: v.pipe(Uint64Schema, v.description('Minimum epoch for processing exit.')),
          validator_index: v.pipe(Uint64Schema, v.description('Index of the exiting validator.')),
        }),
        v.description(
          'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
        ),
      ),
      signature: SignatureSchema,
    }),
    v.description(
      'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.SignedVoluntaryExit' }),
)

export type Phase0SignedVoluntaryExit = v.InferOutput<typeof Phase0SignedVoluntaryExitSchema>

export const Phase0BeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        slot: v.pipe(Uint64Schema, v.description('The slot to which this block corresponds.')),
        proposer_index: v.pipe(
          Uint64Schema,
          v.description('Index of validator in validator registry.'),
        ),
        parent_root: v.pipe(
          RootSchema,
          v.description('The signing merkle root of the parent `BeaconBlock`.'),
        ),
        state_root: v.pipe(
          RootSchema,
          v.description('The tree hash merkle root of the `BeaconState` for the `BeaconBlock`.'),
        ),
      }),
      v.object({
        body: v.pipe(
          v.object({
            randao_reveal: v.pipe(
              SignatureSchema,
              v.description('The RanDAO reveal value provided by the validator.'),
            ),
            eth1_data: v.unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: v.array(Phase0ProposerSlashingSchema),
            attester_slashings: v.array(Phase0AttesterSlashingSchema),
            attestations: v.array(Phase0AttestationSchema),
            deposits: v.array(v.unknown()),
            voluntary_exits: v.array(Phase0SignedVoluntaryExitSchema),
          }),
          v.description(
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockbody) object from the CL spec.',
          ),
        ),
      }),
    ]),
    v.description(
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.BeaconBlock' }),
)

export type Phase0BeaconBlock = v.InferOutput<typeof Phase0BeaconBlockSchema>

export const Phase0SignedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: Phase0BeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Phase0.SignedBeaconBlock' }),
)

export type Phase0SignedBeaconBlock = v.InferOutput<typeof Phase0SignedBeaconBlockSchema>

export const Phase0SignedAggregateAndProofSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.intersect([
        v.pipe(
          v.object({ aggregator_index: Uint64Schema, aggregate: Phase0AttestationSchema }),
          v.description(
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#aggregateandproof) without selection_proof',
          ),
        ),
        v.object({ selection_proof: SignatureSchema }),
      ]),
      signature: SignatureSchema,
    }),
    v.description(
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#signedaggregateandproof) object',
    ),
  ),
  v.metadata({ ref: 'Phase0.SignedAggregateAndProof' }),
)

export type Phase0SignedAggregateAndProof = v.InferOutput<
  typeof Phase0SignedAggregateAndProofSchema
>

export const AltairBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.pipe(
          v.object({
            randao_reveal: v.pipe(
              SignatureSchema,
              v.description('The RanDAO reveal value provided by the validator.'),
            ),
            eth1_data: v.unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: v.array(Phase0ProposerSlashingSchema),
            attester_slashings: v.array(Phase0AttesterSlashingSchema),
            attestations: v.array(Phase0AttestationSchema),
            deposits: v.array(v.unknown()),
            voluntary_exits: v.array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: v.unknown(),
          }),
          v.description(
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconblockbody) object from the CL Altair spec.',
          ),
        ),
      }),
    ]),
    v.description(
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Altair spec.',
    ),
  ),
  v.metadata({ ref: 'Altair.BeaconBlock' }),
)

export type AltairBeaconBlock = v.InferOutput<typeof AltairBeaconBlockSchema>

export const AltairSignedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: AltairBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Altair spec.',
    ),
  ),
  v.metadata({ ref: 'Altair.SignedBeaconBlock' }),
)

export type AltairSignedBeaconBlock = v.InferOutput<typeof AltairSignedBeaconBlockSchema>

export const AltairLightClientBootstrapSchema = v.pipe(
  v.object({
    header: v.object({ beacon: v.unknown() }),
    current_sync_committee: v.unknown(),
    current_sync_committee_branch: v.unknown(),
  }),
  v.metadata({ ref: 'Altair.LightClientBootstrap' }),
)

export type AltairLightClientBootstrap = v.InferOutput<typeof AltairLightClientBootstrapSchema>

export const AltairLightClientUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    next_sync_committee: v.unknown(),
    next_sync_committee_branch: v.unknown(),
    finalized_header: v.unknown(),
    finality_branch: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Altair.LightClientUpdate' }),
)

export type AltairLightClientUpdate = v.InferOutput<typeof AltairLightClientUpdateSchema>

export const AltairLightClientFinalityUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    finalized_header: v.unknown(),
    finality_branch: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Altair.LightClientFinalityUpdate' }),
)

export type AltairLightClientFinalityUpdate = v.InferOutput<
  typeof AltairLightClientFinalityUpdateSchema
>

export const AltairLightClientOptimisticUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Altair.LightClientOptimisticUpdate' }),
)

export type AltairLightClientOptimisticUpdate = v.InferOutput<
  typeof AltairLightClientOptimisticUpdateSchema
>

export const AltairBeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.unknown(),
      block_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      state_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      historical_roots: v.pipe(
        v.array(RootSchema),
        v.description('Variable length list, maximum 16777216 items'),
      ),
      eth1_data: v.unknown(),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 1099511627776 items'),
      ),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
        ),
      ),
      randao_mixes: v.pipe(v.array(v.unknown()), v.description('Fixed length of 65536 items')),
      slashings: v.pipe(
        v.array(Uint64Schema),
        v.description('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
      ),
      previous_epoch_participation: v.unknown(),
      current_epoch_participation: v.unknown(),
      justification_bits: v.pipe(
        v.unknown(),
        v.description('Bit set for every recent justified epoch'),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      inactivity_scores: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Per-validator inactivity scores. New in Altair. Variable length list, maximum 1099511627776 items',
        ),
      ),
      current_sync_committee: v.unknown(),
      next_sync_committee: v.unknown(),
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconstate) object from the CL Altair spec.',
    ),
  ),
  v.metadata({ ref: 'Altair.BeaconState' }),
)

export type AltairBeaconState = v.InferOutput<typeof AltairBeaconStateSchema>

export const AltairSyncCommitteeSignatureSchema = v.pipe(
  v.object({
    slot: Uint64Schema,
    beacon_block_root: RootSchema,
    validator_index: Uint64Schema,
    signature: SignatureSchema,
  }),
  v.metadata({ ref: 'Altair.SyncCommitteeSignature' }),
)

export type AltairSyncCommitteeSignature = v.InferOutput<typeof AltairSyncCommitteeSignatureSchema>

export const AltairSyncCommitteeSubscriptionSchema = v.pipe(
  v.object({
    validator_index: Uint64Schema,
    sync_committee_indices: v.array(Uint64Schema),
    until_epoch: v.pipe(
      Uint64Schema,
      v.description(
        'The final epoch (exclusive value) that the specified validator requires the subscription for.',
      ),
    ),
  }),
  v.metadata({ ref: 'Altair.SyncCommitteeSubscription' }),
)

export type AltairSyncCommitteeSubscription = v.InferOutput<
  typeof AltairSyncCommitteeSubscriptionSchema
>

export const AltairSyncCommitteeContributionSchema = v.pipe(
  v.object({
    slot: v.pipe(
      Uint64Schema,
      v.description('The slot at which the validator is providing a sync committee contribution.'),
    ),
    beacon_block_root: v.pipe(RootSchema, v.description('Block root for this contribution.')),
    subcommittee_index: v.pipe(
      Uint64Schema,
      v.description('The index of the subcommittee that the contribution pertains to.'),
    ),
    aggregation_bits: v.pipe(
      v.unknown(),
      v.description(
        'A bit is set if a signature from the validator at the corresponding index in the subcommittee is present in the aggregate `signature`.',
      ),
      v.metadata({ examples: ['0xffffffffffffffffffffffffffffffff'] }),
    ),
    signature: v.pipe(
      SignatureSchema,
      v.description('Signature by the validator(s) over the block root of `slot`'),
    ),
  }),
  v.metadata({ ref: 'Altair.SyncCommitteeContribution' }),
)

export type AltairSyncCommitteeContribution = v.InferOutput<
  typeof AltairSyncCommitteeContributionSchema
>

export const AltairContributionAndProofSchema = v.pipe(
  v.object({
    aggregator_index: v.pipe(
      Uint64Schema,
      v.description('Index of validator in validator registry.'),
    ),
    selection_proof: SignatureSchema,
    contribution: AltairSyncCommitteeContributionSchema,
  }),
  v.metadata({ ref: 'Altair.ContributionAndProof' }),
)

export type AltairContributionAndProof = v.InferOutput<typeof AltairContributionAndProofSchema>

export const AltairSignedContributionAndProofSchema = v.pipe(
  v.object({ message: AltairContributionAndProofSchema, signature: SignatureSchema }),
  v.metadata({ ref: 'Altair.SignedContributionAndProof' }),
)

export type AltairSignedContributionAndProof = v.InferOutput<
  typeof AltairSignedContributionAndProofSchema
>

export const AltairSyncCommitteeSchema = v.pipe(
  v.object({
    validators: v.pipe(
      v.array(Uint64Schema),
      v.description('all of the validator indices in the current sync committee'),
    ),
    validator_aggregates: v.array(
      v.pipe(v.unknown(), v.description('Subcommittee slices of the current sync committee')),
    ),
  }),
  v.metadata({ ref: 'Altair.SyncCommittee' }),
)

export type AltairSyncCommittee = v.InferOutput<typeof AltairSyncCommitteeSchema>

export const BellatrixBeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.unknown(),
      block_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      state_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      historical_roots: v.pipe(
        v.array(RootSchema),
        v.description('Variable length list, maximum 16777216 items'),
      ),
      eth1_data: v.unknown(),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 1099511627776 items'),
      ),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Validator balances in Gwei. Variable length list, maximum 1099511627776 items',
        ),
      ),
      randao_mixes: v.pipe(v.array(v.unknown()), v.description('Fixed length of 65536 items')),
      slashings: v.pipe(
        v.array(Uint64Schema),
        v.description('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
      ),
      previous_epoch_participation: v.unknown(),
      current_epoch_participation: v.unknown(),
      justification_bits: v.pipe(
        v.unknown(),
        v.description('Bit set for every recent justified epoch'),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      inactivity_scores: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
        ),
      ),
      current_sync_committee: v.unknown(),
      next_sync_committee: v.unknown(),
      latest_execution_payload_header: v.pipe(
        v.intersect([v.unknown(), v.object({ transactions_root: RootSchema })]),
        v.description(
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayloadheader) object from the CL Bellatrix spec.',
        ),
      ),
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconstate) object from the Eth2.0 Bellatrix spec.',
    ),
  ),
  v.metadata({ ref: 'Bellatrix.BeaconState' }),
)

export type BellatrixBeaconState = v.InferOutput<typeof BellatrixBeaconStateSchema>

export const BellatrixBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.intersect([
          v.pipe(
            v.object({
              randao_reveal: v.pipe(
                SignatureSchema,
                v.description('The RanDAO reveal value provided by the validator.'),
              ),
              eth1_data: v.unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: v.array(Phase0ProposerSlashingSchema),
              attester_slashings: v.array(Phase0AttesterSlashingSchema),
              attestations: v.array(Phase0AttestationSchema),
              deposits: v.array(v.unknown()),
              voluntary_exits: v.array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: v.unknown(),
            }),
            v.description(
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec.',
            ),
          ),
          v.object({
            execution_payload: v.intersect([
              v.pipe(
                v.object({
                  parent_hash: v.unknown(),
                  fee_recipient: ExecutionAddressSchema,
                  state_root: RootSchema,
                  receipts_root: RootSchema,
                  logs_bloom: v.unknown(),
                  prev_randao: v.unknown(),
                  block_number: Uint64Schema,
                  gas_limit: Uint64Schema,
                  gas_used: Uint64Schema,
                  timestamp: Uint64Schema,
                  extra_data: v.unknown(),
                  base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                  block_hash: v.unknown(),
                }),
                v.description(
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayload) object from the CL Bellatrix spec.',
                ),
              ),
              v.object({ transactions: v.unknown() }),
            ]),
          }),
        ]),
      }),
    ]),
    v.description(
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec.',
    ),
  ),
  v.metadata({ ref: 'Bellatrix.BeaconBlock' }),
)

export type BellatrixBeaconBlock = v.InferOutput<typeof BellatrixBeaconBlockSchema>

export const BellatrixSignedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: BellatrixBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec.',
    ),
  ),
  v.metadata({ ref: 'Bellatrix.SignedBeaconBlock' }),
)

export type BellatrixSignedBeaconBlock = v.InferOutput<typeof BellatrixSignedBeaconBlockSchema>

export const BellatrixBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.pipe(
          v.intersect([v.unknown(), v.object({ execution_payload_header: v.unknown() })]),
          v.description(
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec, which contains a transactions root rather than a full transactions list.',
          ),
        ),
      }),
    ]),
    v.description(
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
    ),
  ),
  v.metadata({ ref: 'Bellatrix.BlindedBeaconBlock' }),
)

export type BellatrixBlindedBeaconBlock = v.InferOutput<typeof BellatrixBlindedBeaconBlockSchema>

export const BellatrixSignedBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: BellatrixBlindedBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
    ),
  ),
  v.metadata({ ref: 'Bellatrix.SignedBlindedBeaconBlock' }),
)

export type BellatrixSignedBlindedBeaconBlock = v.InferOutput<
  typeof BellatrixSignedBlindedBeaconBlockSchema
>

export const ConsensusVersionSchema = v.pipe(
  v.pipe(
    v.picklist(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas']),
    v.metadata({ examples: ['gloas'] }),
  ),
  v.metadata({ ref: 'ConsensusVersion' }),
)

export type ConsensusVersion = v.InferOutput<typeof ConsensusVersionSchema>

export const SignedValidatorRegistrationSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.pipe(
        v.object({
          fee_recipient: v.pipe(
            ExecutionAddressSchema,
            v.description('Address to receive fees from the block.'),
          ),
          gas_limit: v.pipe(Uint64Schema, v.description('Preferred gas limit of validator.')),
          timestamp: v.pipe(Uint64Schema, v.description('Unix timestamp of registration.')),
          pubkey: v.pipe(v.unknown(), v.description('BLS public key of validator.')),
        }),
        v.description('The `ValidatorRegistration` object from the Builder API specification.'),
      ),
      signature: SignatureSchema,
    }),
    v.description('The `SignedValidatorRegistration` object from the Builder API specification.'),
  ),
  v.metadata({ ref: 'SignedValidatorRegistration' }),
)

export type SignedValidatorRegistration = v.InferOutput<typeof SignedValidatorRegistrationSchema>

export const CapellaBeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.unknown(),
      block_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      state_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      historical_roots: v.pipe(
        v.array(RootSchema),
        v.description(
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
        ),
      ),
      eth1_data: v.unknown(),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 1099511627776 items'),
      ),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
        ),
      ),
      randao_mixes: v.pipe(v.array(v.unknown()), v.description('Fixed length of 65536 items')),
      slashings: v.pipe(
        v.array(Uint64Schema),
        v.description('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
      ),
      previous_epoch_participation: v.unknown(),
      current_epoch_participation: v.unknown(),
      justification_bits: v.pipe(
        v.unknown(),
        v.description('Bit set for every recent justified epoch'),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      inactivity_scores: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
        ),
      ),
      current_sync_committee: v.unknown(),
      next_sync_committee: v.unknown(),
      latest_execution_payload_header: v.pipe(
        v.intersect([
          v.unknown(),
          v.object({ transactions_root: RootSchema, withdrawals_root: RootSchema }),
        ]),
        v.description(
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayloadheader) object from the CL Capella spec.',
        ),
      ),
      next_withdrawal_index: Uint64Schema,
      next_withdrawal_validator_index: Uint64Schema,
      historical_summaries: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 16777216 items'),
      ),
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconstate) object from the Eth2.0 Capella spec.',
    ),
  ),
  v.metadata({ ref: 'Capella.BeaconState' }),
)

export type CapellaBeaconState = v.InferOutput<typeof CapellaBeaconStateSchema>

export const CapellaSignedBLSToExecutionChangeSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.pipe(
        v.object({
          validator_index: v.pipe(
            Uint64Schema,
            v.description('Index of the validator for which credentials will be changed.'),
          ),
          from_bls_pubkey: v.pipe(
            v.unknown(),
            v.description('Public key of existing credentials.'),
          ),
          to_execution_address: v.pipe(
            ExecutionAddressSchema,
            v.description('Execution address to which the credentials will be changed.'),
          ),
        }),
        v.description(
          'The [`BLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#blstoexecutionchange) object from the CL spec.',
        ),
      ),
      signature: SignatureSchema,
    }),
    v.description(
      'The [`SignedBLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#signedblstoexecutionchange) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Capella.SignedBLSToExecutionChange' }),
)

export type CapellaSignedBLSToExecutionChange = v.InferOutput<
  typeof CapellaSignedBLSToExecutionChangeSchema
>

export const CapellaWithdrawalSchema = v.pipe(
  v.object({
    index: v.pipe(Uint64Schema, v.description('The index of the withdrawal.')),
    validator_index: v.pipe(Uint64Schema, v.description('The index of the withdrawing validator.')),
    address: v.pipe(
      ExecutionAddressSchema,
      v.description('The address to which the withdrawal is credited.'),
    ),
    amount: v.pipe(Uint64Schema, v.description('The value withdrawn (gwei).')),
  }),
  v.metadata({ ref: 'Capella.Withdrawal' }),
)

export type CapellaWithdrawal = v.InferOutput<typeof CapellaWithdrawalSchema>

export const CapellaBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.intersect([
          v.pipe(
            v.object({
              randao_reveal: v.pipe(
                SignatureSchema,
                v.description('The RanDAO reveal value provided by the validator.'),
              ),
              eth1_data: v.unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: v.array(Phase0ProposerSlashingSchema),
              attester_slashings: v.array(Phase0AttesterSlashingSchema),
              attestations: v.array(Phase0AttestationSchema),
              deposits: v.array(v.unknown()),
              voluntary_exits: v.array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: v.unknown(),
              bls_to_execution_changes: v.array(CapellaSignedBLSToExecutionChangeSchema),
            }),
            v.description(
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec.',
            ),
          ),
          v.object({
            execution_payload: v.intersect([
              v.pipe(
                v.object({
                  parent_hash: v.unknown(),
                  fee_recipient: ExecutionAddressSchema,
                  state_root: RootSchema,
                  receipts_root: RootSchema,
                  logs_bloom: v.unknown(),
                  prev_randao: v.unknown(),
                  block_number: Uint64Schema,
                  gas_limit: Uint64Schema,
                  gas_used: Uint64Schema,
                  timestamp: Uint64Schema,
                  extra_data: v.unknown(),
                  base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                  block_hash: v.unknown(),
                }),
                v.description(
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayload) object from the CL Capella spec.',
                ),
              ),
              v.object({
                transactions: v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{0,2147483648}$/)),
                      v.description('A transaction on the execution (Ethereum 1) network.'),
                      v.metadata({
                        examples: [
                          '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
                        ],
                      }),
                    ),
                  ),
                  v.maxLength(1048576),
                ),
                withdrawals: v.pipe(v.array(CapellaWithdrawalSchema), v.maxLength(16)),
              }),
            ]),
          }),
        ]),
      }),
    ]),
    v.description(
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec.',
    ),
  ),
  v.metadata({ ref: 'Capella.BeaconBlock' }),
)

export type CapellaBeaconBlock = v.InferOutput<typeof CapellaBeaconBlockSchema>

export const CapellaSignedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: CapellaBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec.',
    ),
  ),
  v.metadata({ ref: 'Capella.SignedBeaconBlock' }),
)

export type CapellaSignedBeaconBlock = v.InferOutput<typeof CapellaSignedBeaconBlockSchema>

export const CapellaBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.pipe(
          v.intersect([v.unknown(), v.object({ execution_payload_header: v.unknown() })]),
          v.description(
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec, which contains a transactions root rather than a full transactions list.',
          ),
        ),
      }),
    ]),
    v.description(
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
    ),
  ),
  v.metadata({ ref: 'Capella.BlindedBeaconBlock' }),
)

export type CapellaBlindedBeaconBlock = v.InferOutput<typeof CapellaBlindedBeaconBlockSchema>

export const CapellaSignedBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: CapellaBlindedBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
    ),
  ),
  v.metadata({ ref: 'Capella.SignedBlindedBeaconBlock' }),
)

export type CapellaSignedBlindedBeaconBlock = v.InferOutput<
  typeof CapellaSignedBlindedBeaconBlockSchema
>

export const CapellaLightClientBootstrapSchema = v.pipe(
  v.object({
    header: v.object({
      beacon: v.unknown(),
      execution: v.unknown(),
      execution_branch: v.lazy(
        () =>
          Paths1eth1v11beacon1lightClient1updatesGetResponses200ContentApplication1jsonSchemaItemsPropertiesDataAnyOf1PropertiesAttestedHeaderPropertiesExecutionBranch,
      ),
    }),
    current_sync_committee: v.unknown(),
    current_sync_committee_branch: v.unknown(),
  }),
  v.metadata({ ref: 'Capella.LightClientBootstrap' }),
)

export type CapellaLightClientBootstrap = v.InferOutput<typeof CapellaLightClientBootstrapSchema>

export const CapellaLightClientUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    next_sync_committee: v.unknown(),
    next_sync_committee_branch: v.unknown(),
    finalized_header: v.unknown(),
    finality_branch: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Capella.LightClientUpdate' }),
)

export type CapellaLightClientUpdate = v.InferOutput<typeof CapellaLightClientUpdateSchema>

export const CapellaLightClientFinalityUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    finalized_header: v.unknown(),
    finality_branch: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Capella.LightClientFinalityUpdate' }),
)

export type CapellaLightClientFinalityUpdate = v.InferOutput<
  typeof CapellaLightClientFinalityUpdateSchema
>

export const CapellaLightClientOptimisticUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Capella.LightClientOptimisticUpdate' }),
)

export type CapellaLightClientOptimisticUpdate = v.InferOutput<
  typeof CapellaLightClientOptimisticUpdateSchema
>

export const DenebBeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.unknown(),
      block_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      state_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      historical_roots: v.pipe(
        v.array(RootSchema),
        v.description(
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
        ),
      ),
      eth1_data: v.unknown(),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 1099511627776 items'),
      ),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
        ),
      ),
      randao_mixes: v.pipe(v.array(v.unknown()), v.description('Fixed length of 65536 items')),
      slashings: v.pipe(
        v.array(Uint64Schema),
        v.description('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
      ),
      previous_epoch_participation: v.unknown(),
      current_epoch_participation: v.unknown(),
      justification_bits: v.pipe(
        v.unknown(),
        v.description('Bit set for every recent justified epoch'),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      inactivity_scores: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
        ),
      ),
      current_sync_committee: v.unknown(),
      next_sync_committee: v.unknown(),
      latest_execution_payload_header: v.unknown(),
      next_withdrawal_index: Uint64Schema,
      next_withdrawal_validator_index: Uint64Schema,
      historical_summaries: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 16777216 items'),
      ),
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/deneb/beacon-chain.md#beaconstate) object from the Eth2.0 Deneb spec.',
    ),
  ),
  v.metadata({ ref: 'Deneb.BeaconState' }),
)

export type DenebBeaconState = v.InferOutput<typeof DenebBeaconStateSchema>

export const DenebBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.intersect([
          v.unknown(),
          v.object({
            execution_payload: v.lazy(
              () =>
                Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayload,
            ),
          }),
        ]),
      }),
    ]),
    v.description(
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec.',
    ),
  ),
  v.metadata({ ref: 'Deneb.BeaconBlock' }),
)

export type DenebBeaconBlock = v.InferOutput<typeof DenebBeaconBlockSchema>

export const BlobSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{262144}$/)),
    v.description(
      'A blob is `FIELD_ELEMENTS_PER_BLOB * size_of(BLSFieldElement) = 4096 * 32 = 131072` bytes (`DATA`) representing a Blob as defined in Deneb',
    ),
  ),
  v.metadata({ ref: 'Blob' }),
)

export type Blob = v.InferOutput<typeof BlobSchema>

export const BlobsSchema = v.pipe(
  v.pipe(v.array(BlobSchema), v.minLength(0), v.maxLength(4096)),
  v.metadata({ ref: 'Blobs' }),
)

export type Blobs = v.InferOutput<typeof BlobsSchema>

export const DenebBlockContentsSchema = v.pipe(
  v.pipe(
    v.object({ block: DenebBeaconBlockSchema, kzg_proofs: v.unknown(), blobs: BlobsSchema }),
    v.description('The required object for block production according to the Deneb CL spec.'),
  ),
  v.metadata({ ref: 'Deneb.BlockContents' }),
)

export type DenebBlockContents = v.InferOutput<typeof DenebBlockContentsSchema>

export const DenebSignedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: DenebBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec.',
    ),
  ),
  v.metadata({ ref: 'Deneb.SignedBeaconBlock' }),
)

export type DenebSignedBeaconBlock = v.InferOutput<typeof DenebSignedBeaconBlockSchema>

export const DenebSignedBlockContentsSchema = v.pipe(
  v.pipe(
    v.object({
      signed_block: DenebSignedBeaconBlockSchema,
      kzg_proofs: v.unknown(),
      blobs: BlobsSchema,
    }),
    v.description(
      'The required signed components of block production according to the Deneb CL spec.',
    ),
  ),
  v.metadata({ ref: 'Deneb.SignedBlockContents' }),
)

export type DenebSignedBlockContents = v.InferOutput<typeof DenebSignedBlockContentsSchema>

export const DenebBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.pipe(
          v.intersect([
            v.pipe(
              v.object({
                randao_reveal: v.intersect([
                  SignatureSchema,
                  v.pipe(
                    v.any(),
                    v.description('The RANDAO reveal value provided by the validator.'),
                  ),
                ]),
                eth1_data: v.unknown(),
                graffiti: GraffitiSchema,
                proposer_slashings: v.array(Phase0ProposerSlashingSchema),
                attester_slashings: v.array(Phase0AttesterSlashingSchema),
                attestations: v.array(Phase0AttestationSchema),
                deposits: v.array(v.unknown()),
                voluntary_exits: v.array(Phase0SignedVoluntaryExitSchema),
                sync_aggregate: v.unknown(),
                bls_to_execution_changes: v.array(CapellaSignedBLSToExecutionChangeSchema),
                blob_kzg_commitments: v.array(v.unknown()),
              }),
              v.description(
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec.',
              ),
            ),
            v.object({ execution_payload_header: v.unknown() }),
          ]),
          v.description(
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec, which contains a transactions root rather than a full transactions list.',
          ),
        ),
      }),
    ]),
    v.description(
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
    ),
  ),
  v.metadata({ ref: 'Deneb.BlindedBeaconBlock' }),
)

export type DenebBlindedBeaconBlock = v.InferOutput<typeof DenebBlindedBeaconBlockSchema>

export const DenebSignedBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: DenebBlindedBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
    ),
  ),
  v.metadata({ ref: 'Deneb.SignedBlindedBeaconBlock' }),
)

export type DenebSignedBlindedBeaconBlock = v.InferOutput<
  typeof DenebSignedBlindedBeaconBlockSchema
>

export const DenebLightClientBootstrapSchema = v.pipe(
  v.object({
    header: v.unknown(),
    current_sync_committee: v.unknown(),
    current_sync_committee_branch: v.pipe(
      v.array(
        v.pipe(
          RootSchema,
          v.description(
            'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
          ),
        ),
      ),
      v.length(5),
    ),
  }),
  v.metadata({ ref: 'Deneb.LightClientBootstrap' }),
)

export type DenebLightClientBootstrap = v.InferOutput<typeof DenebLightClientBootstrapSchema>

export const DenebLightClientUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    next_sync_committee: v.unknown(),
    next_sync_committee_branch: v.pipe(
      v.array(
        v.pipe(
          RootSchema,
          v.description(
            'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
          ),
        ),
      ),
      v.length(5),
    ),
    finalized_header: v.unknown(),
    finality_branch: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Deneb.LightClientUpdate' }),
)

export type DenebLightClientUpdate = v.InferOutput<typeof DenebLightClientUpdateSchema>

export const DenebLightClientFinalityUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    finalized_header: v.unknown(),
    finality_branch: v.pipe(
      v.array(
        v.pipe(
          RootSchema,
          v.description(
            'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
          ),
        ),
      ),
      v.length(6),
    ),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Deneb.LightClientFinalityUpdate' }),
)

export type DenebLightClientFinalityUpdate = v.InferOutput<
  typeof DenebLightClientFinalityUpdateSchema
>

export const DenebLightClientOptimisticUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Deneb.LightClientOptimisticUpdate' }),
)

export type DenebLightClientOptimisticUpdate = v.InferOutput<
  typeof DenebLightClientOptimisticUpdateSchema
>

export const VersionedHashSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{64}$/)),
    v.description('A versioned hash used to identify a Blob.'),
    v.metadata({
      examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
    }),
  ),
  v.metadata({ ref: 'VersionedHash' }),
)

export type VersionedHash = v.InferOutput<typeof VersionedHashSchema>

export const ElectraPendingDepositSchema = v.pipe(
  v.pipe(
    v.object({
      pubkey: v.pipe(v.unknown(), v.description('BLS public key of validator.')),
      withdrawal_credentials: v.pipe(RootSchema, v.description('The withdrawal credentials.')),
      amount: v.pipe(Uint64Schema, v.description('The value to be deposited (gwei).')),
      signature: SignatureSchema,
      slot: v.pipe(
        Uint64Schema,
        v.description('The slot at which the deposit request was processed.'),
      ),
    }),
    v.description(
      'The [`PendingDeposit`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingdeposit) object from the CL Electra spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.PendingDeposit' }),
)

export type ElectraPendingDeposit = v.InferOutput<typeof ElectraPendingDepositSchema>

export const ElectraPendingDepositsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ElectraPendingDepositSchema), v.maxLength(134217728)),
    v.description('List of pending deposits.'),
  ),
  v.metadata({ ref: 'Electra.PendingDeposits' }),
)

export type ElectraPendingDeposits = v.InferOutput<typeof ElectraPendingDepositsSchema>

export const ElectraPendingPartialWithdrawalSchema = v.pipe(
  v.pipe(
    v.object({
      validator_index: v.pipe(
        Uint64Schema,
        v.description('Index of validator in validator registry.'),
      ),
      amount: v.pipe(Uint64Schema, v.description('The value to be withdrawn (gwei).')),
      withdrawable_epoch: v.pipe(
        Uint64Schema,
        v.description('The epoch when the amount is withdrawable.'),
      ),
    }),
    v.description(
      'The [`PendingPartialWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingpartialwithdrawal) object from the CL Electra spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.PendingPartialWithdrawal' }),
)

export type ElectraPendingPartialWithdrawal = v.InferOutput<
  typeof ElectraPendingPartialWithdrawalSchema
>

export const ElectraPendingPartialWithdrawalsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ElectraPendingPartialWithdrawalSchema), v.maxLength(134217728)),
    v.description('List of pending partial withdrawals.'),
  ),
  v.metadata({ ref: 'Electra.PendingPartialWithdrawals' }),
)

export type ElectraPendingPartialWithdrawals = v.InferOutput<
  typeof ElectraPendingPartialWithdrawalsSchema
>

export const ElectraPendingConsolidationSchema = v.pipe(
  v.pipe(
    v.object({
      source_index: v.pipe(Uint64Schema, v.description('Index of validator to consolidate from.')),
      target_index: v.pipe(Uint64Schema, v.description('Index of validator to consolidate to.')),
    }),
    v.description(
      'The [`PendingConsolidation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingconsolidation) object from the CL Electra spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.PendingConsolidation' }),
)

export type ElectraPendingConsolidation = v.InferOutput<typeof ElectraPendingConsolidationSchema>

export const ElectraPendingConsolidationsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ElectraPendingConsolidationSchema), v.maxLength(262144)),
    v.description('List of pending consolidations.'),
  ),
  v.metadata({ ref: 'Electra.PendingConsolidations' }),
)

export type ElectraPendingConsolidations = v.InferOutput<typeof ElectraPendingConsolidationsSchema>

export const ElectraBeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.unknown(),
      block_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      state_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      historical_roots: v.pipe(
        v.array(RootSchema),
        v.description(
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
        ),
      ),
      eth1_data: v.unknown(),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 1099511627776 items'),
      ),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
        ),
      ),
      randao_mixes: v.pipe(v.array(v.unknown()), v.description('Fixed length of 65536 items')),
      slashings: v.pipe(
        v.array(Uint64Schema),
        v.description('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
      ),
      previous_epoch_participation: v.unknown(),
      current_epoch_participation: v.unknown(),
      justification_bits: v.pipe(
        v.unknown(),
        v.description('Bit set for every recent justified epoch'),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      inactivity_scores: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
        ),
      ),
      current_sync_committee: v.unknown(),
      next_sync_committee: v.unknown(),
      latest_execution_payload_header: v.unknown(),
      next_withdrawal_index: Uint64Schema,
      next_withdrawal_validator_index: Uint64Schema,
      historical_summaries: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 16777216 items'),
      ),
      deposit_requests_start_index: Uint64Schema,
      deposit_balance_to_consume: Uint64Schema,
      exit_balance_to_consume: Uint64Schema,
      earliest_exit_epoch: Uint64Schema,
      consolidation_balance_to_consume: Uint64Schema,
      earliest_consolidation_epoch: Uint64Schema,
      pending_deposits: ElectraPendingDepositsSchema,
      pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
      pending_consolidations: ElectraPendingConsolidationsSchema,
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconstate) object from the CL Electra spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.BeaconState' }),
)

export type ElectraBeaconState = v.InferOutput<typeof ElectraBeaconStateSchema>

export const ElectraBlockContentsSchema = v.pipe(
  v.pipe(
    v.object({ block: v.unknown(), kzg_proofs: v.unknown(), blobs: BlobsSchema }),
    v.description('The required object for block production according to the Electra CL spec.'),
  ),
  v.metadata({ ref: 'Electra.BlockContents' }),
)

export type ElectraBlockContents = v.InferOutput<typeof ElectraBlockContentsSchema>

export const ElectraSignedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: v.unknown(), signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.SignedBeaconBlock' }),
)

export type ElectraSignedBeaconBlock = v.InferOutput<typeof ElectraSignedBeaconBlockSchema>

export const ElectraSignedBlockContentsSchema = v.pipe(
  v.pipe(
    v.object({
      signed_block: ElectraSignedBeaconBlockSchema,
      kzg_proofs: v.pipe(
        v.array(
          v.lazy(
            () =>
              Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
          ),
        ),
        v.minLength(0),
        v.maxLength(4096),
      ),
      blobs: BlobsSchema,
    }),
    v.description(
      'The required signed components of block production according to the Electra CL spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.SignedBlockContents' }),
)

export type ElectraSignedBlockContents = v.InferOutput<typeof ElectraSignedBlockContentsSchema>

export const ElectraAttesterSlashingSchema = v.pipe(
  v.pipe(
    v.object({
      attestation_1: v.pipe(
        v.object({
          attesting_indices: v.pipe(
            v.pipe(v.array(Uint64Schema), v.maxLength(131072)),
            v.description('Attesting validator indices'),
          ),
          data: Phase0AttestationDataSchema,
          signature: v.pipe(
            SignatureSchema,
            v.description(
              'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
            ),
          ),
        }),
        v.description(
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#indexedattestation) object from the CL spec.',
        ),
      ),
      attestation_2: v.lazy(
        () =>
          Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
      ),
    }),
    v.description(
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.AttesterSlashing' }),
)

export type ElectraAttesterSlashing = v.InferOutput<typeof ElectraAttesterSlashingSchema>

export const ElectraAttestationSchema = v.pipe(
  v.pipe(
    v.object({
      aggregation_bits: v.pipe(v.unknown(), v.description('Attester aggregation bits.')),
      data: Phase0AttestationDataSchema,
      signature: v.pipe(SignatureSchema, v.description('BLS aggregate signature.')),
      committee_bits: v.pipe(
        v.unknown(),
        v.description('Committee bits.'),
        v.metadata({ examples: ['0x0000000000000001'] }),
      ),
    }),
    v.description(
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attestation) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.Attestation' }),
)

export type ElectraAttestation = v.InferOutput<typeof ElectraAttestationSchema>

export const ElectraBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.unknown(),
      v.object({
        body: v.pipe(
          v.intersect([
            v.pipe(
              v.object({
                randao_reveal: v.intersect([
                  SignatureSchema,
                  v.pipe(
                    v.any(),
                    v.description('The RANDAO reveal value provided by the validator.'),
                  ),
                ]),
                eth1_data: v.unknown(),
                graffiti: GraffitiSchema,
                proposer_slashings: v.array(Phase0ProposerSlashingSchema),
                attester_slashings: v.array(ElectraAttesterSlashingSchema),
                attestations: v.array(ElectraAttestationSchema),
                deposits: v.array(v.unknown()),
                voluntary_exits: v.array(Phase0SignedVoluntaryExitSchema),
                sync_aggregate: v.unknown(),
                bls_to_execution_changes: v.array(CapellaSignedBLSToExecutionChangeSchema),
                blob_kzg_commitments: v.array(v.unknown()),
              }),
              v.description(
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec.',
              ),
            ),
            v.object({
              execution_payload_header: v.unknown(),
              execution_requests: v.pipe(
                v.object({
                  deposits: v.pipe(
                    v.pipe(
                      v.array(
                        v.lazy(
                          () =>
                            Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesDepositsItems,
                        ),
                      ),
                      v.maxLength(8192),
                    ),
                    v.description('List of deposit requests.'),
                  ),
                  withdrawals: v.pipe(
                    v.pipe(
                      v.array(
                        v.lazy(
                          () =>
                            Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesWithdrawalsItems,
                        ),
                      ),
                      v.maxLength(16),
                    ),
                    v.description('List of withdrawal requests.'),
                  ),
                  consolidations: v.pipe(
                    v.pipe(
                      v.array(
                        v.lazy(
                          () =>
                            Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesConsolidationsItems,
                        ),
                      ),
                      v.maxLength(2),
                    ),
                    v.description('List of consolidation requests.'),
                  ),
                }),
                v.description(
                  'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#executionrequests) object from the CL Electra spec.',
                ),
              ),
            }),
          ]),
          v.description(
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec, which contains a transactions root rather than a full transactions list.',
          ),
        ),
      }),
    ]),
    v.description(
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
    ),
  ),
  v.metadata({ ref: 'Electra.BlindedBeaconBlock' }),
)

export type ElectraBlindedBeaconBlock = v.InferOutput<typeof ElectraBlindedBeaconBlockSchema>

export const ElectraSignedBlindedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: ElectraBlindedBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
    ),
  ),
  v.metadata({ ref: 'Electra.SignedBlindedBeaconBlock' }),
)

export type ElectraSignedBlindedBeaconBlock = v.InferOutput<
  typeof ElectraSignedBlindedBeaconBlockSchema
>

export const ElectraSingleAttestationSchema = v.pipe(
  v.pipe(
    v.object({
      committee_index: v.pipe(Uint64Schema, v.description('The attestations committee index.')),
      attester_index: v.pipe(
        Uint64Schema,
        v.description('The validator index that signed this attestation.'),
      ),
      data: Phase0AttestationDataSchema,
      signature: v.pipe(SignatureSchema, v.description('BLS aggregate signature.')),
    }),
    v.description(
      'The [`SingleAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#singleattestation) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Electra.SingleAttestation' }),
)

export type ElectraSingleAttestation = v.InferOutput<typeof ElectraSingleAttestationSchema>

export const ElectraSignedAggregateAndProofSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.intersect([
        v.pipe(
          v.object({ aggregator_index: Uint64Schema, aggregate: ElectraAttestationSchema }),
          v.description(
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#aggregateandproof) without selection_proof',
          ),
        ),
        v.object({ selection_proof: SignatureSchema }),
      ]),
      signature: SignatureSchema,
    }),
    v.description(
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#signedaggregateandproof) object',
    ),
  ),
  v.metadata({ ref: 'Electra.SignedAggregateAndProof' }),
)

export type ElectraSignedAggregateAndProof = v.InferOutput<
  typeof ElectraSignedAggregateAndProofSchema
>

export const ElectraLightClientBootstrapSchema = v.pipe(
  v.object({
    header: v.object({
      beacon: v.unknown(),
      execution: v.unknown(),
      execution_branch: v.pipe(
        v.array(
          v.pipe(
            RootSchema,
            v.description(
              'Merkle proof consisting of [`log2trunc(EXECUTION_PAYLOAD_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/light-client/sync-protocol.md#constants) roots',
            ),
          ),
        ),
        v.length(4),
      ),
    }),
    current_sync_committee: v.unknown(),
    current_sync_committee_branch: v.pipe(
      v.array(
        v.pipe(
          RootSchema,
          v.description(
            'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
          ),
        ),
      ),
      v.length(6),
    ),
  }),
  v.metadata({ ref: 'Electra.LightClientBootstrap' }),
)

export type ElectraLightClientBootstrap = v.InferOutput<typeof ElectraLightClientBootstrapSchema>

export const ElectraLightClientUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    next_sync_committee: v.unknown(),
    next_sync_committee_branch: v.pipe(
      v.array(
        v.pipe(
          RootSchema,
          v.description(
            'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
          ),
        ),
      ),
      v.length(6),
    ),
    finalized_header: v.unknown(),
    finality_branch: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Electra.LightClientUpdate' }),
)

export type ElectraLightClientUpdate = v.InferOutput<typeof ElectraLightClientUpdateSchema>

export const ElectraLightClientFinalityUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    finalized_header: v.unknown(),
    finality_branch: v.pipe(
      v.array(
        v.pipe(
          RootSchema,
          v.description(
            'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
          ),
        ),
      ),
      v.length(7),
    ),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Electra.LightClientFinalityUpdate' }),
)

export type ElectraLightClientFinalityUpdate = v.InferOutput<
  typeof ElectraLightClientFinalityUpdateSchema
>

export const ElectraLightClientOptimisticUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Electra.LightClientOptimisticUpdate' }),
)

export type ElectraLightClientOptimisticUpdate = v.InferOutput<
  typeof ElectraLightClientOptimisticUpdateSchema
>

export const FuluBeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.unknown(),
      block_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      state_roots: v.pipe(v.array(RootSchema), v.description('Fixed length of 8192 items')),
      historical_roots: v.pipe(
        v.array(RootSchema),
        v.description(
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
        ),
      ),
      eth1_data: v.unknown(),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 1099511627776 items'),
      ),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
        ),
      ),
      randao_mixes: v.pipe(v.array(v.unknown()), v.description('Fixed length of 65536 items')),
      slashings: v.pipe(
        v.array(Uint64Schema),
        v.description('Per-epoch sums of slashed effective balances. Fixed length of 8192 items'),
      ),
      previous_epoch_participation: v.unknown(),
      current_epoch_participation: v.pipe(v.array(v.unknown()), v.maxLength(1099511627776)),
      justification_bits: v.pipe(
        v.unknown(),
        v.description('Bit set for every recent justified epoch'),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      inactivity_scores: v.pipe(
        v.array(Uint64Schema),
        v.description(
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
        ),
      ),
      current_sync_committee: v.unknown(),
      next_sync_committee: v.unknown(),
      latest_execution_payload_header: v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              parent_hash: v.unknown(),
              fee_recipient: ExecutionAddressSchema,
              state_root: RootSchema,
              receipts_root: RootSchema,
              logs_bloom: v.unknown(),
              prev_randao: v.unknown(),
              block_number: Uint64Schema,
              gas_limit: Uint64Schema,
              gas_used: Uint64Schema,
              timestamp: Uint64Schema,
              extra_data: v.unknown(),
              base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
              blob_gas_used: Uint64Schema,
              excess_blob_gas: Uint64Schema,
              block_hash: v.unknown(),
            }),
            v.description(
              'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayload) object from the CL Deneb spec.',
            ),
          ),
          v.object({ transactions_root: RootSchema, withdrawals_root: RootSchema }),
        ]),
        v.description(
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayloadheader) object from the CL Deneb spec.',
        ),
      ),
      next_withdrawal_index: Uint64Schema,
      next_withdrawal_validator_index: Uint64Schema,
      historical_summaries: v.pipe(
        v.array(v.unknown()),
        v.description('Variable length list, maximum 16777216 items'),
      ),
      deposit_requests_start_index: Uint64Schema,
      deposit_balance_to_consume: Uint64Schema,
      exit_balance_to_consume: Uint64Schema,
      earliest_exit_epoch: Uint64Schema,
      consolidation_balance_to_consume: Uint64Schema,
      earliest_consolidation_epoch: Uint64Schema,
      pending_deposits: ElectraPendingDepositsSchema,
      pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
      pending_consolidations: ElectraPendingConsolidationsSchema,
      proposer_lookahead: v.pipe(v.array(Uint64Schema), v.length(64)),
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/beacon-chain.md#beaconstate) object from the CL Fulu spec.',
    ),
  ),
  v.metadata({ ref: 'Fulu.BeaconState' }),
)

export type FuluBeaconState = v.InferOutput<typeof FuluBeaconStateSchema>

export const GloasPendingDepositsSchema = v.pipe(
  v.pipe(
    v.array(ElectraPendingDepositSchema),
    v.description('Progressive list of pending deposits.'),
  ),
  v.metadata({ ref: 'Gloas.PendingDeposits' }),
)

export type GloasPendingDeposits = v.InferOutput<typeof GloasPendingDepositsSchema>

export const GloasPendingPartialWithdrawalsSchema = v.pipe(
  v.pipe(
    v.array(ElectraPendingPartialWithdrawalSchema),
    v.description('Progressive list of pending partial withdrawals.'),
  ),
  v.metadata({ ref: 'Gloas.PendingPartialWithdrawals' }),
)

export type GloasPendingPartialWithdrawals = v.InferOutput<
  typeof GloasPendingPartialWithdrawalsSchema
>

export const GloasPendingConsolidationsSchema = v.pipe(
  v.pipe(
    v.array(ElectraPendingConsolidationSchema),
    v.description('Progressive list of pending consolidations.'),
  ),
  v.metadata({ ref: 'Gloas.PendingConsolidations' }),
)

export type GloasPendingConsolidations = v.InferOutput<typeof GloasPendingConsolidationsSchema>

export const GloasBuilderPendingWithdrawalSchema = v.pipe(
  v.pipe(
    v.object({
      fee_recipient: ExecutionAddressSchema,
      amount: Uint64Schema,
      builder_index: Uint64Schema,
    }),
    v.description(
      'The [`BuilderPendingWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingwithdrawal) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.BuilderPendingWithdrawal' }),
)

export type GloasBuilderPendingWithdrawal = v.InferOutput<
  typeof GloasBuilderPendingWithdrawalSchema
>

export const GloasBuilderPendingPaymentSchema = v.pipe(
  v.pipe(
    v.object({
      weight: Uint64Schema,
      withdrawal: GloasBuilderPendingWithdrawalSchema,
      proposer_index: Uint64Schema,
    }),
    v.description(
      'The [`BuilderPendingPayment`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingpayment) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.BuilderPendingPayment' }),
)

export type GloasBuilderPendingPayment = v.InferOutput<typeof GloasBuilderPendingPaymentSchema>

export const GloasBuilderPendingPaymentsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(GloasBuilderPendingPaymentSchema), v.length(64)),
    v.description('Fixed vector of pending builder payments covering two epochs.'),
  ),
  v.metadata({ ref: 'Gloas.BuilderPendingPayments' }),
)

export type GloasBuilderPendingPayments = v.InferOutput<typeof GloasBuilderPendingPaymentsSchema>

export const GloasBuilderPendingWithdrawalsSchema = v.pipe(
  v.pipe(
    v.array(GloasBuilderPendingWithdrawalSchema),
    v.description('Progressive list of pending builder withdrawals.'),
  ),
  v.metadata({ ref: 'Gloas.BuilderPendingWithdrawals' }),
)

export type GloasBuilderPendingWithdrawals = v.InferOutput<
  typeof GloasBuilderPendingWithdrawalsSchema
>

export const GloasExecutionPayloadBidSchema = v.pipe(
  v.pipe(
    v.object({
      parent_block_hash: v.unknown(),
      parent_block_root: RootSchema,
      block_hash: v.unknown(),
      prev_randao: v.unknown(),
      fee_recipient: ExecutionAddressSchema,
      gas_limit: Uint64Schema,
      builder_index: Uint64Schema,
      slot: Uint64Schema,
      value: Uint64Schema,
      execution_payment: Uint64Schema,
      blob_kzg_commitments: v.pipe(v.array(v.unknown()), v.maxLength(4096)),
      execution_requests_root: RootSchema,
    }),
    v.description(
      'The [`ExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadbid) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.ExecutionPayloadBid' }),
)

export type GloasExecutionPayloadBid = v.InferOutput<typeof GloasExecutionPayloadBidSchema>

export const GloasPayloadTimelinessCommitteeSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(Uint64Schema), v.length(512)),
    v.description(
      'The [`PayloadTimelinessCommittee`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-payloadtimelinesscommittee) vector from the CL Gloas spec. Validator indices are in committee order and may contain duplicates.',
    ),
  ),
  v.metadata({ ref: 'Gloas.PayloadTimelinessCommittee' }),
)

export type GloasPayloadTimelinessCommittee = v.InferOutput<
  typeof GloasPayloadTimelinessCommitteeSchema
>

export const GloasBeaconStateSchema = v.pipe(
  v.pipe(
    v.object({
      genesis_time: Uint64Schema,
      genesis_validators_root: RootSchema,
      slot: Uint64Schema,
      fork: ForkSchema,
      latest_block_header: v.pipe(
        v.intersect([
          v.unknown(),
          v.object({
            body_root: v.pipe(
              RootSchema,
              v.description(
                'The tree hash merkle root of the `BeaconBlockBody` for the `BeaconBlock`',
              ),
            ),
          }),
        ]),
        v.description(
          'The [`BeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockheader) object from the CL spec.',
        ),
      ),
      block_roots: v.pipe(
        v.pipe(v.array(RootSchema), v.length(8192)),
        v.description('Fixed vector of 8192 roots.'),
      ),
      state_roots: v.pipe(
        v.pipe(v.array(RootSchema), v.length(8192)),
        v.description('Fixed vector of 8192 roots.'),
      ),
      historical_roots: v.pipe(
        v.pipe(v.array(RootSchema), v.maxLength(16777216)),
        v.description(
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by `historical_summaries`.',
        ),
      ),
      eth1_data: v.pipe(
        v.object({
          deposit_root: v.pipe(RootSchema, v.description('Root of the deposit tree.')),
          deposit_count: v.pipe(Uint64Schema, v.description('Total number of deposits.')),
          block_hash: v.pipe(v.unknown(), v.description('Ethereum 1.x block hash.')),
        }),
        v.description(
          'The [`Eth1Data`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#eth1data) object from the CL spec.',
        ),
      ),
      eth1_data_votes: v.pipe(
        v.pipe(v.array(v.unknown()), v.maxLength(2048)),
        v.description('Variable length list, maximum 2048 items.'),
      ),
      eth1_deposit_index: Uint64Schema,
      validators: v.pipe(v.array(v.unknown()), v.description('Progressive list of validators.')),
      balances: v.pipe(
        v.array(Uint64Schema),
        v.description('Progressive list of validator balances in gwei.'),
      ),
      randao_mixes: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{64}$/)),
              v.metadata({
                examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
              }),
            ),
          ),
          v.length(65536),
        ),
        v.description('Fixed vector of 65536 roots.'),
      ),
      slashings: v.pipe(
        v.pipe(v.array(Uint64Schema), v.length(8192)),
        v.description('Fixed vector of 8192 per-epoch slashed effective balance totals.'),
      ),
      previous_epoch_participation: v.pipe(
        v.array(v.unknown()),
        v.description('Progressive list of validator participation flags for the previous epoch.'),
      ),
      current_epoch_participation: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/)),
            v.description('Unsigned 8 bit integer, max value 255'),
            v.metadata({ examples: ['0'] }),
          ),
        ),
        v.description('Progressive list of validator participation flags for the current epoch.'),
      ),
      justification_bits: v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{2,}$/)),
        v.description('Bit set for every recent justified epoch.'),
        v.metadata({ examples: ['0x01'] }),
      ),
      previous_justified_checkpoint: CheckpointSchema,
      current_justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      inactivity_scores: v.pipe(
        v.array(Uint64Schema),
        v.description('Progressive list of per-validator inactivity scores.'),
      ),
      current_sync_committee: v.unknown(),
      next_sync_committee: v.object({
        pubkeys: v.pipe(v.array(v.unknown()), v.length(512)),
        aggregate_pubkey: v.unknown(),
      }),
      latest_block_hash: v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{64}$/)),
        v.metadata({
          examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
        }),
      ),
      next_withdrawal_index: Uint64Schema,
      next_withdrawal_validator_index: Uint64Schema,
      historical_summaries: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.object({ block_summary_root: RootSchema, state_summary_root: RootSchema }),
              v.description(
                'The [`HistoricalSummary`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#historicalsummary) object from the CL Capella spec.',
              ),
            ),
          ),
          v.maxLength(16777216),
        ),
        v.description('Variable length list, maximum 16777216 items.'),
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
      proposer_lookahead: v.pipe(
        v.pipe(v.array(Uint64Schema), v.length(64)),
        v.description('Fixed vector of proposer indices for the current and next epoch.'),
      ),
      builders: v.pipe(v.array(GloasBuilderSchema), v.description('Progressive list of builders.')),
      next_withdrawal_builder_index: Uint64Schema,
      execution_payload_availability: v.pipe(
        v.unknown(),
        v.description('Payload availability for the slots in SLOTS_PER_HISTORICAL_ROOT (8192).'),
        v.metadata({
          examples: [
            '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
          ],
        }),
      ),
      builder_pending_payments: GloasBuilderPendingPaymentsSchema,
      builder_pending_withdrawals: GloasBuilderPendingWithdrawalsSchema,
      latest_execution_payload_bid: GloasExecutionPayloadBidSchema,
      payload_expected_withdrawals: v.pipe(
        v.pipe(v.array(CapellaWithdrawalSchema), v.maxLength(16)),
        v.description('Progressive list of withdrawals expected in the next execution payload.'),
      ),
      ptc_window: v.pipe(
        v.pipe(v.array(GloasPayloadTimelinessCommitteeSchema), v.length(96)),
        v.description('Fixed vector of 96 payload-timeliness committees.'),
      ),
    }),
    v.description(
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconstate) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.BeaconState' }),
)

export type GloasBeaconState = v.InferOutput<typeof GloasBeaconStateSchema>

export const GloasLightClientBootstrapSchema = v.pipe(
  v.object({
    header: v.pipe(
      v.object({
        beacon: v.unknown(),
        execution_block_hash: v.unknown(),
        execution_branch: v.pipe(
          v.pipe(v.array(RootSchema), v.length(11)),
          v.description(
            'Merkle proof consisting of [`floorlog2(EXECUTION_BLOCK_HASH_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
          ),
        ),
      }),
      v.description(
        'The [`LightClientHeader`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#modified-lightclientheader) object from the CL Gloas spec.',
      ),
    ),
    current_sync_committee: v.unknown(),
    current_sync_committee_branch: v.pipe(
      v.pipe(v.array(RootSchema), v.length(11)),
      v.description(
        'Merkle proof consisting of [`floorlog2(CURRENT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
      ),
    ),
  }),
  v.metadata({ ref: 'Gloas.LightClientBootstrap' }),
)

export type GloasLightClientBootstrap = v.InferOutput<typeof GloasLightClientBootstrapSchema>

export const GloasLightClientUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    next_sync_committee: v.unknown(),
    next_sync_committee_branch: v.pipe(
      v.pipe(v.array(RootSchema), v.length(11)),
      v.description(
        'Merkle proof consisting of [`floorlog2(NEXT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
      ),
    ),
    finalized_header: v.unknown(),
    finality_branch: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Gloas.LightClientUpdate' }),
)

export type GloasLightClientUpdate = v.InferOutput<typeof GloasLightClientUpdateSchema>

export const GloasLightClientFinalityUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    finalized_header: v.unknown(),
    finality_branch: v.pipe(
      v.pipe(v.array(RootSchema), v.length(9)),
      v.description(
        'Merkle proof consisting of [`floorlog2(FINALIZED_ROOT_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
      ),
    ),
    sync_aggregate: v.pipe(
      v.object({
        sync_committee_bits: v.pipe(
          v.unknown(),
          v.description('Aggregation bits of sync'),
          v.metadata({
            examples: [
              '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
            ],
          }),
        ),
        sync_committee_signature: SignatureSchema,
      }),
      v.description(
        'The [`SyncAggregate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#syncaggregate) object from the CL Altair spec.',
      ),
    ),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Gloas.LightClientFinalityUpdate' }),
)

export type GloasLightClientFinalityUpdate = v.InferOutput<
  typeof GloasLightClientFinalityUpdateSchema
>

export const GloasLightClientOptimisticUpdateSchema = v.pipe(
  v.object({
    attested_header: v.unknown(),
    sync_aggregate: v.unknown(),
    signature_slot: Uint64Schema,
  }),
  v.metadata({ ref: 'Gloas.LightClientOptimisticUpdate' }),
)

export type GloasLightClientOptimisticUpdate = v.InferOutput<
  typeof GloasLightClientOptimisticUpdateSchema
>

export const GloasAttesterSlashingSchema = v.pipe(
  v.pipe(
    v.object({
      attestation_1: v.pipe(
        v.object({
          attesting_indices: v.pipe(
            v.pipe(v.array(Uint64Schema), v.maxLength(131072)),
            v.description('Progressive list of attesting validator indices.'),
          ),
          data: Phase0AttestationDataSchema,
          signature: v.pipe(
            SignatureSchema,
            v.description('The BLS signature of the indexed attestation.'),
          ),
        }),
        v.description(
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#indexedattestation) object from the CL Gloas spec.',
        ),
      ),
      attestation_2: v.unknown(),
    }),
    v.description(
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.AttesterSlashing' }),
)

export type GloasAttesterSlashing = v.InferOutput<typeof GloasAttesterSlashingSchema>

export const GloasAttestationSchema = v.pipe(
  v.pipe(
    v.object({
      aggregation_bits: v.pipe(
        v.unknown(),
        v.description(
          'Progressive bitlist of attester aggregation bits, limited to MAX_VALIDATORS_PER_COMMITTEE * MAX_COMMITTEES_PER_SLOT (131072) bits.',
        ),
      ),
      data: Phase0AttestationDataSchema,
      signature: v.pipe(SignatureSchema, v.description('BLS aggregate signature.')),
      committee_bits: v.pipe(
        v.unknown(),
        v.description('Committee bits, a fixed vector of MAX_COMMITTEES_PER_SLOT (64) bits.'),
        v.metadata({ examples: ['0x0000000000000001'] }),
      ),
    }),
    v.description(
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#attestation) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.Attestation' }),
)

export type GloasAttestation = v.InferOutput<typeof GloasAttestationSchema>

export const GloasSignedExecutionPayloadBidSchema = v.pipe(
  v.pipe(
    v.object({ message: GloasExecutionPayloadBidSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadbid) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.SignedExecutionPayloadBid' }),
)

export type GloasSignedExecutionPayloadBid = v.InferOutput<
  typeof GloasSignedExecutionPayloadBidSchema
>

export const GloasPayloadAttestationDataSchema = v.pipe(
  v.pipe(
    v.object({
      beacon_block_root: v.pipe(
        RootSchema,
        v.description('Hash tree root of the beacon block associated with this PTC attestation'),
      ),
      slot: v.pipe(
        Uint64Schema,
        v.description('The slot for which the payload attestation is being made'),
      ),
      payload_present: v.pipe(
        v.boolean(),
        v.description(
          'True if a `SignedExecutionPayloadEnvelope` has been seen referencing this block',
        ),
      ),
      blob_data_available: v.pipe(
        v.boolean(),
        v.description('True if blob data is available for this block'),
      ),
    }),
    v.description(
      'The [`PayloadAttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationdata) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.PayloadAttestationData' }),
)

export type GloasPayloadAttestationData = v.InferOutput<typeof GloasPayloadAttestationDataSchema>

export const GloasPayloadAttestationSchema = v.pipe(
  v.pipe(
    v.object({
      aggregation_bits: v.pipe(
        v.unknown(),
        v.description('Fixed vector of PTC_SIZE (512) bits.'),
        v.metadata({
          examples: [
            '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
          ],
        }),
      ),
      data: GloasPayloadAttestationDataSchema,
      signature: SignatureSchema,
    }),
    v.description(
      'The [`PayloadAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestation) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.PayloadAttestation' }),
)

export type GloasPayloadAttestation = v.InferOutput<typeof GloasPayloadAttestationSchema>

export const GloasBeaconBlockSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        slot: v.pipe(Uint64Schema, v.description('The slot to which this block corresponds.')),
        proposer_index: v.pipe(
          Uint64Schema,
          v.description('Index of validator in validator registry.'),
        ),
        parent_root: v.pipe(
          RootSchema,
          v.description('The signing Merkle root of the parent `BeaconBlock`.'),
        ),
        state_root: v.pipe(
          RootSchema,
          v.description('The tree hash Merkle root of the `BeaconState` for the `BeaconBlock`.'),
        ),
      }),
      v.object({
        body: v.pipe(
          v.object({
            randao_reveal: v.pipe(
              SignatureSchema,
              v.description('The RANDAO reveal value provided by the validator.'),
            ),
            eth1_data: v.unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: v.pipe(v.array(Phase0ProposerSlashingSchema), v.maxLength(16)),
            attester_slashings: v.pipe(v.array(GloasAttesterSlashingSchema), v.maxLength(1)),
            attestations: v.pipe(v.array(GloasAttestationSchema), v.maxLength(8)),
            deposits: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      proof: v.pipe(
                        v.pipe(v.array(RootSchema), v.length(33)),
                        v.description('Branch in the deposit tree.'),
                      ),
                      data: v.pipe(
                        v.object({
                          pubkey: v.unknown(),
                          withdrawal_credentials: v.pipe(
                            RootSchema,
                            v.description('The withdrawal credentials.'),
                          ),
                          amount: v.pipe(Uint64Schema, v.description('Amount in Gwei.')),
                          signature: v.pipe(
                            SignatureSchema,
                            v.description('Container self-signature.'),
                          ),
                        }),
                        v.description(
                          'The [`DepositData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#depositdata) object from the CL spec.',
                        ),
                      ),
                    }),
                    v.description(
                      'The [`Deposit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#deposit) object from the CL spec.',
                    ),
                  ),
                ),
                v.maxLength(0),
              ),
              v.description(
                'Legacy deposits have been disabled since Fulu. This list must be empty.',
              ),
            ),
            voluntary_exits: v.pipe(v.array(Phase0SignedVoluntaryExitSchema), v.maxLength(16)),
            sync_aggregate: v.unknown(),
            bls_to_execution_changes: v.pipe(
              v.array(CapellaSignedBLSToExecutionChangeSchema),
              v.maxLength(16),
            ),
            signed_execution_payload_bid: GloasSignedExecutionPayloadBidSchema,
            payload_attestations: v.pipe(
              v.pipe(v.array(GloasPayloadAttestationSchema), v.maxLength(4)),
              v.description('Payload attestations for the parent beacon block.'),
            ),
            parent_execution_requests: v.unknown(),
          }),
          v.description(
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconblockbody) object from the CL Gloas spec.',
          ),
        ),
      }),
    ]),
    v.description(
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#beaconblock) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.BeaconBlock' }),
)

export type GloasBeaconBlock = v.InferOutput<typeof GloasBeaconBlockSchema>

export const GloasSignedBeaconBlockSchema = v.pipe(
  v.pipe(
    v.object({ message: GloasBeaconBlockSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.SignedBeaconBlock' }),
)

export type GloasSignedBeaconBlock = v.InferOutput<typeof GloasSignedBeaconBlockSchema>

export const GloasExecutionPayloadSchema = v.pipe(
  v.pipe(
    v.object({
      parent_hash: v.unknown(),
      fee_recipient: ExecutionAddressSchema,
      state_root: v.unknown(),
      receipts_root: v.unknown(),
      logs_bloom: v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{512}$/)),
        v.metadata({
          examples: [
            '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
          ],
        }),
      ),
      prev_randao: v.unknown(),
      block_number: Uint64Schema,
      gas_limit: Uint64Schema,
      gas_used: Uint64Schema,
      timestamp: Uint64Schema,
      extra_data: v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{0,64}$/)),
        v.description('Extra data on the execution (Ethereum 1) network.'),
        v.metadata({
          examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
        }),
      ),
      base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
      block_hash: v.unknown(),
      transactions: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x([a-fA-F0-9]{2})*$/)),
              v.description('A transaction encoded as a `ProgressiveByteList`.'),
              v.metadata({
                examples: [
                  '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
                ],
              }),
            ),
          ),
          v.maxLength(1048576),
        ),
        v.description('Progressive list of transactions.'),
      ),
      withdrawals: v.pipe(
        v.pipe(v.array(CapellaWithdrawalSchema), v.maxLength(16)),
        v.description('Progressive list of withdrawals.'),
      ),
      blob_gas_used: Uint64Schema,
      excess_blob_gas: Uint64Schema,
      block_access_list: v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x([a-fA-F0-9]{2})*$/)),
        v.description(
          'RLP encoded `BlockAccessList` represented as a `ProgressiveByteList`, as defined in [EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)',
        ),
        v.metadata({
          examples: [
            '0xe5e494abcf8e0d4e9587369b2301d0790347320302cc09c0c0cac90187b1a2bc2ec50000c0c0',
          ],
        }),
      ),
      slot_number: Uint64Schema,
    }),
    v.description(
      'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayload) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.ExecutionPayload' }),
)

export type GloasExecutionPayload = v.InferOutput<typeof GloasExecutionPayloadSchema>

export const GloasExecutionPayloadEnvelopeSchema = v.pipe(
  v.pipe(
    v.object({
      payload: GloasExecutionPayloadSchema,
      execution_requests: v.pipe(
        v.object({
          deposits: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  pubkey: v.pipe(v.unknown(), v.description('BLS public key of validator.')),
                  withdrawal_credentials: v.pipe(
                    RootSchema,
                    v.description('The withdrawal credentials.'),
                  ),
                  amount: v.pipe(Uint64Schema, v.description('The value to be deposited (gwei).')),
                  signature: SignatureSchema,
                  index: v.pipe(Uint64Schema, v.description('The index of the deposit request.')),
                }),
                v.description(
                  'The [`DepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#depositrequest) object from the CL Electra spec.',
                ),
              ),
            ),
            v.description('Progressive list of deposit requests.'),
          ),
          withdrawals: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    source_address: v.pipe(
                      ExecutionAddressSchema,
                      v.description('Execution address which sent the request.'),
                    ),
                    validator_pubkey: v.pipe(
                      v.unknown(),
                      v.description('BLS public key of validator.'),
                    ),
                    amount: v.pipe(
                      Uint64Schema,
                      v.description('The value to be withdrawn (gwei).'),
                    ),
                  }),
                  v.description(
                    'The [`WithdrawalRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#withdrawalrequest) object from the CL Electra spec.',
                  ),
                ),
              ),
              v.maxLength(16),
            ),
            v.description('Progressive list of withdrawal requests.'),
          ),
          consolidations: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    source_address: v.pipe(
                      ExecutionAddressSchema,
                      v.description('Execution address which sent the request.'),
                    ),
                    source_pubkey: v.pipe(
                      v.unknown(),
                      v.description('BLS public key of validator to consolidate from.'),
                    ),
                    target_pubkey: v.pipe(
                      v.unknown(),
                      v.description('BLS public key of validator to consolidate to.'),
                    ),
                  }),
                  v.description(
                    'The [`ConsolidationRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#consolidationrequest) object from the CL Electra spec.',
                  ),
                ),
              ),
              v.maxLength(2),
            ),
            v.description('Progressive list of consolidation requests.'),
          ),
          builder_deposits: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    pubkey: v.pipe(v.unknown(), v.description('BLS public key of builder.')),
                    withdrawal_credentials: v.pipe(
                      v.unknown(),
                      v.description('The withdrawal credentials.'),
                    ),
                    amount: v.pipe(
                      Uint64Schema,
                      v.description('The value to be deposited (gwei).'),
                    ),
                    signature: SignatureSchema,
                  }),
                  v.description(
                    'The [`BuilderDepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderdepositrequest) object from the CL Gloas spec.',
                  ),
                ),
              ),
              v.maxLength(64),
            ),
            v.description('Progressive list of builder deposit requests.'),
          ),
          builder_exits: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    source_address: v.pipe(
                      ExecutionAddressSchema,
                      v.description('Execution address which sent the request.'),
                    ),
                    pubkey: v.pipe(v.unknown(), v.description('BLS public key of builder.')),
                  }),
                  v.description(
                    'The [`BuilderExitRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderexitrequest) object from the CL Gloas spec.',
                  ),
                ),
              ),
              v.maxLength(16),
            ),
            v.description('Progressive list of builder exit requests.'),
          ),
        }),
        v.description(
          'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionrequests) object from the CL Gloas spec.',
        ),
      ),
      builder_index: v.pipe(
        Uint64Schema,
        v.description('Index of the builder that created this execution payload'),
      ),
      beacon_block_root: v.pipe(
        RootSchema,
        v.description('Root of the beacon block for this payload'),
      ),
      parent_beacon_block_root: v.pipe(
        RootSchema,
        v.description('Root of the parent beacon block'),
      ),
    }),
    v.description(
      'The [`ExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadenvelope) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.ExecutionPayloadEnvelope' }),
)

export type GloasExecutionPayloadEnvelope = v.InferOutput<
  typeof GloasExecutionPayloadEnvelopeSchema
>

export const GloasBlockContentsSchema = v.pipe(
  v.pipe(
    v.object({
      block: GloasBeaconBlockSchema,
      execution_payload_envelope: GloasExecutionPayloadEnvelopeSchema,
      kzg_proofs: v.unknown(),
      blobs: BlobsSchema,
    }),
    v.description(
      'Block contents for self-building, including the execution payload envelope\nand blobs. This enables stateless failover to another beacon node for publishing,\nas all required data is returned in a single response.\n',
    ),
  ),
  v.metadata({ ref: 'Gloas.BlockContents' }),
)

export type GloasBlockContents = v.InferOutput<typeof GloasBlockContentsSchema>

export const GloasSignedExecutionPayloadEnvelopeSchema = v.pipe(
  v.pipe(
    v.object({
      message: GloasExecutionPayloadEnvelopeSchema,
      signature: v.pipe(
        SignatureSchema,
        v.description('BLS signature of the execution payload envelope'),
      ),
    }),
    v.description(
      'The [`SignedExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadenvelope) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.SignedExecutionPayloadEnvelope' }),
)

export type GloasSignedExecutionPayloadEnvelope = v.InferOutput<
  typeof GloasSignedExecutionPayloadEnvelopeSchema
>

export const GloasSignedExecutionPayloadEnvelopeContentsSchema = v.pipe(
  v.pipe(
    v.object({
      signed_execution_payload_envelope: GloasSignedExecutionPayloadEnvelopeSchema,
      kzg_proofs: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{96}$/)),
            v.description(
              'A G1 curve point. Used for verifying that the `KZGCommitment` for a given `Blob` is correct.',
            ),
          ),
        ),
        v.minLength(0),
        v.maxLength(524288),
      ),
      blobs: BlobsSchema,
    }),
    v.description(
      'Signed execution payload envelope bundled with blobs and KZG proofs for stateless\npublishing. Used when the validator client publishes to a beacon node that does not\nhave the blobs cached (e.g. multi-BN setups, distributed validators, failover).\n',
    ),
  ),
  v.metadata({ ref: 'Gloas.SignedExecutionPayloadEnvelopeContents' }),
)

export type GloasSignedExecutionPayloadEnvelopeContents = v.InferOutput<
  typeof GloasSignedExecutionPayloadEnvelopeContentsSchema
>

export const GloasPayloadAttestationMessageSchema = v.pipe(
  v.pipe(
    v.object({
      validator_index: v.pipe(
        Uint64Schema,
        v.description('Index of the validator submitting the payload attestation'),
      ),
      data: GloasPayloadAttestationDataSchema,
      signature: v.pipe(
        SignatureSchema,
        v.description('BLS signature of the payload attestation data'),
      ),
    }),
    v.description(
      'The [`PayloadAttestationMessage`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationmessage) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.PayloadAttestationMessage' }),
)

export type GloasPayloadAttestationMessage = v.InferOutput<
  typeof GloasPayloadAttestationMessageSchema
>

export const GloasSignedAggregateAndProofSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.intersect([
        v.pipe(
          v.object({ aggregator_index: Uint64Schema, aggregate: GloasAttestationSchema }),
          v.description(
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#aggregateandproof) without selection_proof',
          ),
        ),
        v.object({ selection_proof: SignatureSchema }),
      ]),
      signature: SignatureSchema,
    }),
    v.description(
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#signedaggregateandproof) object',
    ),
  ),
  v.metadata({ ref: 'Gloas.SignedAggregateAndProof' }),
)

export type GloasSignedAggregateAndProof = v.InferOutput<typeof GloasSignedAggregateAndProofSchema>

export const GloasProposerPreferencesSchema = v.pipe(
  v.pipe(
    v.object({
      dependent_root: v.pipe(
        RootSchema,
        v.description(
          "Shuffling dependent root for the epoch of `proposal_slot`, based on the validator's head.",
        ),
      ),
      proposal_slot: v.pipe(
        Uint64Schema,
        v.description('Slot for which the validator is the proposer.'),
      ),
      validator_index: v.pipe(Uint64Schema, v.description('Index of the proposing validator.')),
      fee_recipient: v.pipe(
        ExecutionAddressSchema,
        v.description('Address to receive the builder payment.'),
      ),
      target_gas_limit: v.pipe(
        Uint64Schema,
        v.description('Preferred gas limit for the execution payload.'),
      ),
    }),
    v.description(
      'The [`ProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-proposerpreferences) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.ProposerPreferences' }),
)

export type GloasProposerPreferences = v.InferOutput<typeof GloasProposerPreferencesSchema>

export const GloasSignedProposerPreferencesSchema = v.pipe(
  v.pipe(
    v.object({ message: GloasProposerPreferencesSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-signedproposerpreferences) object from the CL Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.SignedProposerPreferences' }),
)

export type GloasSignedProposerPreferences = v.InferOutput<
  typeof GloasSignedProposerPreferencesSchema
>

export const FuluBlockContentsSchema = v.pipe(
  v.pipe(
    v.object({
      block: v.pipe(
        v.intersect([
          v.unknown(),
          v.object({
            body: v.intersect([
              v.unknown(),
              v.object({
                execution_payload: v.intersect([
                  v.lazy(
                    () =>
                      Paths1eth1v21beacon1blindedBlocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayloadHeaderAllOf0,
                  ),
                  v.object({ transactions: v.unknown(), withdrawals: v.unknown() }),
                ]),
                execution_requests: v.unknown(),
              }),
            ]),
          }),
        ]),
        v.description(
          'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec.',
        ),
      ),
      kzg_proofs: v.pipe(
        v.unknown(),
        v.description('Cell proofs of the blobs as defined in EIP-7594'),
      ),
      blobs: BlobsSchema,
    }),
    v.description('The required object for block production according to the Fulu CL spec.'),
  ),
  v.metadata({ ref: 'Fulu.BlockContents' }),
)

export type FuluBlockContents = v.InferOutput<typeof FuluBlockContentsSchema>

export const FuluSignedBlockContentsSchema = v.pipe(
  v.pipe(
    v.object({
      signed_block: ElectraSignedBeaconBlockSchema,
      kzg_proofs: v.pipe(
        v.unknown(),
        v.description('Cell proofs of the blobs as defined in EIP-7594'),
      ),
      blobs: BlobsSchema,
    }),
    v.description(
      'The required signed components of block production according to the Fulu CL spec.',
    ),
  ),
  v.metadata({ ref: 'Fulu.SignedBlockContents' }),
)

export type FuluSignedBlockContents = v.InferOutput<typeof FuluSignedBlockContentsSchema>

export const FuluDataColumnSidecarsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          index: Uint64Schema,
          column: v.pipe(v.array(v.unknown()), v.minLength(0), v.maxLength(4096)),
          kzg_commitments: v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{96}$/)),
                v.description(
                  'A G1 curve point. Same as BLS standard "is valid pubkey" check but also allows `0x00..00` for point-at-infinity',
                ),
                v.metadata({
                  examples: [
                    '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
                  ],
                }),
              ),
            ),
            v.minLength(0),
            v.maxLength(4096),
          ),
          kzg_proofs: v.pipe(
            v.array(
              v.lazy(
                () =>
                  Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
              ),
            ),
            v.minLength(0),
            v.maxLength(4096),
          ),
          signed_block_header: Phase0SignedBeaconBlockHeaderSchema,
          kzg_commitments_inclusion_proof: v.pipe(v.array(v.unknown()), v.length(4)),
        }),
        v.description(
          'A [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/das-core.md#datacolumnsidecar) as defined in the Fulu consensus spec.',
        ),
      ),
    ),
    v.minLength(0),
    v.maxLength(128),
  ),
  v.metadata({ ref: 'Fulu.DataColumnSidecars' }),
)

export type FuluDataColumnSidecars = v.InferOutput<typeof FuluDataColumnSidecarsSchema>

export const GloasDataColumnSidecarsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          index: Uint64Schema,
          column: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{4096}$/)),
                  v.description(
                    'A data column is `FIELD_ELEMENTS_PER_CELL * size_of(BLSFieldElement) = 64 * 32 = 2048` bytes (`DATA`) representing a Cell as defined in Fulu',
                  ),
                ),
              ),
              v.maxLength(4096),
            ),
            v.description('Progressive list of cells.'),
          ),
          kzg_proofs: v.pipe(
            v.pipe(
              v.array(
                v.lazy(
                  () =>
                    Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
                ),
              ),
              v.maxLength(4096),
            ),
            v.description('Progressive list of KZG proofs.'),
          ),
          slot: Uint64Schema,
          beacon_block_root: RootSchema,
        }),
        v.description(
          'The [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#modified-datacolumnsidecar) object from the CL Gloas spec.',
        ),
      ),
    ),
    v.minLength(0),
    v.maxLength(128),
  ),
  v.metadata({ ref: 'Gloas.DataColumnSidecars' }),
)

export type GloasDataColumnSidecars = v.InferOutput<typeof GloasDataColumnSidecarsSchema>

export const GloasBuilderRequestAuthSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x(?:[a-fA-F0-9]{2}){1,4096}$/)),
        v.description(
          "Opaque authentication data unique to the builder, agreed upon out of band. The meaning of\nthe up to `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes is left to the two parties; the builder checks the\nexact bytes when it verifies. When no value has been agreed out of band, implementations\nSHOULD default to the builder's hostname derived from its URL, see\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data),\nso proposers with no prior relationship can construct an identical `data`\ndeterministically. A zero-length `data` is invalid.\n",
        ),
        v.metadata({ examples: ['0x1234567890abcdef'] }),
      ),
      slot: v.intersect([
        Uint64Schema,
        v.pipe(v.any(), v.description('The proposal slot this request is authorized for.')),
      ]),
    }),
    v.description(
      'The [`BuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#builderrequestauth) object from the Builder API Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.BuilderRequestAuth' }),
)

export type GloasBuilderRequestAuth = v.InferOutput<typeof GloasBuilderRequestAuthSchema>

export const GloasSignedBuilderRequestAuthSchema = v.pipe(
  v.pipe(
    v.object({ message: GloasBuilderRequestAuthSchema, signature: SignatureSchema }),
    v.description(
      'The [`SignedBuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#signedbuilderrequestauth) object from the Builder API Gloas spec.',
    ),
  ),
  v.metadata({ ref: 'Gloas.SignedBuilderRequestAuth' }),
)

export type GloasSignedBuilderRequestAuth = v.InferOutput<
  typeof GloasSignedBuilderRequestAuthSchema
>

export const GloasBuilderEntrySchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url(), v.maxCodePoints(2048)),
        v.description("Where this entry's bid request is sent."),
        v.metadata({ examples: ['https://builder.example.com'] }),
      ),
      auth: v.intersect([
        GloasSignedBuilderRequestAuthSchema,
        v.pipe(
          v.any(),
          v.description(
            "Authenticates this entry's bid request to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.",
          ),
        ),
      ]),
      builder_pubkeys: v.pipe(
        v.pipe(
          v.array(
            v.intersect([
              v.unknown(),
              v.pipe(v.any(), v.description("A builder's BLS public key.")),
            ]),
          ),
          v.maxLength(64),
        ),
        v.description(
          'The builder BLS public keys this entry accepts bids from. Empty accepts any builder; otherwise a bid not signed by one of them MUST NOT be accepted.',
        ),
      ),
      max_execution_payment: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            "Cap, in Gwei, on the `execution_payment` counted. The builder's bid is valued at `value` plus `min(execution_payment, max_execution_payment)`, for both the `min_bid` floor and the bid weighting. A builder with stored preferences MUST NOT set `execution_payment` above it, per the builder-specs.",
          ),
          v.metadata({ examples: ['1000000000'] }),
        ),
      ]),
      min_bid: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum total payment, in Gwei, accepted from this builder. A bid whose `value` plus counted `execution_payment` (see `max_execution_payment`) is below this MUST be rejected.',
          ),
          v.metadata({ examples: ['10000000'] }),
        ),
      ]),
      builder_boost_factor: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            "Percentage multiplier applied to this builder's bid once it has passed the `min_bid`\ncheck. Its weighted value is `builder_boost_factor * builder_bid_value`, where\n`builder_bid_value` is the bid's `value` plus `min(execution_payment, max_execution_payment)`.\nThe sum saturates at `2**64 - 1`, so the weighted value fits in 128 bits.\n\nBids are compared by weighted value. Against the local payload, the local value is\nweighted by `100`, so a factor below `100` favors the local payload and one above\n`100` favors this builder.\n\nServers must support the following values, which encode common preferences:\n\n* `builder_boost_factor=0`: prefer the local payload unless an error makes it unviable.\n* `builder_boost_factor=100`: profit maximization mode; choose whichever pays more.\n* `builder_boost_factor=2**64 - 1`: prefer this builder unless an error or health check\n  makes it unviable.\n\nServers should compute weighted values without overflow or loss of precision.\n",
          ),
          v.metadata({ examples: ['100'] }),
        ),
      ]),
    }),
    v.description(
      "A per-builder input the validator client supplies on a block-production request.\n\nEach entry is a bid request sent to its `url`, authenticated by its `auth`, which the\nbuilder requires on every request. No two entries may share both their `url` and their\n`auth`'s `data`, and one request is made per entry, so several MAY share a `url` with\ndifferent `data`.\n\n`auth` is the `SignedBuilderRequestAuth` object from the Builder API Gloas spec.\n\nA `BuilderEntry` never reaches a builder, so it has no Builder API definition. Its SSZ\ncontainer and constants are:\n\n    MAX_BUILDER_ENTRIES = 64\n    MAX_BUILDER_URL_SIZE = 2048\n    MAX_BUILDER_PUBKEYS = 64\n\n    class BuilderEntry(Container):\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        builder_pubkeys: List[BLSPubkey, MAX_BUILDER_PUBKEYS]\n        max_execution_payment: Gwei\n        min_bid: Gwei\n        builder_boost_factor: uint64\n\nIn either encoding, a zero-length `url` is invalid.\n",
    ),
  ),
  v.metadata({ ref: 'Gloas.BuilderEntry' }),
)

export type GloasBuilderEntry = v.InferOutput<typeof GloasBuilderEntrySchema>

export const GloasBuilderConfigSchema = v.pipe(
  v.pipe(
    v.object({
      min_bid: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
          ),
          v.metadata({ examples: ['10000000'] }),
        ),
      ]),
      builder_boost_factor: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
          ),
          v.metadata({ examples: ['100'] }),
        ),
      ]),
      builders: v.pipe(
        v.pipe(v.array(GloasBuilderEntrySchema), v.maxLength(64)),
        v.description(
          'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
        ),
      ),
    }),
    v.description(
      'The resolved per-key builder config the validator client sends on a block-production request.\nEntries arrive fully resolved, so a requested bid is governed by its own `BuilderEntry`; the\ntop-level `min_bid` and `builder_boost_factor` apply to bids received over p2p.\n\nIts SSZ container is:\n\n    class BuilderConfig(Container):\n        min_bid: Gwei\n        builder_boost_factor: uint64\n        builders: List[BuilderEntry, MAX_BUILDER_ENTRIES]\n',
    ),
  ),
  v.metadata({ ref: 'Gloas.BuilderConfig' }),
)

export type GloasBuilderConfig = v.InferOutput<typeof GloasBuilderConfigSchema>

export const GloasBuilderPreferencesEntrySchema = v.pipe(
  v.pipe(
    v.object({
      proposer_pubkey: v.pipe(
        v.pipe(
          v.pipe(v.string(), v.hexadecimal(), v.regex(/^0x[a-fA-F0-9]{96}$/)),
          v.description(
            "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._",
          ),
          v.metadata({
            examples: [
              '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
            ],
          }),
        ),
        v.description('The BLS public key of the proposer these preferences apply to.'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url(), v.maxCodePoints(2048)),
        v.description(
          "The URL this entry's preferences are submitted to. Multiple entries MAY share a `url`; the beacon node makes one submission per entry.",
        ),
        v.metadata({ examples: ['https://builder.example.com'] }),
      ),
      auth: v.pipe(
        GloasSignedBuilderRequestAuthSchema,
        v.description(
          'Authenticates this submission to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.',
        ),
      ),
      max_execution_payment: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum execution-layer payment, in Gwei, submitted to this builder so it can shape its bid.',
          ),
          v.metadata({ examples: ['1000000000'] }),
        ),
      ]),
    }),
    v.description(
      "A per-builder preference the validator client asks the beacon node to submit ahead of the bid\nrequest, one entry per builder per proposer. A single submission batches these across the\nvalidator client's proposers, so each entry names the proposer it belongs to in\n`proposer_pubkey`. It is a dedicated type, distinct from the block-production `BuilderEntry`.\n\nThe entry pairs the beacon node's routing with the payload the builder receives, so like\n`BuilderEntry` it has no Builder API definition. Its SSZ container uses that type's constants\nand the `SignedBuilderRequestAuth` object from the Builder API Gloas spec:\n\n    class BuilderPreferencesEntry(Container):\n        proposer_pubkey: BLSPubkey  # the proposer these preferences belong to\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        max_execution_payment: Gwei\n\nIn either encoding, a zero-length `url` is invalid.\n",
    ),
  ),
  v.metadata({ ref: 'Gloas.BuilderPreferencesEntry' }),
)

export type GloasBuilderPreferencesEntry = v.InferOutput<typeof GloasBuilderPreferencesEntrySchema>

export const ExtraDataSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Extra data that may differ between clients, or an empty object if none is provided.',
    ),
  ),
  v.metadata({ ref: 'ExtraData' }),
)

export type ExtraData = v.InferOutput<typeof ExtraDataSchema>

export const NodeSchema = v.pipe(
  v.pipe(
    v.object({
      slot: v.pipe(Uint64Schema, v.description('The slot to which this block corresponds.')),
      block_root: v.pipe(
        RootSchema,
        v.description('The signing merkle root of the `BeaconBlock`.'),
      ),
      parent_root: v.pipe(
        RootSchema,
        v.description('The signing merkle root of the parent `BeaconBlock`.'),
      ),
      justified_epoch: Uint64Schema,
      finalized_epoch: Uint64Schema,
      weight: Uint64Schema,
      validity: v.picklist(['valid', 'invalid', 'optimistic']),
      execution_block_hash: v.pipe(
        v.unknown(),
        v.description('The `block_hash` from the `execution_payload` of the `BeaconBlock`'),
      ),
      extra_data: v.optional(ExtraDataSchema),
    }),
    v.description('fork choice node attributes'),
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeV2Schema = v.pipe(
  v.pipe(
    v.object({
      slot: v.pipe(Uint64Schema, v.description('The slot of the beacon block.')),
      block_root: v.pipe(RootSchema, v.description('The hash tree root of the beacon block.')),
      payload_status: v.pipe(
        v.picklist(['pending', 'empty', 'full']),
        v.description(
          "- `pending`: the parent of this block's `empty` and `full` nodes. This node remains after the payload is received.\n- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n",
        ),
      ),
      parent_root: v.pipe(
        RootSchema,
        v.description(
          "The block root of the parent fork choice node. For Gloas `empty` and `full` nodes, this equals\n`block_root`, pointing to the same block's `pending` node. Otherwise, it is the beacon block's `parent_root`.\n",
        ),
      ),
      parent_payload_status: v.pipe(
        v.union([v.null(), v.picklist(['pending', 'empty', 'full'])]),
        v.description(
          'The payload status of the parent fork choice node. Null if the parent is not retained in the fork choice tree.',
        ),
      ),
      justified_checkpoint: v.pipe(
        CheckpointSchema,
        v.description('The justified checkpoint recorded for this fork choice node.'),
      ),
      finalized_checkpoint: v.pipe(
        CheckpointSchema,
        v.description('The finalized checkpoint recorded for this fork choice node.'),
      ),
      weight: v.pipe(
        Uint64Schema,
        v.description('The raw stored weight of this fork choice node in Gwei.'),
      ),
      validity: v.pipe(
        v.picklist(['valid', 'invalid', 'optimistic']),
        v.description('The execution validity of the chain ending at `execution_block_hash`.'),
      ),
      execution_block_hash: v.pipe(
        v.unknown(),
        v.description(
          "For `full` nodes, the block's execution payload hash. For Gloas `pending` and `empty` nodes,\nthe bid's `parent_block_hash`.\n",
        ),
      ),
      payload_attester_count: v.pipe(
        Uint64Schema,
        v.description('Number of PTC positions with a recorded vote.'),
      ),
      payload_availability_yes_count: v.pipe(
        Uint64Schema,
        v.description('Number of PTC positions voting that the payload was received on time.'),
      ),
      payload_data_availability_yes_count: v.pipe(
        Uint64Schema,
        v.description('Number of PTC positions voting that the blob data is available.'),
      ),
      extra_data: ExtraDataSchema,
    }),
    v.description('A fork choice node, identified by its block root and payload status.'),
  ),
  v.metadata({ ref: 'NodeV2' }),
)

export type NodeV2 = v.InferOutput<typeof NodeV2Schema>

export const SyncCommitteeRewardsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          validator_index: v.pipe(
            Uint64Schema,
            v.description('one entry for every validator participating in the sync committee'),
            v.metadata({ examples: ['0'] }),
          ),
          reward: v.pipe(
            v.string(),
            v.description('sync committee reward in gwei for the validator'),
            v.metadata({ examples: ['2000'] }),
          ),
        }),
        v.description('Rewards info for a single sync committee member'),
      ),
    ),
    v.description('Rewards info for sync committee members'),
  ),
  v.metadata({ ref: 'SyncCommitteeRewards' }),
)

export type SyncCommitteeRewards = v.InferOutput<typeof SyncCommitteeRewardsSchema>

export const BlockRewardsSchema = v.pipe(
  v.pipe(
    v.object({
      proposer_index: v.pipe(
        Uint64Schema,
        v.description('proposer of the block, the proposer index who receives these rewards'),
        v.metadata({ examples: ['123'] }),
      ),
      total: v.pipe(
        Uint64Schema,
        v.description(
          'total block reward in gwei, equal to attestations + sync_aggregate + proposer_slashings + attester_slashings',
        ),
        v.metadata({ examples: ['123'] }),
      ),
      attestations: v.pipe(
        Uint64Schema,
        v.description('block reward component due to included attestations in gwei'),
        v.metadata({ examples: ['123'] }),
      ),
      sync_aggregate: v.pipe(
        Uint64Schema,
        v.description('block reward component due to included sync_aggregate in gwei'),
        v.metadata({ examples: ['123'] }),
      ),
      proposer_slashings: v.pipe(
        Uint64Schema,
        v.description('block reward component due to included proposer_slashings in gwei'),
        v.metadata({ examples: ['123'] }),
      ),
      attester_slashings: v.pipe(
        Uint64Schema,
        v.description('block reward component due to included attester_slashings in gwei'),
        v.metadata({ examples: ['123'] }),
      ),
    }),
    v.description('Rewards info for a single block'),
  ),
  v.metadata({ ref: 'BlockRewards' }),
)

export type BlockRewards = v.InferOutput<typeof BlockRewardsSchema>

export const AttestationsRewardsSchema = v.pipe(
  v.pipe(
    v.object({
      ideal_rewards: v.array(
        v.pipe(
          v.object({
            effective_balance: v.pipe(
              Uint64Schema,
              v.description("validator's effective balance in gwei"),
              v.metadata({ examples: ['1000000000'] }),
            ),
            head: v.pipe(
              v.unknown(),
              v.description("Ideal attester's reward for head vote in gwei"),
              v.metadata({ examples: ['2500'] }),
            ),
            target: v.pipe(
              v.unknown(),
              v.description("Ideal attester's reward for target vote in gwei"),
              v.metadata({ examples: ['5000'] }),
            ),
            source: v.pipe(
              v.unknown(),
              v.description("Ideal attester's reward for source vote in gwei"),
              v.metadata({ examples: ['5000'] }),
            ),
            inclusion_delay: v.optional(
              v.pipe(
                Uint64Schema,
                v.description("Ideal attester's inclusion_delay reward in gwei (phase0 only)"),
                v.metadata({ examples: ['5000'] }),
              ),
            ),
            inactivity: v.pipe(
              v.unknown(),
              v.description("Ideal attester's inactivity penalty in gwei"),
              v.metadata({ examples: ['5000'] }),
            ),
          }),
          v.description('Ideal rewards info for a single attestation'),
        ),
      ),
      total_rewards: v.array(
        v.pipe(
          v.object({
            validator_index: v.pipe(
              Uint64Schema,
              v.description(
                'one entry for every validator based on their attestations in the epoch',
              ),
              v.metadata({ examples: ['0'] }),
            ),
            head: v.pipe(
              v.unknown(),
              v.description("attester's reward for head vote in gwei"),
              v.metadata({ examples: ['2000'] }),
            ),
            target: v.pipe(
              v.unknown(),
              v.description("attester's reward for target vote in gwei"),
              v.metadata({ examples: ['2000'] }),
            ),
            source: v.pipe(
              v.unknown(),
              v.description("attester's reward for source vote in gwei"),
              v.metadata({ examples: ['4000'] }),
            ),
            inclusion_delay: v.optional(
              v.pipe(
                Uint64Schema,
                v.description("attester's inclusion_delay reward in gwei (phase0 only)"),
                v.metadata({ examples: ['2000'] }),
              ),
            ),
            inactivity: v.pipe(
              v.unknown(),
              v.description("attester's inactivity penalty in gwei"),
              v.metadata({ examples: ['2000'] }),
            ),
          }),
          v.description('Rewards info for a single attestation'),
        ),
      ),
    }),
    v.description('Rewards info for attestations'),
  ),
  v.metadata({ ref: 'AttestationsRewards' }),
)

export type AttestationsRewards = v.InferOutput<typeof AttestationsRewardsSchema>

export const StateIdParamsSchema = resolver(v.string())
export const BlockIdParamsSchema = resolver(v.string())
export const BlockRootParamsSchema = resolver(RootSchema)
export const SkipRandaoVerificationParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.metadata({ type: 'string', minLength: 0, maxLength: 0 }),
    v.transform((input) => (input === '' ? undefined : input)),
    v.string(),
    v.codePoints(0),
  ),
)

export const EthConsensusVersionHeaderSchema = resolver(ConsensusVersionSchema)
export const EthExecutionPayloadBlindedHeaderSchema = resolver(v.boolean())
export const EthExecutionPayloadValueHeaderSchema = resolver(
  EthConsensusBlockValueSchemaHeaderSchema,
)
export const EthConsensusBlockValueHeaderSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['1'] })),
)
export const EthExecutionPayloadIncludedHeaderSchema = resolver(v.boolean())

export const InvalidRequestResponse = {
  description: 'Invalid request syntax.',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          code: v.pipe(
            v.number(),
            v.description(
              'Either specific error code in case of invalid request or http status code',
            ),
            v.metadata({ examples: [400] }),
          ),
          message: v.pipe(v.string(), v.description('Message describing error')),
          stacktraces: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Optional stacktraces, sent when node is in debug mode'),
            ),
          ),
        }),
      ),
    },
  },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          code: v.pipe(
            v.number(),
            v.description(
              'Either specific error code in case of invalid request or http status code',
            ),
            v.metadata({ examples: [404] }),
          ),
          message: v.pipe(v.string(), v.description('Message describing error')),
          stacktraces: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Optional stacktraces, sent when node is in debug mode'),
            ),
          ),
        }),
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
        v.object({
          code: v.pipe(
            v.number(),
            v.description(
              'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
            ),
            v.metadata({ examples: [406] }),
          ),
          message: v.pipe(v.string(), v.description('Message describing error')),
          stacktraces: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Optional stacktraces, sent when node is in debug mode'),
            ),
          ),
        }),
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
        v.object({
          code: v.pipe(
            v.number(),
            v.description(
              'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
            ),
            v.metadata({ examples: [415] }),
          ),
          message: v.pipe(v.string(), v.description('Message describing error')),
          stacktraces: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Optional stacktraces, sent when node is in debug mode'),
            ),
          ),
        }),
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
        v.object({
          code: v.pipe(
            v.number(),
            v.description(
              'Either specific error code in case of invalid request or http status code',
            ),
            v.metadata({ examples: [500] }),
          ),
          message: v.pipe(v.string(), v.description('Message describing error')),
          stacktraces: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Optional stacktraces, sent when node is in debug mode'),
            ),
          ),
        }),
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
        v.object({
          code: v.pipe(
            v.number(),
            v.description(
              'Either specific error code in case of invalid request or http status code',
            ),
            v.metadata({ examples: [501] }),
          ),
          message: v.pipe(v.string(), v.description('Message describing error')),
          stacktraces: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Optional stacktraces, sent when node is in debug mode'),
            ),
          ),
        }),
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
        v.object({
          code: v.pipe(
            v.number(),
            v.description(
              'Either specific error code in case of invalid request or http status code',
            ),
            v.metadata({ examples: [503] }),
          ),
          message: v.pipe(v.string(), v.description('Message describing error')),
          stacktraces: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Optional stacktraces, sent when node is in debug mode'),
            ),
          ),
        }),
      ),
      example: {
        code: 503,
        message: 'Beacon node is currently syncing and not serving request on that endpoint',
      },
    },
  },
}
