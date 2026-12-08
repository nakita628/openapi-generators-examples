import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BroadcastValidationSchema = z
  .enum(['gossip', 'consensus', 'consensus_and_equivocation'])
  .meta({
    description: 'Level of validation that must be applied to a block before it is broadcast.',
  })

export type BroadcastValidation = z.infer<typeof BroadcastValidationSchema>

export const Uint64Schema = z.string().meta({ examples: ['1'] })

export type Uint64 = z.infer<typeof Uint64Schema>

export const ValidatorStatusSchema = z
  .enum([
    'pending_initialized',
    'pending_queued',
    'active_ongoing',
    'active_exiting',
    'active_slashed',
    'exited_unslashed',
    'exited_slashed',
    'withdrawal_possible',
    'withdrawal_done',
  ])
  .meta({
    description:
      "Possible statuses, where `current_epoch` is the epoch of the state and `balance` is `state.balances[index]`:\n- **pending_initialized** - When the first deposit is processed, but not enough funds are available (or not yet the end of the first epoch) to get validator into the activation queue; `validator.activation_eligibility_epoch == FAR_FUTURE_EPOCH`.\n- **pending_queued** - When validator is waiting to get activated, and have enough funds etc. while in the queue, validator activation epoch keeps changing until it gets to the front and make it through (finalization is a requirement here too); `validator.activation_eligibility_epoch < FAR_FUTURE_EPOCH` and `validator.activation_epoch > current_epoch`.\n- **active_ongoing** - When validator must be attesting, and have not initiated any exit; `validator.activation_epoch <= current_epoch` and `validator.exit_epoch == FAR_FUTURE_EPOCH`.\n- **active_exiting** - When validator is still active, but filed a voluntary request to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `not validator.slashed`.\n- **active_slashed** - When validator is still active, but have a slashed status and is scheduled to exit; `validator.activation_epoch <= current_epoch < validator.exit_epoch < FAR_FUTURE_EPOCH` and `validator.slashed`.\n- **exited_unslashed** - When validator has reached regular exit epoch, not being slashed, and doesn't have to attest any more, but cannot withdraw yet; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `not validator.slashed`.\n- **exited_slashed** - When validator has reached regular exit epoch, but was slashed, have to wait for a longer withdrawal period; `validator.exit_epoch <= current_epoch < validator.withdrawable_epoch` and `validator.slashed`.\n- **withdrawal_possible** - After validator has exited, a while later is permitted to move funds, and is truly out of the system; `validator.withdrawable_epoch <= current_epoch` and `balance != 0`.\n- **withdrawal_done** - (not possible in phase0, except slashing full balance) - actually having moved funds away; `validator.withdrawable_epoch <= current_epoch` and `balance == 0`.\n",
    examples: ['active_ongoing'],
  })

export type ValidatorStatus = z.infer<typeof ValidatorStatusSchema>

export const RootSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{64}$/)
  .meta({ examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'] })

export type Root = z.infer<typeof RootSchema>

export const ValidatorResponseSchema = z.object({
  index: Uint64Schema.meta({ description: 'Index of validator in validator registry.' }),
  balance: Uint64Schema.meta({ description: 'Current validator balance in gwei.' }),
  status: ValidatorStatusSchema,
  validator: z
    .object({
      pubkey: z.unknown(),
      withdrawal_credentials: RootSchema.meta({ description: 'Root of withdrawal credentials' }),
      effective_balance: Uint64Schema.meta({ description: 'Balance at stake in Gwei.' }),
      slashed: z
        .boolean()
        .meta({ description: 'Was validator slashed (not longer active).', examples: [false] }),
      activation_eligibility_epoch: Uint64Schema.meta({
        description: 'When criteria for activation were met.',
      }),
      activation_epoch: Uint64Schema.meta({
        description: "Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated",
      }),
      exit_epoch: Uint64Schema.meta({
        description: "Epoch when validator exited. 'FAR_FUTURE_EPOCH' if not exited.",
      }),
      withdrawable_epoch: Uint64Schema.meta({
        description:
          "When validator can withdraw or transfer funds. 'FAR_FUTURE_EPOCH' if not defined",
      }),
    })
    .meta({
      description:
        'The [`Validator`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#validator) object from the CL spec.',
    }),
})

export type ValidatorResponse = z.infer<typeof ValidatorResponseSchema>

export const ValidatorBalanceResponseSchema = z.object({
  index: Uint64Schema.meta({ description: 'Index of validator in validator registry.' }),
  balance: Uint64Schema.meta({ description: 'Current validator balance in gwei.' }),
})

export type ValidatorBalanceResponse = z.infer<typeof ValidatorBalanceResponseSchema>

export const ValidatorIdentityResponseSchema = z.object({
  index: Uint64Schema.meta({ description: 'Index of validator in validator registry.' }),
  pubkey: z.unknown().meta({ description: 'Public key of validator.' }),
  activation_epoch: Uint64Schema.meta({
    description: "Epoch when validator activated. 'FAR_FUTURE_EPOCH' if not activated",
  }),
})

export type ValidatorIdentityResponse = z.infer<typeof ValidatorIdentityResponseSchema>

export const BuilderStatusSchema = z
  .enum(['pending', 'active', 'exited'])
  .meta({
    description:
      'Possible statuses:\n- **pending** - When builder has not exited and is not yet active; `builder.withdrawable_epoch == FAR_FUTURE_EPOCH` and `is_active_builder(state, index)` returns `False`.\n- **active** - When builder is active; `is_active_builder(state, index)` returns `True`, i.e. `builder.deposit_epoch < state.finalized_checkpoint.epoch` and `builder.withdrawable_epoch == FAR_FUTURE_EPOCH`.\n- **exited** - When builder has exited; `builder.withdrawable_epoch != FAR_FUTURE_EPOCH`.\n',
    examples: ['active'],
  })

export type BuilderStatus = z.infer<typeof BuilderStatusSchema>

export const ExecutionAddressSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{40}$/)
  .meta({
    description: 'An address on the execution (Ethereum 1) network.',
    examples: ['0xAbcF8e0d4e9587369b2301D0790347320302cc09'],
  })

export type ExecutionAddress = z.infer<typeof ExecutionAddressSchema>

export const GloasBuilderSchema = z
  .object({
    pubkey: z.unknown(),
    version: z.unknown().meta({ description: 'Builder version.' }),
    execution_address: ExecutionAddressSchema.meta({
      description: 'Execution-layer address that receives builder withdrawals.',
    }),
    balance: Uint64Schema.meta({ description: 'Current builder balance in gwei.' }),
    deposit_epoch: Uint64Schema.meta({
      description: 'Epoch when the builder deposit was processed.',
    }),
    withdrawable_epoch: Uint64Schema.meta({
      description: "Epoch when the builder can withdraw. 'FAR_FUTURE_EPOCH' if not exiting.",
    }),
  })
  .meta({
    description:
      'The [`Builder`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builder) object from the CL Gloas spec.',
  })

export type GloasBuilder = z.infer<typeof GloasBuilderSchema>

export const BuilderResponseSchema = z.object({
  index: Uint64Schema.meta({ description: 'Index of builder in builder registry.' }),
  status: BuilderStatusSchema,
  builder: GloasBuilderSchema,
})

export type BuilderResponse = z.infer<typeof BuilderResponseSchema>

export const CommitteeSchema = z
  .object({
    index: Uint64Schema.meta({ description: 'Committee index at a slot' }),
    slot: Uint64Schema,
    validators: z
      .array(Uint64Schema)
      .meta({ description: 'List of validator indices assigned to this committee' }),
  })
  .meta({
    description:
      'Group of validators assigned to attest at specific slot and that have the same committee index (shard in phase 1)',
  })

export type Committee = z.infer<typeof CommitteeSchema>

export const AttesterDutySchema = z.object({
  pubkey: z.unknown(),
  validator_index: Uint64Schema.meta({ description: 'Index of validator in validator registry' }),
  committee_index: Uint64Schema.meta({ description: 'The committee index' }),
  committee_length: Uint64Schema.meta({ description: 'Number of validators in committee' }),
  committees_at_slot: Uint64Schema.meta({
    description: 'Number of committees at the provided slot',
  }),
  validator_committee_index: Uint64Schema.meta({ description: 'Index of validator in committee' }),
  slot: Uint64Schema.meta({ description: 'The slot at which the validator must attest.' }),
})

export type AttesterDuty = z.infer<typeof AttesterDutySchema>

export const ProposerDutySchema = z.object({
  pubkey: z.unknown(),
  validator_index: Uint64Schema.meta({ description: 'Index of validator in validator registry.' }),
  slot: Uint64Schema.meta({ description: 'The slot at which the validator must propose block.' }),
})

export type ProposerDuty = z.infer<typeof ProposerDutySchema>

export const PtcDutySchema = z.object({
  pubkey: z.unknown(),
  validator_index: Uint64Schema.meta({ description: 'Index of validator in validator registry.' }),
  slot: Uint64Schema.meta({
    description: 'The slot at which the validator must perform PTC duties.',
  }),
})

export type PtcDuty = z.infer<typeof PtcDutySchema>

export const AltairSyncDutySchema = z.object({
  pubkey: z.unknown(),
  validator_index: Uint64Schema.meta({ description: 'Index of validator in validator registry.' }),
  validator_sync_committee_indices: z
    .array(Uint64Schema)
    .min(1)
    .meta({ description: 'The indices of the validator in the sync committee.' }),
})

export type AltairSyncDuty = z.infer<typeof AltairSyncDutySchema>

export const SignatureSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{192}$/)
  .meta({
    examples: [
      '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
    ],
  })

export type Signature = z.infer<typeof SignatureSchema>

export const BeaconCommitteeSelectionSchema = z.object({
  validator_index: Uint64Schema.meta({ description: 'Index of the validator' }),
  slot: Uint64Schema.meta({ description: 'The slot at which a validator is assigned to attest' }),
  selection_proof: SignatureSchema.meta({
    description:
      'The `slot_signature` calculated by the validator for the upcoming attestation slot',
  }),
})

export type BeaconCommitteeSelection = z.infer<typeof BeaconCommitteeSelectionSchema>

export const SyncCommitteeSelectionSchema = z.object({
  validator_index: Uint64Schema.meta({ description: 'Index of the validator' }),
  slot: Uint64Schema.meta({
    description: 'The slot at which validator is assigned to produce a sync committee contribution',
  }),
  subcommittee_index: Uint64Schema.meta({
    description: 'SubcommitteeIndex to which the validator is assigned',
  }),
  selection_proof: SignatureSchema.meta({
    description:
      'The `slot_signature` calculated by the validator for the upcoming sync committee slot',
  }),
})

export type SyncCommitteeSelection = z.infer<typeof SyncCommitteeSelectionSchema>

export const ForkVersionSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{8}$/)
  .meta({ description: 'a fork version number', examples: ['0x00000000'] })

export type ForkVersion = z.infer<typeof ForkVersionSchema>

export const ForkSchema = z
  .object({
    previous_version: ForkVersionSchema,
    current_version: ForkVersionSchema,
    epoch: Uint64Schema,
  })
  .meta({
    description:
      'The [`Fork`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object from the CL spec.',
  })

export type Fork = z.infer<typeof ForkSchema>

export const CheckpointSchema = z
  .object({ epoch: Uint64Schema, root: RootSchema })
  .meta({
    description:
      'The [`Checkpoint`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#checkpoint) object from the CL spec.',
  })

export type Checkpoint = z.infer<typeof CheckpointSchema>

export const PeerIdSchema = z
  .string()
  .meta({
    description:
      'Cryptographic hash of a peer’s public key. [Read more](https://docs.libp2p.io/concepts/peer-id/)',
    examples: ['QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
  })

export type PeerId = z.infer<typeof PeerIdSchema>

export const NetworkIdentitySchema = z.object({
  peer_id: PeerIdSchema,
  enr: z
    .string()
    .meta({
      description: 'Ethereum node record. [Read more](https://eips.ethereum.org/EIPS/eip-778)',
      examples: [
        'enr:-IS4QHCYrYZbAKWCBRlAy5zzaDZXJBGkcnh4MHcBFZntXNFrdvJjX04jRzjzCBOonrkTfj499SZuOh8R33Ls8RRcy5wBgmlkgnY0gmlwhH8AAAGJc2VjcDI1NmsxoQPKY0yuDUmstAHYpMa2_oxVtw0RW_QAdpzBQA8yWM0xOIN1ZHCCdl8',
      ],
    }),
  p2p_addresses: z.array(
    z
      .string()
      .meta({
        description:
          "Node's addresses on which eth2 RPC requests are served. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
        examples: ['/ip4/7.7.7.7/tcp/4242/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
      }),
  ),
  discovery_addresses: z.array(
    z
      .unknown()
      .meta({
        description:
          "Node's addresses on which is listening for discv5 requests. [Read more](https://docs.libp2p.io/reference/glossary/#multiaddr)",
        examples: ['/ip4/7.7.7.7/udp/30303/p2p/QmYyQSo1c1Ym7orWxLYvCrM2EmxFTANf8wXmmE7DWjhx5N'],
      }),
  ),
  metadata: z
    .object({
      seq_number: Uint64Schema.meta({
        description:
          "Uint64 starting at 0 used to version the node's metadata. If any other field in the local MetaData changes, the node MUST increment seq_number by 1.",
      }),
      attnets: z
        .unknown()
        .meta({
          description:
            "Bitvector representing the node's persistent attestation subnet subscriptions.",
          examples: ['0x0000000000000000'],
        }),
      syncnets: z
        .unknown()
        .meta({
          description:
            "Bitvector representing the node's sync committee subnet subscriptions. This metadata is not present in phase0, but will be present in Altair.",
          examples: ['0x0f'],
        })
        .exactOptional(),
      custody_group_count: Uint64Schema.meta({
        description:
          "Uint64 representing the node's custody group count. The metadata is present from the Fulu fork.",
      }).exactOptional(),
    })
    .meta({
      description:
        'Based on eth2 [Metadata object](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/p2p-interface.md#metadata)',
    }),
})

export type NetworkIdentity = z.infer<typeof NetworkIdentitySchema>

export const PeerConnectionStateSchema = z.enum([
  'disconnected',
  'connecting',
  'connected',
  'disconnecting',
])

export type PeerConnectionState = z.infer<typeof PeerConnectionStateSchema>

export const PeerConnectionDirectionSchema = z.enum(['inbound', 'outbound'])

export type PeerConnectionDirection = z.infer<typeof PeerConnectionDirectionSchema>

export const PeerSchema = z.object({
  peer_id: PeerIdSchema,
  enr: z.xor([z.null(), z.unknown()]),
  last_seen_p2p_address: z
    .unknown()
    .meta({ description: 'Multiaddrs used in last peer connection.' }),
  state: PeerConnectionStateSchema,
  direction: PeerConnectionDirectionSchema,
})

export type Peer = z.infer<typeof PeerSchema>

export const GenesisTimeSchema = z
  .string()
  .meta({
    description:
      'The genesis_time configured for the beacon node, which is the unix time in seconds at which the Eth2.0 chain began.',
    examples: ['1590832934'],
  })

export type GenesisTime = z.infer<typeof GenesisTimeSchema>

export const VersionSchema = z
  .string()
  .meta({
    description:
      'A string which uniquely identifies the client implementation and its version; similar to [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3).',
    examples: ['Lighthouse/v0.1.5 (Linux x86_64)'],
  })

export type Version = z.infer<typeof VersionSchema>

export const ClientVersionV1Schema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'A two-character client code that uniquely maps to a client name as defined in the [Engine API](https://github.com/ethereum/execution-apis/blob/1ca0818569467cff85b7f41372f22e728d5daa14/src/engine/identification.md#clientcode).',
        examples: ['LS'],
      }),
    name: z
      .string()
      .meta({
        description: 'Human-readable name of the client, e.g. `Lighthouse` or `go-ethereum`.',
        examples: ['Lodestar'],
      }),
    version: z
      .string()
      .meta({
        description:
          'The version string of the current implementation e.g. `v4.6.0` or `1.0.0-alpha.1` or `1.0.0+20130313144700`.',
        examples: ['v1.23.4'],
      }),
    commit: z
      .hex()
      .regex(/^0x[a-fA-F0-9]{8}$/)
      .meta({
        description:
          '4 bytes - first four bytes of the latest commit hash of this build e.g. `0xfa4ff922`.',
        examples: ['0xfa4ff922'],
      }),
  })
  .meta({
    description:
      'A structure which uniquely identifies a client implementation and its version. Mirrors the client version specification in the [Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).',
  })

export type ClientVersionV1 = z.infer<typeof ClientVersionV1Schema>

export const DependentRootSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{64}$/)
  .meta({
    description: 'The block root that this response is dependent on.',
    examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
  })

export type DependentRoot = z.infer<typeof DependentRootSchema>

export const ExecutionOptimisticSchema = z
  .boolean()
  .meta({
    description:
      'True if the response references an unverified execution payload. Optimistic information may be invalidated at a later time. If the field is not present, assume the False value.',
    examples: [false],
  })

export type ExecutionOptimistic = z.infer<typeof ExecutionOptimisticSchema>

export const FinalizedSchema = z
  .boolean()
  .meta({
    description:
      'True if the response references the finalized history of the chain, as determined by fork choice. If the field is not present, additional calls are necessary to compare the epoch of the requested information with the finalized checkpoint.',
    examples: [false],
  })

export type Finalized = z.infer<typeof FinalizedSchema>

export const GraffitiSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{64}$/)
  .meta({ examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'] })

export type Graffiti = z.infer<typeof GraffitiSchema>

export const ErrorMessageSchema = z.object({
  code: z
    .number()
    .meta({
      description: 'Either specific error code in case of invalid request or http status code',
      examples: [404],
    }),
  message: z.string().meta({ description: 'Message describing error' }),
  stacktraces: z
    .array(z.string())
    .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
    .exactOptional(),
})

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const IndexedErrorMessageSchema = z.object({
  code: z
    .number()
    .meta({
      description: 'Either specific error code in case of invalid request or http status code',
      examples: [400],
    }),
  message: z
    .string()
    .meta({ description: 'Message describing error', examples: ['some failures'] }),
  failures: z
    .array(
      z.object({
        index: z
          .number()
          .meta({
            description: 'Index of item in the request list that caused the error',
            examples: [3],
          }),
        message: z
          .string()
          .meta({ description: 'Message describing error', examples: ['invalid signature'] }),
      }),
    )
    .meta({ description: 'List of individual items that have failed' }),
})

export type IndexedErrorMessage = z.infer<typeof IndexedErrorMessageSchema>

export const Phase0AttestationDataSchema = z
  .object({
    slot: Uint64Schema,
    index: Uint64Schema.meta({ examples: ['0'] }),
    beacon_block_root: RootSchema.meta({ description: 'LMD GHOST vote.' }),
    source: CheckpointSchema,
    target: CheckpointSchema,
  })
  .meta({
    description:
      'The [`AttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestationdata) object from the CL spec.',
  })

export type Phase0AttestationData = z.infer<typeof Phase0AttestationDataSchema>

export const Phase0BeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z.unknown(),
    block_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    state_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    historical_roots: z
      .array(RootSchema)
      .meta({ description: 'Variable length list, maximum 16777216 items' }),
    eth1_data: z.unknown(),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 1099511627776 items' }),
    balances: z
      .array(Uint64Schema)
      .meta({
        description:
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
      }),
    randao_mixes: z.array(z.unknown()).meta({ description: 'Fixed length of 65536 items' }),
    slashings: z
      .array(Uint64Schema)
      .meta({
        description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
      }),
    previous_epoch_attestations: z.array(z.unknown()),
    current_epoch_attestations: z.array(
      z
        .object({
          aggregation_bits: z
            .hex()
            .regex(/^0x[a-fA-F0-9]{2,}$/)
            .meta({ description: 'Attester aggregation bits.', examples: ['0x01'] }),
          data: Phase0AttestationDataSchema,
          inclusion_delay: Uint64Schema,
          proposer_index: Uint64Schema,
        })
        .meta({
          description:
            'The [`PendingAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#pendingattestation) object from the CL spec.',
        }),
    ),
    justification_bits: z
      .unknown()
      .meta({ description: 'Bit set for every recent justified epoch' }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beacon-state) object from the CL spec.',
  })

export type Phase0BeaconState = z.infer<typeof Phase0BeaconStateSchema>

export const Phase0SignedBeaconBlockHeaderSchema = z
  .object({ message: z.unknown(), signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblockheader) object envelope from the CL spec.',
  })

export type Phase0SignedBeaconBlockHeader = z.infer<typeof Phase0SignedBeaconBlockHeaderSchema>

export const Phase0ProposerSlashingSchema = z
  .object({
    signed_header_1: Phase0SignedBeaconBlockHeaderSchema,
    signed_header_2: Phase0SignedBeaconBlockHeaderSchema,
  })
  .meta({
    description:
      'The [`ProposerSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#proposerslashing) object from the CL spec.',
  })

export type Phase0ProposerSlashing = z.infer<typeof Phase0ProposerSlashingSchema>

export const Phase0AttesterSlashingSchema = z
  .object({
    attestation_1: z
      .object({
        attesting_indices: z
          .array(Uint64Schema)
          .max(2048)
          .meta({ description: 'Attesting validator indices' }),
        data: Phase0AttestationDataSchema,
        signature: SignatureSchema.meta({
          description:
            'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
        }),
      })
      .meta({
        description:
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#indexedattestation) object from the CL spec.',
      }),
    attestation_2: z.lazy(
      () =>
        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf3PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
    ),
  })
  .meta({
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attesterslashing) object from the CL spec.',
  })

export type Phase0AttesterSlashing = z.infer<typeof Phase0AttesterSlashingSchema>

export const Phase0AttestationSchema = z
  .object({
    aggregation_bits: z.unknown().meta({ description: 'Attester aggregation bits.' }),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.meta({ description: 'BLS aggregate signature.' }),
  })
  .meta({
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#attestation) object from the CL spec.',
  })

export type Phase0Attestation = z.infer<typeof Phase0AttestationSchema>

export const Phase0SignedVoluntaryExitSchema = z
  .object({
    message: z
      .object({
        epoch: Uint64Schema.meta({ description: 'Minimum epoch for processing exit.' }),
        validator_index: Uint64Schema.meta({ description: 'Index of the exiting validator.' }),
      })
      .meta({
        description:
          'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
      }),
    signature: SignatureSchema,
  })
  .meta({
    description:
      'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
  })

export type Phase0SignedVoluntaryExit = z.infer<typeof Phase0SignedVoluntaryExitSchema>

export const Phase0BeaconBlockSchema = z
  .intersection(
    z.object({
      slot: Uint64Schema.meta({ description: 'The slot to which this block corresponds.' }),
      proposer_index: Uint64Schema.meta({
        description: 'Index of validator in validator registry.',
      }),
      parent_root: RootSchema.meta({
        description: 'The signing merkle root of the parent `BeaconBlock`.',
      }),
      state_root: RootSchema.meta({
        description: 'The tree hash merkle root of the `BeaconState` for the `BeaconBlock`.',
      }),
    }),
    z.object({
      body: z
        .object({
          randao_reveal: SignatureSchema.meta({
            description: 'The RanDAO reveal value provided by the validator.',
          }),
          eth1_data: z.unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: z.array(Phase0ProposerSlashingSchema),
          attester_slashings: z.array(Phase0AttesterSlashingSchema),
          attestations: z.array(Phase0AttestationSchema),
          deposits: z.array(z.unknown()),
          voluntary_exits: z.array(Phase0SignedVoluntaryExitSchema),
        })
        .meta({
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockbody) object from the CL spec.',
        }),
    }),
  )
  .meta({
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL spec.',
  })

export type Phase0BeaconBlock = z.infer<typeof Phase0BeaconBlockSchema>

export const Phase0SignedBeaconBlockSchema = z
  .object({ message: Phase0BeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL spec.',
  })

export type Phase0SignedBeaconBlock = z.infer<typeof Phase0SignedBeaconBlockSchema>

export const Phase0SignedAggregateAndProofSchema = z
  .object({
    message: z.intersection(
      z
        .object({ aggregator_index: Uint64Schema, aggregate: Phase0AttestationSchema })
        .meta({
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#aggregateandproof) without selection_proof',
        }),
      z.object({ selection_proof: SignatureSchema }),
    ),
    signature: SignatureSchema,
  })
  .meta({
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/validator.md#signedaggregateandproof) object',
  })

export type Phase0SignedAggregateAndProof = z.infer<typeof Phase0SignedAggregateAndProofSchema>

export const AltairBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z
        .object({
          randao_reveal: SignatureSchema.meta({
            description: 'The RanDAO reveal value provided by the validator.',
          }),
          eth1_data: z.unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: z.array(Phase0ProposerSlashingSchema),
          attester_slashings: z.array(Phase0AttesterSlashingSchema),
          attestations: z.array(Phase0AttestationSchema),
          deposits: z.array(z.unknown()),
          voluntary_exits: z.array(Phase0SignedVoluntaryExitSchema),
          sync_aggregate: z.unknown(),
        })
        .meta({
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconblockbody) object from the CL Altair spec.',
        }),
    }),
  )
  .meta({
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Altair spec.',
  })

export type AltairBeaconBlock = z.infer<typeof AltairBeaconBlockSchema>

export const AltairSignedBeaconBlockSchema = z
  .object({ message: AltairBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Altair spec.',
  })

export type AltairSignedBeaconBlock = z.infer<typeof AltairSignedBeaconBlockSchema>

export const AltairLightClientBootstrapSchema = z.object({
  header: z.object({ beacon: z.unknown() }),
  current_sync_committee: z.unknown(),
  current_sync_committee_branch: z.unknown(),
})

export type AltairLightClientBootstrap = z.infer<typeof AltairLightClientBootstrapSchema>

export const AltairLightClientUpdateSchema = z.object({
  attested_header: z.unknown(),
  next_sync_committee: z.unknown(),
  next_sync_committee_branch: z.unknown(),
  finalized_header: z.unknown(),
  finality_branch: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type AltairLightClientUpdate = z.infer<typeof AltairLightClientUpdateSchema>

export const AltairLightClientFinalityUpdateSchema = z.object({
  attested_header: z.unknown(),
  finalized_header: z.unknown(),
  finality_branch: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type AltairLightClientFinalityUpdate = z.infer<typeof AltairLightClientFinalityUpdateSchema>

export const AltairLightClientOptimisticUpdateSchema = z.object({
  attested_header: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type AltairLightClientOptimisticUpdate = z.infer<
  typeof AltairLightClientOptimisticUpdateSchema
>

export const AltairBeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z.unknown(),
    block_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    state_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    historical_roots: z
      .array(RootSchema)
      .meta({ description: 'Variable length list, maximum 16777216 items' }),
    eth1_data: z.unknown(),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 1099511627776 items' }),
    balances: z
      .array(Uint64Schema)
      .meta({
        description:
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
      }),
    randao_mixes: z.array(z.unknown()).meta({ description: 'Fixed length of 65536 items' }),
    slashings: z
      .array(Uint64Schema)
      .meta({
        description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
      }),
    previous_epoch_participation: z.unknown(),
    current_epoch_participation: z.unknown(),
    justification_bits: z
      .unknown()
      .meta({ description: 'Bit set for every recent justified epoch' }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: z
      .array(Uint64Schema)
      .meta({
        description:
          'Per-validator inactivity scores. New in Altair. Variable length list, maximum 1099511627776 items',
      }),
    current_sync_committee: z.unknown(),
    next_sync_committee: z.unknown(),
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#beaconstate) object from the CL Altair spec.',
  })

export type AltairBeaconState = z.infer<typeof AltairBeaconStateSchema>

export const AltairSyncCommitteeSignatureSchema = z.object({
  slot: Uint64Schema,
  beacon_block_root: RootSchema,
  validator_index: Uint64Schema,
  signature: SignatureSchema,
})

export type AltairSyncCommitteeSignature = z.infer<typeof AltairSyncCommitteeSignatureSchema>

export const AltairSyncCommitteeSubscriptionSchema = z.object({
  validator_index: Uint64Schema,
  sync_committee_indices: z.array(Uint64Schema),
  until_epoch: Uint64Schema.meta({
    description:
      'The final epoch (exclusive value) that the specified validator requires the subscription for.',
  }),
})

export type AltairSyncCommitteeSubscription = z.infer<typeof AltairSyncCommitteeSubscriptionSchema>

export const AltairSyncCommitteeContributionSchema = z.object({
  slot: Uint64Schema.meta({
    description: 'The slot at which the validator is providing a sync committee contribution.',
  }),
  beacon_block_root: RootSchema.meta({ description: 'Block root for this contribution.' }),
  subcommittee_index: Uint64Schema.meta({
    description: 'The index of the subcommittee that the contribution pertains to.',
  }),
  aggregation_bits: z
    .unknown()
    .meta({
      description:
        'A bit is set if a signature from the validator at the corresponding index in the subcommittee is present in the aggregate `signature`.',
      examples: ['0xffffffffffffffffffffffffffffffff'],
    }),
  signature: SignatureSchema.meta({
    description: 'Signature by the validator(s) over the block root of `slot`',
  }),
})

export type AltairSyncCommitteeContribution = z.infer<typeof AltairSyncCommitteeContributionSchema>

export const AltairContributionAndProofSchema = z.object({
  aggregator_index: Uint64Schema.meta({ description: 'Index of validator in validator registry.' }),
  selection_proof: SignatureSchema,
  contribution: AltairSyncCommitteeContributionSchema,
})

export type AltairContributionAndProof = z.infer<typeof AltairContributionAndProofSchema>

export const AltairSignedContributionAndProofSchema = z.object({
  message: AltairContributionAndProofSchema,
  signature: SignatureSchema,
})

export type AltairSignedContributionAndProof = z.infer<
  typeof AltairSignedContributionAndProofSchema
>

export const AltairSyncCommitteeSchema = z.object({
  validators: z
    .array(Uint64Schema)
    .meta({ description: 'all of the validator indices in the current sync committee' }),
  validator_aggregates: z.array(
    z.unknown().meta({ description: 'Subcommittee slices of the current sync committee' }),
  ),
})

export type AltairSyncCommittee = z.infer<typeof AltairSyncCommitteeSchema>

export const BellatrixBeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z.unknown(),
    block_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    state_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    historical_roots: z
      .array(RootSchema)
      .meta({ description: 'Variable length list, maximum 16777216 items' }),
    eth1_data: z.unknown(),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 1099511627776 items' }),
    balances: z
      .array(Uint64Schema)
      .meta({
        description:
          'Validator balances in Gwei. Variable length list, maximum 1099511627776 items',
      }),
    randao_mixes: z.array(z.unknown()).meta({ description: 'Fixed length of 65536 items' }),
    slashings: z
      .array(Uint64Schema)
      .meta({
        description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
      }),
    previous_epoch_participation: z.unknown(),
    current_epoch_participation: z.unknown(),
    justification_bits: z
      .unknown()
      .meta({ description: 'Bit set for every recent justified epoch' }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: z
      .array(Uint64Schema)
      .meta({
        description:
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
      }),
    current_sync_committee: z.unknown(),
    next_sync_committee: z.unknown(),
    latest_execution_payload_header: z
      .intersection(z.unknown(), z.object({ transactions_root: RootSchema }))
      .meta({
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayloadheader) object from the CL Bellatrix spec.',
      }),
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconstate) object from the Eth2.0 Bellatrix spec.',
  })

export type BellatrixBeaconState = z.infer<typeof BellatrixBeaconStateSchema>

export const BellatrixBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z.intersection(
        z
          .object({
            randao_reveal: SignatureSchema.meta({
              description: 'The RanDAO reveal value provided by the validator.',
            }),
            eth1_data: z.unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: z.array(Phase0ProposerSlashingSchema),
            attester_slashings: z.array(Phase0AttesterSlashingSchema),
            attestations: z.array(Phase0AttestationSchema),
            deposits: z.array(z.unknown()),
            voluntary_exits: z.array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: z.unknown(),
          })
          .meta({
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec.',
          }),
        z.object({
          execution_payload: z.intersection(
            z
              .object({
                parent_hash: z.unknown(),
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: z.unknown(),
                prev_randao: z.unknown(),
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: z.unknown(),
                base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                block_hash: z.unknown(),
              })
              .meta({
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#executionpayload) object from the CL Bellatrix spec.',
              }),
            z.object({ transactions: z.unknown() }),
          ),
        }),
      ),
    }),
  )
  .meta({
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec.',
  })

export type BellatrixBeaconBlock = z.infer<typeof BellatrixBeaconBlockSchema>

export const BellatrixSignedBeaconBlockSchema = z
  .object({ message: BellatrixBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec.',
  })

export type BellatrixSignedBeaconBlock = z.infer<typeof BellatrixSignedBeaconBlockSchema>

export const BellatrixBlindedBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z
        .intersection(z.unknown(), z.object({ execution_payload_header: z.unknown() }))
        .meta({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/bellatrix/beacon-chain.md#beaconblockbody) object from the CL Bellatrix spec, which contains a transactions root rather than a full transactions list.',
        }),
    }),
  )
  .meta({
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Bellatrix spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  })

export type BellatrixBlindedBeaconBlock = z.infer<typeof BellatrixBlindedBeaconBlockSchema>

export const BellatrixSignedBlindedBeaconBlockSchema = z
  .object({ message: BellatrixBlindedBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Bellatrix spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  })

export type BellatrixSignedBlindedBeaconBlock = z.infer<
  typeof BellatrixSignedBlindedBeaconBlockSchema
>

export const ConsensusVersionSchema = z
  .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
  .meta({ examples: ['gloas'] })

export type ConsensusVersion = z.infer<typeof ConsensusVersionSchema>

export const SignedValidatorRegistrationSchema = z
  .object({
    message: z
      .object({
        fee_recipient: ExecutionAddressSchema.meta({
          description: 'Address to receive fees from the block.',
        }),
        gas_limit: Uint64Schema.meta({ description: 'Preferred gas limit of validator.' }),
        timestamp: Uint64Schema.meta({ description: 'Unix timestamp of registration.' }),
        pubkey: z.unknown().meta({ description: 'BLS public key of validator.' }),
      })
      .meta({
        description: 'The `ValidatorRegistration` object from the Builder API specification.',
      }),
    signature: SignatureSchema,
  })
  .meta({
    description: 'The `SignedValidatorRegistration` object from the Builder API specification.',
  })

export type SignedValidatorRegistration = z.infer<typeof SignedValidatorRegistrationSchema>

export const CapellaBeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z.unknown(),
    block_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    state_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    historical_roots: z
      .array(RootSchema)
      .meta({
        description:
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
      }),
    eth1_data: z.unknown(),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 1099511627776 items' }),
    balances: z
      .array(Uint64Schema)
      .meta({
        description:
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
      }),
    randao_mixes: z.array(z.unknown()).meta({ description: 'Fixed length of 65536 items' }),
    slashings: z
      .array(Uint64Schema)
      .meta({
        description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
      }),
    previous_epoch_participation: z.unknown(),
    current_epoch_participation: z.unknown(),
    justification_bits: z
      .unknown()
      .meta({ description: 'Bit set for every recent justified epoch' }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: z
      .array(Uint64Schema)
      .meta({
        description:
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
      }),
    current_sync_committee: z.unknown(),
    next_sync_committee: z.unknown(),
    latest_execution_payload_header: z
      .intersection(
        z.unknown(),
        z.object({ transactions_root: RootSchema, withdrawals_root: RootSchema }),
      )
      .meta({
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayloadheader) object from the CL Capella spec.',
      }),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 16777216 items' }),
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconstate) object from the Eth2.0 Capella spec.',
  })

export type CapellaBeaconState = z.infer<typeof CapellaBeaconStateSchema>

export const CapellaSignedBLSToExecutionChangeSchema = z
  .object({
    message: z
      .object({
        validator_index: Uint64Schema.meta({
          description: 'Index of the validator for which credentials will be changed.',
        }),
        from_bls_pubkey: z.unknown().meta({ description: 'Public key of existing credentials.' }),
        to_execution_address: ExecutionAddressSchema.meta({
          description: 'Execution address to which the credentials will be changed.',
        }),
      })
      .meta({
        description:
          'The [`BLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#blstoexecutionchange) object from the CL spec.',
      }),
    signature: SignatureSchema,
  })
  .meta({
    description:
      'The [`SignedBLSToExecutionChange`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#signedblstoexecutionchange) object from the CL spec.',
  })

export type CapellaSignedBLSToExecutionChange = z.infer<
  typeof CapellaSignedBLSToExecutionChangeSchema
>

export const CapellaWithdrawalSchema = z.object({
  index: Uint64Schema.meta({ description: 'The index of the withdrawal.' }),
  validator_index: Uint64Schema.meta({ description: 'The index of the withdrawing validator.' }),
  address: ExecutionAddressSchema.meta({
    description: 'The address to which the withdrawal is credited.',
  }),
  amount: Uint64Schema.meta({ description: 'The value withdrawn (gwei).' }),
})

export type CapellaWithdrawal = z.infer<typeof CapellaWithdrawalSchema>

export const CapellaBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z.intersection(
        z
          .object({
            randao_reveal: SignatureSchema.meta({
              description: 'The RanDAO reveal value provided by the validator.',
            }),
            eth1_data: z.unknown(),
            graffiti: GraffitiSchema,
            proposer_slashings: z.array(Phase0ProposerSlashingSchema),
            attester_slashings: z.array(Phase0AttesterSlashingSchema),
            attestations: z.array(Phase0AttestationSchema),
            deposits: z.array(z.unknown()),
            voluntary_exits: z.array(Phase0SignedVoluntaryExitSchema),
            sync_aggregate: z.unknown(),
            bls_to_execution_changes: z.array(CapellaSignedBLSToExecutionChangeSchema),
          })
          .meta({
            description:
              'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec.',
          }),
        z.object({
          execution_payload: z.intersection(
            z
              .object({
                parent_hash: z.unknown(),
                fee_recipient: ExecutionAddressSchema,
                state_root: RootSchema,
                receipts_root: RootSchema,
                logs_bloom: z.unknown(),
                prev_randao: z.unknown(),
                block_number: Uint64Schema,
                gas_limit: Uint64Schema,
                gas_used: Uint64Schema,
                timestamp: Uint64Schema,
                extra_data: z.unknown(),
                base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
                block_hash: z.unknown(),
              })
              .meta({
                description:
                  'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#executionpayload) object from the CL Capella spec.',
              }),
            z.object({
              transactions: z
                .array(
                  z
                    .hex()
                    .regex(/^0x[a-fA-F0-9]{0,2147483648}$/)
                    .meta({
                      description: 'A transaction on the execution (Ethereum 1) network.',
                      examples: [
                        '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
                      ],
                    }),
                )
                .max(1048576),
              withdrawals: z.array(CapellaWithdrawalSchema).max(16),
            }),
          ),
        }),
      ),
    }),
  )
  .meta({
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec.',
  })

export type CapellaBeaconBlock = z.infer<typeof CapellaBeaconBlockSchema>

export const CapellaSignedBeaconBlockSchema = z
  .object({ message: CapellaBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec.',
  })

export type CapellaSignedBeaconBlock = z.infer<typeof CapellaSignedBeaconBlockSchema>

export const CapellaBlindedBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z
        .intersection(z.unknown(), z.object({ execution_payload_header: z.unknown() }))
        .meta({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#beaconblockbody) object from the CL Capella spec, which contains a transactions root rather than a full transactions list.',
        }),
    }),
  )
  .meta({
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Capella spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  })

export type CapellaBlindedBeaconBlock = z.infer<typeof CapellaBlindedBeaconBlockSchema>

export const CapellaSignedBlindedBeaconBlockSchema = z
  .object({ message: CapellaBlindedBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Capella spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  })

export type CapellaSignedBlindedBeaconBlock = z.infer<typeof CapellaSignedBlindedBeaconBlockSchema>

export const CapellaLightClientBootstrapSchema = z.object({
  header: z.object({
    beacon: z.unknown(),
    execution: z.unknown(),
    execution_branch: z.lazy(
      () =>
        Paths1eth1v11beacon1lightClient1updatesGetResponses200ContentApplication1jsonSchemaItemsPropertiesDataAnyOf1PropertiesAttestedHeaderPropertiesExecutionBranch,
    ),
  }),
  current_sync_committee: z.unknown(),
  current_sync_committee_branch: z.unknown(),
})

export type CapellaLightClientBootstrap = z.infer<typeof CapellaLightClientBootstrapSchema>

export const CapellaLightClientUpdateSchema = z.object({
  attested_header: z.unknown(),
  next_sync_committee: z.unknown(),
  next_sync_committee_branch: z.unknown(),
  finalized_header: z.unknown(),
  finality_branch: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type CapellaLightClientUpdate = z.infer<typeof CapellaLightClientUpdateSchema>

export const CapellaLightClientFinalityUpdateSchema = z.object({
  attested_header: z.unknown(),
  finalized_header: z.unknown(),
  finality_branch: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type CapellaLightClientFinalityUpdate = z.infer<
  typeof CapellaLightClientFinalityUpdateSchema
>

export const CapellaLightClientOptimisticUpdateSchema = z.object({
  attested_header: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type CapellaLightClientOptimisticUpdate = z.infer<
  typeof CapellaLightClientOptimisticUpdateSchema
>

export const DenebBeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z.unknown(),
    block_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    state_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    historical_roots: z
      .array(RootSchema)
      .meta({
        description:
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
      }),
    eth1_data: z.unknown(),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 1099511627776 items' }),
    balances: z
      .array(Uint64Schema)
      .meta({
        description:
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
      }),
    randao_mixes: z.array(z.unknown()).meta({ description: 'Fixed length of 65536 items' }),
    slashings: z
      .array(Uint64Schema)
      .meta({
        description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
      }),
    previous_epoch_participation: z.unknown(),
    current_epoch_participation: z.unknown(),
    justification_bits: z
      .unknown()
      .meta({ description: 'Bit set for every recent justified epoch' }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: z
      .array(Uint64Schema)
      .meta({
        description:
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
      }),
    current_sync_committee: z.unknown(),
    next_sync_committee: z.unknown(),
    latest_execution_payload_header: z.unknown(),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 16777216 items' }),
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/deneb/beacon-chain.md#beaconstate) object from the Eth2.0 Deneb spec.',
  })

export type DenebBeaconState = z.infer<typeof DenebBeaconStateSchema>

export const DenebBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z.intersection(
        z.unknown(),
        z.object({
          execution_payload: z.lazy(
            () =>
              Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayload,
          ),
        }),
      ),
    }),
  )
  .meta({
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec.',
  })

export type DenebBeaconBlock = z.infer<typeof DenebBeaconBlockSchema>

export const BlobSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{262144}$/)
  .meta({
    description:
      'A blob is `FIELD_ELEMENTS_PER_BLOB * size_of(BLSFieldElement) = 4096 * 32 = 131072` bytes (`DATA`) representing a Blob as defined in Deneb',
  })

export type Blob = z.infer<typeof BlobSchema>

export const BlobsSchema = z.array(BlobSchema).min(0).max(4096)

export type Blobs = z.infer<typeof BlobsSchema>

export const DenebBlockContentsSchema = z
  .object({ block: DenebBeaconBlockSchema, kzg_proofs: z.unknown(), blobs: BlobsSchema })
  .meta({ description: 'The required object for block production according to the Deneb CL spec.' })

export type DenebBlockContents = z.infer<typeof DenebBlockContentsSchema>

export const DenebSignedBeaconBlockSchema = z
  .object({ message: DenebBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec.',
  })

export type DenebSignedBeaconBlock = z.infer<typeof DenebSignedBeaconBlockSchema>

export const DenebSignedBlockContentsSchema = z
  .object({
    signed_block: DenebSignedBeaconBlockSchema,
    kzg_proofs: z.unknown(),
    blobs: BlobsSchema,
  })
  .meta({
    description:
      'The required signed components of block production according to the Deneb CL spec.',
  })

export type DenebSignedBlockContents = z.infer<typeof DenebSignedBlockContentsSchema>

export const DenebBlindedBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z
        .intersection(
          z
            .object({
              randao_reveal: z.intersection(
                SignatureSchema,
                z.any().meta({ description: 'The RANDAO reveal value provided by the validator.' }),
              ),
              eth1_data: z.unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: z.array(Phase0ProposerSlashingSchema),
              attester_slashings: z.array(Phase0AttesterSlashingSchema),
              attestations: z.array(Phase0AttestationSchema),
              deposits: z.array(z.unknown()),
              voluntary_exits: z.array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: z.unknown(),
              bls_to_execution_changes: z.array(CapellaSignedBLSToExecutionChangeSchema),
              blob_kzg_commitments: z.array(z.unknown()),
            })
            .meta({
              description:
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec.',
            }),
          z.object({ execution_payload_header: z.unknown() }),
        )
        .meta({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#beaconblockbody) object from the CL Deneb spec, which contains a transactions root rather than a full transactions list.',
        }),
    }),
  )
  .meta({
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Deneb spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  })

export type DenebBlindedBeaconBlock = z.infer<typeof DenebBlindedBeaconBlockSchema>

export const DenebSignedBlindedBeaconBlockSchema = z
  .object({ message: DenebBlindedBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Deneb spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  })

export type DenebSignedBlindedBeaconBlock = z.infer<typeof DenebSignedBlindedBeaconBlockSchema>

export const DenebLightClientBootstrapSchema = z.object({
  header: z.unknown(),
  current_sync_committee: z.unknown(),
  current_sync_committee_branch: z
    .array(
      RootSchema.meta({
        description:
          'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
      }),
    )
    .length(5),
})

export type DenebLightClientBootstrap = z.infer<typeof DenebLightClientBootstrapSchema>

export const DenebLightClientUpdateSchema = z.object({
  attested_header: z.unknown(),
  next_sync_committee: z.unknown(),
  next_sync_committee_branch: z
    .array(
      RootSchema.meta({
        description:
          'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
      }),
    )
    .length(5),
  finalized_header: z.unknown(),
  finality_branch: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type DenebLightClientUpdate = z.infer<typeof DenebLightClientUpdateSchema>

export const DenebLightClientFinalityUpdateSchema = z.object({
  attested_header: z.unknown(),
  finalized_header: z.unknown(),
  finality_branch: z
    .array(
      RootSchema.meta({
        description:
          'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#constants) roots',
      }),
    )
    .length(6),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type DenebLightClientFinalityUpdate = z.infer<typeof DenebLightClientFinalityUpdateSchema>

export const DenebLightClientOptimisticUpdateSchema = z.object({
  attested_header: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type DenebLightClientOptimisticUpdate = z.infer<
  typeof DenebLightClientOptimisticUpdateSchema
>

export const VersionedHashSchema = z
  .hex()
  .regex(/^0x[a-fA-F0-9]{64}$/)
  .meta({
    description: 'A versioned hash used to identify a Blob.',
    examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
  })

export type VersionedHash = z.infer<typeof VersionedHashSchema>

export const ElectraPendingDepositSchema = z
  .object({
    pubkey: z.unknown().meta({ description: 'BLS public key of validator.' }),
    withdrawal_credentials: RootSchema.meta({ description: 'The withdrawal credentials.' }),
    amount: Uint64Schema.meta({ description: 'The value to be deposited (gwei).' }),
    signature: SignatureSchema,
    slot: Uint64Schema.meta({
      description: 'The slot at which the deposit request was processed.',
    }),
  })
  .meta({
    description:
      'The [`PendingDeposit`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingdeposit) object from the CL Electra spec.',
  })

export type ElectraPendingDeposit = z.infer<typeof ElectraPendingDepositSchema>

export const ElectraPendingDepositsSchema = z
  .array(ElectraPendingDepositSchema)
  .max(134217728)
  .meta({ description: 'List of pending deposits.' })

export type ElectraPendingDeposits = z.infer<typeof ElectraPendingDepositsSchema>

export const ElectraPendingPartialWithdrawalSchema = z
  .object({
    validator_index: Uint64Schema.meta({
      description: 'Index of validator in validator registry.',
    }),
    amount: Uint64Schema.meta({ description: 'The value to be withdrawn (gwei).' }),
    withdrawable_epoch: Uint64Schema.meta({
      description: 'The epoch when the amount is withdrawable.',
    }),
  })
  .meta({
    description:
      'The [`PendingPartialWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingpartialwithdrawal) object from the CL Electra spec.',
  })

export type ElectraPendingPartialWithdrawal = z.infer<typeof ElectraPendingPartialWithdrawalSchema>

export const ElectraPendingPartialWithdrawalsSchema = z
  .array(ElectraPendingPartialWithdrawalSchema)
  .max(134217728)
  .meta({ description: 'List of pending partial withdrawals.' })

export type ElectraPendingPartialWithdrawals = z.infer<
  typeof ElectraPendingPartialWithdrawalsSchema
>

export const ElectraPendingConsolidationSchema = z
  .object({
    source_index: Uint64Schema.meta({ description: 'Index of validator to consolidate from.' }),
    target_index: Uint64Schema.meta({ description: 'Index of validator to consolidate to.' }),
  })
  .meta({
    description:
      'The [`PendingConsolidation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#pendingconsolidation) object from the CL Electra spec.',
  })

export type ElectraPendingConsolidation = z.infer<typeof ElectraPendingConsolidationSchema>

export const ElectraPendingConsolidationsSchema = z
  .array(ElectraPendingConsolidationSchema)
  .max(262144)
  .meta({ description: 'List of pending consolidations.' })

export type ElectraPendingConsolidations = z.infer<typeof ElectraPendingConsolidationsSchema>

export const ElectraBeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z.unknown(),
    block_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    state_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    historical_roots: z
      .array(RootSchema)
      .meta({
        description:
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
      }),
    eth1_data: z.unknown(),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 1099511627776 items' }),
    balances: z
      .array(Uint64Schema)
      .meta({
        description:
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
      }),
    randao_mixes: z.array(z.unknown()).meta({ description: 'Fixed length of 65536 items' }),
    slashings: z
      .array(Uint64Schema)
      .meta({
        description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
      }),
    previous_epoch_participation: z.unknown(),
    current_epoch_participation: z.unknown(),
    justification_bits: z
      .unknown()
      .meta({ description: 'Bit set for every recent justified epoch' }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: z
      .array(Uint64Schema)
      .meta({
        description:
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
      }),
    current_sync_committee: z.unknown(),
    next_sync_committee: z.unknown(),
    latest_execution_payload_header: z.unknown(),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 16777216 items' }),
    deposit_requests_start_index: Uint64Schema,
    deposit_balance_to_consume: Uint64Schema,
    exit_balance_to_consume: Uint64Schema,
    earliest_exit_epoch: Uint64Schema,
    consolidation_balance_to_consume: Uint64Schema,
    earliest_consolidation_epoch: Uint64Schema,
    pending_deposits: ElectraPendingDepositsSchema,
    pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
    pending_consolidations: ElectraPendingConsolidationsSchema,
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconstate) object from the CL Electra spec.',
  })

export type ElectraBeaconState = z.infer<typeof ElectraBeaconStateSchema>

export const ElectraBlockContentsSchema = z
  .object({ block: z.unknown(), kzg_proofs: z.unknown(), blobs: BlobsSchema })
  .meta({
    description: 'The required object for block production according to the Electra CL spec.',
  })

export type ElectraBlockContents = z.infer<typeof ElectraBlockContentsSchema>

export const ElectraSignedBeaconBlockSchema = z
  .object({ message: z.unknown(), signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec.',
  })

export type ElectraSignedBeaconBlock = z.infer<typeof ElectraSignedBeaconBlockSchema>

export const ElectraSignedBlockContentsSchema = z
  .object({
    signed_block: ElectraSignedBeaconBlockSchema,
    kzg_proofs: z
      .array(
        z.lazy(
          () =>
            Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
        ),
      )
      .min(0)
      .max(4096),
    blobs: BlobsSchema,
  })
  .meta({
    description:
      'The required signed components of block production according to the Electra CL spec.',
  })

export type ElectraSignedBlockContents = z.infer<typeof ElectraSignedBlockContentsSchema>

export const ElectraAttesterSlashingSchema = z
  .object({
    attestation_1: z
      .object({
        attesting_indices: z
          .array(Uint64Schema)
          .max(131072)
          .meta({ description: 'Attesting validator indices' }),
        data: Phase0AttestationDataSchema,
        signature: SignatureSchema.meta({
          description:
            'The BLS signature of the `IndexedAttestation`, created by the validator of the attestation.',
        }),
      })
      .meta({
        description:
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#indexedattestation) object from the CL spec.',
      }),
    attestation_2: z.lazy(
      () =>
        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesSignedBlockPropertiesMessageAllOf1PropertiesBodyAllOf0PropertiesAttesterSlashingsItemsPropertiesAttestation1,
    ),
  })
  .meta({
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
  })

export type ElectraAttesterSlashing = z.infer<typeof ElectraAttesterSlashingSchema>

export const ElectraAttestationSchema = z
  .object({
    aggregation_bits: z.unknown().meta({ description: 'Attester aggregation bits.' }),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.meta({ description: 'BLS aggregate signature.' }),
    committee_bits: z
      .unknown()
      .meta({ description: 'Committee bits.', examples: ['0x0000000000000001'] }),
  })
  .meta({
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#attestation) object from the CL spec.',
  })

export type ElectraAttestation = z.infer<typeof ElectraAttestationSchema>

export const ElectraBlindedBeaconBlockSchema = z
  .intersection(
    z.unknown(),
    z.object({
      body: z
        .intersection(
          z
            .object({
              randao_reveal: z.intersection(
                SignatureSchema,
                z.any().meta({ description: 'The RANDAO reveal value provided by the validator.' }),
              ),
              eth1_data: z.unknown(),
              graffiti: GraffitiSchema,
              proposer_slashings: z.array(Phase0ProposerSlashingSchema),
              attester_slashings: z.array(ElectraAttesterSlashingSchema),
              attestations: z.array(ElectraAttestationSchema),
              deposits: z.array(z.unknown()),
              voluntary_exits: z.array(Phase0SignedVoluntaryExitSchema),
              sync_aggregate: z.unknown(),
              bls_to_execution_changes: z.array(CapellaSignedBLSToExecutionChangeSchema),
              blob_kzg_commitments: z.array(z.unknown()),
            })
            .meta({
              description:
                'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec.',
            }),
          z.object({
            execution_payload_header: z.unknown(),
            execution_requests: z
              .object({
                deposits: z
                  .array(
                    z.lazy(
                      () =>
                        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesDepositsItems,
                    ),
                  )
                  .max(8192)
                  .meta({ description: 'List of deposit requests.' }),
                withdrawals: z
                  .array(
                    z.lazy(
                      () =>
                        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesWithdrawalsItems,
                    ),
                  )
                  .max(16)
                  .meta({ description: 'List of withdrawal requests.' }),
                consolidations: z
                  .array(
                    z.lazy(
                      () =>
                        Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyPropertiesParentExecutionRequestsPropertiesConsolidationsItems,
                    ),
                  )
                  .max(2)
                  .meta({ description: 'List of consolidation requests.' }),
              })
              .meta({
                description:
                  'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#executionrequests) object from the CL Electra spec.',
              }),
          }),
        )
        .meta({
          description:
            'A variant of the [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#beaconblockbody) object from the CL Electra spec, which contains a transactions root rather than a full transactions list.',
        }),
    }),
  )
  .meta({
    description:
      'A variant of the [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec, which contains a `BlindedBeaconBlockBody` rather than a `BeaconBlockBody`.',
  })

export type ElectraBlindedBeaconBlock = z.infer<typeof ElectraBlindedBeaconBlockSchema>

export const ElectraSignedBlindedBeaconBlockSchema = z
  .object({ message: ElectraBlindedBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'A variant of the [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Electra spec, which contains a `BlindedBeaconBlock` rather than a `BeaconBlock`.',
  })

export type ElectraSignedBlindedBeaconBlock = z.infer<typeof ElectraSignedBlindedBeaconBlockSchema>

export const ElectraSingleAttestationSchema = z
  .object({
    committee_index: Uint64Schema.meta({ description: 'The attestations committee index.' }),
    attester_index: Uint64Schema.meta({
      description: 'The validator index that signed this attestation.',
    }),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.meta({ description: 'BLS aggregate signature.' }),
  })
  .meta({
    description:
      'The [`SingleAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#singleattestation) object from the CL spec.',
  })

export type ElectraSingleAttestation = z.infer<typeof ElectraSingleAttestationSchema>

export const ElectraSignedAggregateAndProofSchema = z
  .object({
    message: z.intersection(
      z
        .object({ aggregator_index: Uint64Schema, aggregate: ElectraAttestationSchema })
        .meta({
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#aggregateandproof) without selection_proof',
        }),
      z.object({ selection_proof: SignatureSchema }),
    ),
    signature: SignatureSchema,
  })
  .meta({
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/validator.md#signedaggregateandproof) object',
  })

export type ElectraSignedAggregateAndProof = z.infer<typeof ElectraSignedAggregateAndProofSchema>

export const ElectraLightClientBootstrapSchema = z.object({
  header: z.object({
    beacon: z.unknown(),
    execution: z.unknown(),
    execution_branch: z
      .array(
        RootSchema.meta({
          description:
            'Merkle proof consisting of [`log2trunc(EXECUTION_PAYLOAD_INDEX])`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/light-client/sync-protocol.md#constants) roots',
        }),
      )
      .length(4),
  }),
  current_sync_committee: z.unknown(),
  current_sync_committee_branch: z
    .array(
      RootSchema.meta({
        description:
          'Merkle proof consisting of [`log2trunc(CURRENT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
      }),
    )
    .length(6),
})

export type ElectraLightClientBootstrap = z.infer<typeof ElectraLightClientBootstrapSchema>

export const ElectraLightClientUpdateSchema = z.object({
  attested_header: z.unknown(),
  next_sync_committee: z.unknown(),
  next_sync_committee_branch: z
    .array(
      RootSchema.meta({
        description:
          'Merkle proof consisting of [`log2trunc(NEXT_SYNC_COMMITTEE_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
      }),
    )
    .length(6),
  finalized_header: z.unknown(),
  finality_branch: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type ElectraLightClientUpdate = z.infer<typeof ElectraLightClientUpdateSchema>

export const ElectraLightClientFinalityUpdateSchema = z.object({
  attested_header: z.unknown(),
  finalized_header: z.unknown(),
  finality_branch: z
    .array(
      RootSchema.meta({
        description:
          'Merkle proof consisting of [`log2trunc(FINALIZED_ROOT_GINDEX_ELECTRA])`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/light-client/sync-protocol.md#constants) roots',
      }),
    )
    .length(7),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type ElectraLightClientFinalityUpdate = z.infer<
  typeof ElectraLightClientFinalityUpdateSchema
>

export const ElectraLightClientOptimisticUpdateSchema = z.object({
  attested_header: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type ElectraLightClientOptimisticUpdate = z.infer<
  typeof ElectraLightClientOptimisticUpdateSchema
>

export const FuluBeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z.unknown(),
    block_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    state_roots: z.array(RootSchema).meta({ description: 'Fixed length of 8192 items' }),
    historical_roots: z
      .array(RootSchema)
      .meta({
        description:
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by historical_summaries.',
      }),
    eth1_data: z.unknown(),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 1099511627776 items' }),
    balances: z
      .array(Uint64Schema)
      .meta({
        description:
          'Validator balances in gwei. Variable length list, maximum 1099511627776 items',
      }),
    randao_mixes: z.array(z.unknown()).meta({ description: 'Fixed length of 65536 items' }),
    slashings: z
      .array(Uint64Schema)
      .meta({
        description: 'Per-epoch sums of slashed effective balances. Fixed length of 8192 items',
      }),
    previous_epoch_participation: z.unknown(),
    current_epoch_participation: z.array(z.unknown()).max(1099511627776),
    justification_bits: z
      .unknown()
      .meta({ description: 'Bit set for every recent justified epoch' }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: z
      .array(Uint64Schema)
      .meta({
        description:
          'Per-validator inactivity scores. Introduced in Altair. Variable length list, maximum 1099511627776 items',
      }),
    current_sync_committee: z.unknown(),
    next_sync_committee: z.unknown(),
    latest_execution_payload_header: z
      .intersection(
        z
          .object({
            parent_hash: z.unknown(),
            fee_recipient: ExecutionAddressSchema,
            state_root: RootSchema,
            receipts_root: RootSchema,
            logs_bloom: z.unknown(),
            prev_randao: z.unknown(),
            block_number: Uint64Schema,
            gas_limit: Uint64Schema,
            gas_used: Uint64Schema,
            timestamp: Uint64Schema,
            extra_data: z.unknown(),
            base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
            blob_gas_used: Uint64Schema,
            excess_blob_gas: Uint64Schema,
            block_hash: z.unknown(),
          })
          .meta({
            description:
              'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayload) object from the CL Deneb spec.',
          }),
        z.object({ transactions_root: RootSchema, withdrawals_root: RootSchema }),
      )
      .meta({
        description:
          'The [`ExecutionPayloadHeader`](https://github.com/ethereum/consensus-specs/blob/v1.4.0/specs/deneb/beacon-chain.md#executionpayloadheader) object from the CL Deneb spec.',
      }),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: z
      .array(z.unknown())
      .meta({ description: 'Variable length list, maximum 16777216 items' }),
    deposit_requests_start_index: Uint64Schema,
    deposit_balance_to_consume: Uint64Schema,
    exit_balance_to_consume: Uint64Schema,
    earliest_exit_epoch: Uint64Schema,
    consolidation_balance_to_consume: Uint64Schema,
    earliest_consolidation_epoch: Uint64Schema,
    pending_deposits: ElectraPendingDepositsSchema,
    pending_partial_withdrawals: ElectraPendingPartialWithdrawalsSchema,
    pending_consolidations: ElectraPendingConsolidationsSchema,
    proposer_lookahead: z.array(Uint64Schema).length(64),
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/beacon-chain.md#beaconstate) object from the CL Fulu spec.',
  })

export type FuluBeaconState = z.infer<typeof FuluBeaconStateSchema>

export const GloasPendingDepositsSchema = z
  .array(ElectraPendingDepositSchema)
  .meta({ description: 'Progressive list of pending deposits.' })

export type GloasPendingDeposits = z.infer<typeof GloasPendingDepositsSchema>

export const GloasPendingPartialWithdrawalsSchema = z
  .array(ElectraPendingPartialWithdrawalSchema)
  .meta({ description: 'Progressive list of pending partial withdrawals.' })

export type GloasPendingPartialWithdrawals = z.infer<typeof GloasPendingPartialWithdrawalsSchema>

export const GloasPendingConsolidationsSchema = z
  .array(ElectraPendingConsolidationSchema)
  .meta({ description: 'Progressive list of pending consolidations.' })

export type GloasPendingConsolidations = z.infer<typeof GloasPendingConsolidationsSchema>

export const GloasBuilderPendingWithdrawalSchema = z
  .object({
    fee_recipient: ExecutionAddressSchema,
    amount: Uint64Schema,
    builder_index: Uint64Schema,
  })
  .meta({
    description:
      'The [`BuilderPendingWithdrawal`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingwithdrawal) object from the CL Gloas spec.',
  })

export type GloasBuilderPendingWithdrawal = z.infer<typeof GloasBuilderPendingWithdrawalSchema>

export const GloasBuilderPendingPaymentSchema = z
  .object({
    weight: Uint64Schema,
    withdrawal: GloasBuilderPendingWithdrawalSchema,
    proposer_index: Uint64Schema,
  })
  .meta({
    description:
      'The [`BuilderPendingPayment`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderpendingpayment) object from the CL Gloas spec.',
  })

export type GloasBuilderPendingPayment = z.infer<typeof GloasBuilderPendingPaymentSchema>

export const GloasBuilderPendingPaymentsSchema = z
  .array(GloasBuilderPendingPaymentSchema)
  .length(64)
  .meta({ description: 'Fixed vector of pending builder payments covering two epochs.' })

export type GloasBuilderPendingPayments = z.infer<typeof GloasBuilderPendingPaymentsSchema>

export const GloasBuilderPendingWithdrawalsSchema = z
  .array(GloasBuilderPendingWithdrawalSchema)
  .meta({ description: 'Progressive list of pending builder withdrawals.' })

export type GloasBuilderPendingWithdrawals = z.infer<typeof GloasBuilderPendingWithdrawalsSchema>

export const GloasExecutionPayloadBidSchema = z
  .object({
    parent_block_hash: z.unknown(),
    parent_block_root: RootSchema,
    block_hash: z.unknown(),
    prev_randao: z.unknown(),
    fee_recipient: ExecutionAddressSchema,
    gas_limit: Uint64Schema,
    builder_index: Uint64Schema,
    slot: Uint64Schema,
    value: Uint64Schema,
    execution_payment: Uint64Schema,
    blob_kzg_commitments: z.array(z.unknown()).max(4096),
    execution_requests_root: RootSchema,
  })
  .meta({
    description:
      'The [`ExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadbid) object from the CL Gloas spec.',
  })

export type GloasExecutionPayloadBid = z.infer<typeof GloasExecutionPayloadBidSchema>

export const GloasPayloadTimelinessCommitteeSchema = z
  .array(Uint64Schema)
  .length(512)
  .meta({
    description:
      'The [`PayloadTimelinessCommittee`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-payloadtimelinesscommittee) vector from the CL Gloas spec. Validator indices are in committee order and may contain duplicates.',
  })

export type GloasPayloadTimelinessCommittee = z.infer<typeof GloasPayloadTimelinessCommitteeSchema>

export const GloasBeaconStateSchema = z
  .object({
    genesis_time: Uint64Schema,
    genesis_validators_root: RootSchema,
    slot: Uint64Schema,
    fork: ForkSchema,
    latest_block_header: z
      .intersection(
        z.unknown(),
        z.object({
          body_root: RootSchema.meta({
            description: 'The tree hash merkle root of the `BeaconBlockBody` for the `BeaconBlock`',
          }),
        }),
      )
      .meta({
        description:
          'The [`BeaconBlockHeader`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#beaconblockheader) object from the CL spec.',
      }),
    block_roots: z
      .array(RootSchema)
      .length(8192)
      .meta({ description: 'Fixed vector of 8192 roots.' }),
    state_roots: z
      .array(RootSchema)
      .length(8192)
      .meta({ description: 'Fixed vector of 8192 roots.' }),
    historical_roots: z
      .array(RootSchema)
      .max(16777216)
      .meta({
        description:
          'Variable length list, maximum 16777216 items. Frozen in Capella, replaced by `historical_summaries`.',
      }),
    eth1_data: z
      .object({
        deposit_root: RootSchema.meta({ description: 'Root of the deposit tree.' }),
        deposit_count: Uint64Schema.meta({ description: 'Total number of deposits.' }),
        block_hash: z.unknown().meta({ description: 'Ethereum 1.x block hash.' }),
      })
      .meta({
        description:
          'The [`Eth1Data`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#eth1data) object from the CL spec.',
      }),
    eth1_data_votes: z
      .array(z.unknown())
      .max(2048)
      .meta({ description: 'Variable length list, maximum 2048 items.' }),
    eth1_deposit_index: Uint64Schema,
    validators: z.array(z.unknown()).meta({ description: 'Progressive list of validators.' }),
    balances: z
      .array(Uint64Schema)
      .meta({ description: 'Progressive list of validator balances in gwei.' }),
    randao_mixes: z
      .array(
        z
          .hex()
          .regex(/^0x[a-fA-F0-9]{64}$/)
          .meta({
            examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
          }),
      )
      .length(65536)
      .meta({ description: 'Fixed vector of 65536 roots.' }),
    slashings: z
      .array(Uint64Schema)
      .length(8192)
      .meta({ description: 'Fixed vector of 8192 per-epoch slashed effective balance totals.' }),
    previous_epoch_participation: z
      .array(z.unknown())
      .meta({
        description: 'Progressive list of validator participation flags for the previous epoch.',
      }),
    current_epoch_participation: z
      .array(
        z
          .string()
          .regex(/^([0-9]{1,2}|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/)
          .meta({ description: 'Unsigned 8 bit integer, max value 255', examples: ['0'] }),
      )
      .meta({
        description: 'Progressive list of validator participation flags for the current epoch.',
      }),
    justification_bits: z
      .hex()
      .regex(/^0x[a-fA-F0-9]{2,}$/)
      .meta({ description: 'Bit set for every recent justified epoch.', examples: ['0x01'] }),
    previous_justified_checkpoint: CheckpointSchema,
    current_justified_checkpoint: CheckpointSchema,
    finalized_checkpoint: CheckpointSchema,
    inactivity_scores: z
      .array(Uint64Schema)
      .meta({ description: 'Progressive list of per-validator inactivity scores.' }),
    current_sync_committee: z.unknown(),
    next_sync_committee: z.object({
      pubkeys: z.array(z.unknown()).length(512),
      aggregate_pubkey: z.unknown(),
    }),
    latest_block_hash: z
      .hex()
      .regex(/^0x[a-fA-F0-9]{64}$/)
      .meta({ examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'] }),
    next_withdrawal_index: Uint64Schema,
    next_withdrawal_validator_index: Uint64Schema,
    historical_summaries: z
      .array(
        z
          .object({ block_summary_root: RootSchema, state_summary_root: RootSchema })
          .meta({
            description:
              'The [`HistoricalSummary`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/capella/beacon-chain.md#historicalsummary) object from the CL Capella spec.',
          }),
      )
      .max(16777216)
      .meta({ description: 'Variable length list, maximum 16777216 items.' }),
    deposit_requests_start_index: Uint64Schema,
    deposit_balance_to_consume: Uint64Schema,
    exit_balance_to_consume: Uint64Schema,
    earliest_exit_epoch: Uint64Schema,
    consolidation_balance_to_consume: Uint64Schema,
    earliest_consolidation_epoch: Uint64Schema,
    pending_deposits: GloasPendingDepositsSchema,
    pending_partial_withdrawals: GloasPendingPartialWithdrawalsSchema,
    pending_consolidations: GloasPendingConsolidationsSchema,
    proposer_lookahead: z
      .array(Uint64Schema)
      .length(64)
      .meta({ description: 'Fixed vector of proposer indices for the current and next epoch.' }),
    builders: z.array(GloasBuilderSchema).meta({ description: 'Progressive list of builders.' }),
    next_withdrawal_builder_index: Uint64Schema,
    execution_payload_availability: z
      .unknown()
      .meta({
        description: 'Payload availability for the slots in SLOTS_PER_HISTORICAL_ROOT (8192).',
        examples: [
          '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
        ],
      }),
    builder_pending_payments: GloasBuilderPendingPaymentsSchema,
    builder_pending_withdrawals: GloasBuilderPendingWithdrawalsSchema,
    latest_execution_payload_bid: GloasExecutionPayloadBidSchema,
    payload_expected_withdrawals: z
      .array(CapellaWithdrawalSchema)
      .max(16)
      .meta({
        description: 'Progressive list of withdrawals expected in the next execution payload.',
      }),
    ptc_window: z
      .array(GloasPayloadTimelinessCommitteeSchema)
      .length(96)
      .meta({ description: 'Fixed vector of 96 payload-timeliness committees.' }),
  })
  .meta({
    description:
      'The [`BeaconState`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconstate) object from the CL Gloas spec.',
  })

export type GloasBeaconState = z.infer<typeof GloasBeaconStateSchema>

export const GloasLightClientBootstrapSchema = z.object({
  header: z
    .object({
      beacon: z.unknown(),
      execution_block_hash: z.unknown(),
      execution_branch: z
        .array(RootSchema)
        .length(11)
        .meta({
          description:
            'Merkle proof consisting of [`floorlog2(EXECUTION_BLOCK_HASH_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
        }),
    })
    .meta({
      description:
        'The [`LightClientHeader`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#modified-lightclientheader) object from the CL Gloas spec.',
    }),
  current_sync_committee: z.unknown(),
  current_sync_committee_branch: z
    .array(RootSchema)
    .length(11)
    .meta({
      description:
        'Merkle proof consisting of [`floorlog2(CURRENT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
})

export type GloasLightClientBootstrap = z.infer<typeof GloasLightClientBootstrapSchema>

export const GloasLightClientUpdateSchema = z.object({
  attested_header: z.unknown(),
  next_sync_committee: z.unknown(),
  next_sync_committee_branch: z
    .array(RootSchema)
    .length(11)
    .meta({
      description:
        'Merkle proof consisting of [`floorlog2(NEXT_SYNC_COMMITTEE_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
  finalized_header: z.unknown(),
  finality_branch: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type GloasLightClientUpdate = z.infer<typeof GloasLightClientUpdateSchema>

export const GloasLightClientFinalityUpdateSchema = z.object({
  attested_header: z.unknown(),
  finalized_header: z.unknown(),
  finality_branch: z
    .array(RootSchema)
    .length(9)
    .meta({
      description:
        'Merkle proof consisting of [`floorlog2(FINALIZED_ROOT_GINDEX_GLOAS)`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/light-client/sync-protocol.md#new-constants) roots',
    }),
  sync_aggregate: z
    .object({
      sync_committee_bits: z
        .unknown()
        .meta({
          description: 'Aggregation bits of sync',
          examples: [
            '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
          ],
        }),
      sync_committee_signature: SignatureSchema,
    })
    .meta({
      description:
        'The [`SyncAggregate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#syncaggregate) object from the CL Altair spec.',
    }),
  signature_slot: Uint64Schema,
})

export type GloasLightClientFinalityUpdate = z.infer<typeof GloasLightClientFinalityUpdateSchema>

export const GloasLightClientOptimisticUpdateSchema = z.object({
  attested_header: z.unknown(),
  sync_aggregate: z.unknown(),
  signature_slot: Uint64Schema,
})

export type GloasLightClientOptimisticUpdate = z.infer<
  typeof GloasLightClientOptimisticUpdateSchema
>

export const GloasAttesterSlashingSchema = z
  .object({
    attestation_1: z
      .object({
        attesting_indices: z
          .array(Uint64Schema)
          .max(131072)
          .meta({ description: 'Progressive list of attesting validator indices.' }),
        data: Phase0AttestationDataSchema,
        signature: SignatureSchema.meta({
          description: 'The BLS signature of the indexed attestation.',
        }),
      })
      .meta({
        description:
          'The [`IndexedAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#indexedattestation) object from the CL Gloas spec.',
      }),
    attestation_2: z.unknown(),
  })
  .meta({
    description:
      'The [`AttesterSlashing`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/beacon-chain.md#attesterslashing) object from the CL spec.',
  })

export type GloasAttesterSlashing = z.infer<typeof GloasAttesterSlashingSchema>

export const GloasAttestationSchema = z
  .object({
    aggregation_bits: z
      .unknown()
      .meta({
        description:
          'Progressive bitlist of attester aggregation bits, limited to MAX_VALIDATORS_PER_COMMITTEE * MAX_COMMITTEES_PER_SLOT (131072) bits.',
      }),
    data: Phase0AttestationDataSchema,
    signature: SignatureSchema.meta({ description: 'BLS aggregate signature.' }),
    committee_bits: z
      .unknown()
      .meta({
        description: 'Committee bits, a fixed vector of MAX_COMMITTEES_PER_SLOT (64) bits.',
        examples: ['0x0000000000000001'],
      }),
  })
  .meta({
    description:
      'The [`Attestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#attestation) object from the CL Gloas spec.',
  })

export type GloasAttestation = z.infer<typeof GloasAttestationSchema>

export const GloasSignedExecutionPayloadBidSchema = z
  .object({ message: GloasExecutionPayloadBidSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedExecutionPayloadBid`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadbid) object from the CL Gloas spec.',
  })

export type GloasSignedExecutionPayloadBid = z.infer<typeof GloasSignedExecutionPayloadBidSchema>

export const GloasPayloadAttestationDataSchema = z
  .object({
    beacon_block_root: RootSchema.meta({
      description: 'Hash tree root of the beacon block associated with this PTC attestation',
    }),
    slot: Uint64Schema.meta({
      description: 'The slot for which the payload attestation is being made',
    }),
    payload_present: z
      .boolean()
      .meta({
        description:
          'True if a `SignedExecutionPayloadEnvelope` has been seen referencing this block',
      }),
    blob_data_available: z
      .boolean()
      .meta({ description: 'True if blob data is available for this block' }),
  })
  .meta({
    description:
      'The [`PayloadAttestationData`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationdata) object from the CL Gloas spec.',
  })

export type GloasPayloadAttestationData = z.infer<typeof GloasPayloadAttestationDataSchema>

export const GloasPayloadAttestationSchema = z
  .object({
    aggregation_bits: z
      .unknown()
      .meta({
        description: 'Fixed vector of PTC_SIZE (512) bits.',
        examples: [
          '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
        ],
      }),
    data: GloasPayloadAttestationDataSchema,
    signature: SignatureSchema,
  })
  .meta({
    description:
      'The [`PayloadAttestation`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestation) object from the CL Gloas spec.',
  })

export type GloasPayloadAttestation = z.infer<typeof GloasPayloadAttestationSchema>

export const GloasBeaconBlockSchema = z
  .intersection(
    z.object({
      slot: Uint64Schema.meta({ description: 'The slot to which this block corresponds.' }),
      proposer_index: Uint64Schema.meta({
        description: 'Index of validator in validator registry.',
      }),
      parent_root: RootSchema.meta({
        description: 'The signing Merkle root of the parent `BeaconBlock`.',
      }),
      state_root: RootSchema.meta({
        description: 'The tree hash Merkle root of the `BeaconState` for the `BeaconBlock`.',
      }),
    }),
    z.object({
      body: z
        .object({
          randao_reveal: SignatureSchema.meta({
            description: 'The RANDAO reveal value provided by the validator.',
          }),
          eth1_data: z.unknown(),
          graffiti: GraffitiSchema,
          proposer_slashings: z.array(Phase0ProposerSlashingSchema).max(16),
          attester_slashings: z.array(GloasAttesterSlashingSchema).max(1),
          attestations: z.array(GloasAttestationSchema).max(8),
          deposits: z
            .array(
              z
                .object({
                  proof: z
                    .array(RootSchema)
                    .length(33)
                    .meta({ description: 'Branch in the deposit tree.' }),
                  data: z
                    .object({
                      pubkey: z.unknown(),
                      withdrawal_credentials: RootSchema.meta({
                        description: 'The withdrawal credentials.',
                      }),
                      amount: Uint64Schema.meta({ description: 'Amount in Gwei.' }),
                      signature: SignatureSchema.meta({ description: 'Container self-signature.' }),
                    })
                    .meta({
                      description:
                        'The [`DepositData`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#depositdata) object from the CL spec.',
                    }),
                })
                .meta({
                  description:
                    'The [`Deposit`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#deposit) object from the CL spec.',
                }),
            )
            .max(0)
            .meta({
              description:
                'Legacy deposits have been disabled since Fulu. This list must be empty.',
            }),
          voluntary_exits: z.array(Phase0SignedVoluntaryExitSchema).max(16),
          sync_aggregate: z.unknown(),
          bls_to_execution_changes: z.array(CapellaSignedBLSToExecutionChangeSchema).max(16),
          signed_execution_payload_bid: GloasSignedExecutionPayloadBidSchema,
          payload_attestations: z
            .array(GloasPayloadAttestationSchema)
            .max(4)
            .meta({ description: 'Payload attestations for the parent beacon block.' }),
          parent_execution_requests: z.unknown(),
        })
        .meta({
          description:
            'The [`BeaconBlockBody`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#beaconblockbody) object from the CL Gloas spec.',
        }),
    }),
  )
  .meta({
    description:
      'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#beaconblock) object from the CL Gloas spec.',
  })

export type GloasBeaconBlock = z.infer<typeof GloasBeaconBlockSchema>

export const GloasSignedBeaconBlockSchema = z
  .object({ message: GloasBeaconBlockSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/phase0/beacon-chain.md#signedbeaconblock) object envelope from the CL Gloas spec.',
  })

export type GloasSignedBeaconBlock = z.infer<typeof GloasSignedBeaconBlockSchema>

export const GloasExecutionPayloadSchema = z
  .object({
    parent_hash: z.unknown(),
    fee_recipient: ExecutionAddressSchema,
    state_root: z.unknown(),
    receipts_root: z.unknown(),
    logs_bloom: z
      .hex()
      .regex(/^0x[a-fA-F0-9]{512}$/)
      .meta({
        examples: [
          '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
        ],
      }),
    prev_randao: z.unknown(),
    block_number: Uint64Schema,
    gas_limit: Uint64Schema,
    gas_used: Uint64Schema,
    timestamp: Uint64Schema,
    extra_data: z
      .hex()
      .regex(/^0x[a-fA-F0-9]{0,64}$/)
      .meta({
        description: 'Extra data on the execution (Ethereum 1) network.',
        examples: ['0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2'],
      }),
    base_fee_per_gas: EthConsensusBlockValueSchemaHeaderSchema,
    block_hash: z.unknown(),
    transactions: z
      .array(
        z
          .hex()
          .regex(/^0x([a-fA-F0-9]{2})*$/)
          .meta({
            description: 'A transaction encoded as a `ProgressiveByteList`.',
            examples: [
              '0x02f878831469668303f51d843b9ac9f9843b9aca0082520894c93269b73096998db66be0441e836d873535cb9c8894a19041886f000080c001a031cc29234036afbf9a1fb9476b463367cb1f957ac0b919b69bbc798436e604aaa018c4e9c3914eb27aadd0b91e10b18655739fcf8c1fc398763a9f1beecb8ddc86',
            ],
          }),
      )
      .max(1048576)
      .meta({ description: 'Progressive list of transactions.' }),
    withdrawals: z
      .array(CapellaWithdrawalSchema)
      .max(16)
      .meta({ description: 'Progressive list of withdrawals.' }),
    blob_gas_used: Uint64Schema,
    excess_blob_gas: Uint64Schema,
    block_access_list: z
      .hex()
      .regex(/^0x([a-fA-F0-9]{2})*$/)
      .meta({
        description:
          'RLP encoded `BlockAccessList` represented as a `ProgressiveByteList`, as defined in [EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)',
        examples: [
          '0xe5e494abcf8e0d4e9587369b2301d0790347320302cc09c0c0cac90187b1a2bc2ec50000c0c0',
        ],
      }),
    slot_number: Uint64Schema,
  })
  .meta({
    description:
      'The [`ExecutionPayload`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayload) object from the CL Gloas spec.',
  })

export type GloasExecutionPayload = z.infer<typeof GloasExecutionPayloadSchema>

export const GloasExecutionPayloadEnvelopeSchema = z
  .object({
    payload: GloasExecutionPayloadSchema,
    execution_requests: z
      .object({
        deposits: z
          .array(
            z
              .object({
                pubkey: z.unknown().meta({ description: 'BLS public key of validator.' }),
                withdrawal_credentials: RootSchema.meta({
                  description: 'The withdrawal credentials.',
                }),
                amount: Uint64Schema.meta({ description: 'The value to be deposited (gwei).' }),
                signature: SignatureSchema,
                index: Uint64Schema.meta({ description: 'The index of the deposit request.' }),
              })
              .meta({
                description:
                  'The [`DepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#depositrequest) object from the CL Electra spec.',
              }),
          )
          .meta({ description: 'Progressive list of deposit requests.' }),
        withdrawals: z
          .array(
            z
              .object({
                source_address: ExecutionAddressSchema.meta({
                  description: 'Execution address which sent the request.',
                }),
                validator_pubkey: z.unknown().meta({ description: 'BLS public key of validator.' }),
                amount: Uint64Schema.meta({ description: 'The value to be withdrawn (gwei).' }),
              })
              .meta({
                description:
                  'The [`WithdrawalRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#withdrawalrequest) object from the CL Electra spec.',
              }),
          )
          .max(16)
          .meta({ description: 'Progressive list of withdrawal requests.' }),
        consolidations: z
          .array(
            z
              .object({
                source_address: ExecutionAddressSchema.meta({
                  description: 'Execution address which sent the request.',
                }),
                source_pubkey: z
                  .unknown()
                  .meta({ description: 'BLS public key of validator to consolidate from.' }),
                target_pubkey: z
                  .unknown()
                  .meta({ description: 'BLS public key of validator to consolidate to.' }),
              })
              .meta({
                description:
                  'The [`ConsolidationRequest`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/electra/beacon-chain.md#consolidationrequest) object from the CL Electra spec.',
              }),
          )
          .max(2)
          .meta({ description: 'Progressive list of consolidation requests.' }),
        builder_deposits: z
          .array(
            z
              .object({
                pubkey: z.unknown().meta({ description: 'BLS public key of builder.' }),
                withdrawal_credentials: z
                  .unknown()
                  .meta({ description: 'The withdrawal credentials.' }),
                amount: Uint64Schema.meta({ description: 'The value to be deposited (gwei).' }),
                signature: SignatureSchema,
              })
              .meta({
                description:
                  'The [`BuilderDepositRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderdepositrequest) object from the CL Gloas spec.',
              }),
          )
          .max(64)
          .meta({ description: 'Progressive list of builder deposit requests.' }),
        builder_exits: z
          .array(
            z
              .object({
                source_address: ExecutionAddressSchema.meta({
                  description: 'Execution address which sent the request.',
                }),
                pubkey: z.unknown().meta({ description: 'BLS public key of builder.' }),
              })
              .meta({
                description:
                  'The [`BuilderExitRequest`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#builderexitrequest) object from the CL Gloas spec.',
              }),
          )
          .max(16)
          .meta({ description: 'Progressive list of builder exit requests.' }),
      })
      .meta({
        description:
          'The [`ExecutionRequests`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionrequests) object from the CL Gloas spec.',
      }),
    builder_index: Uint64Schema.meta({
      description: 'Index of the builder that created this execution payload',
    }),
    beacon_block_root: RootSchema.meta({
      description: 'Root of the beacon block for this payload',
    }),
    parent_beacon_block_root: RootSchema.meta({ description: 'Root of the parent beacon block' }),
  })
  .meta({
    description:
      'The [`ExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#executionpayloadenvelope) object from the CL Gloas spec.',
  })

export type GloasExecutionPayloadEnvelope = z.infer<typeof GloasExecutionPayloadEnvelopeSchema>

export const GloasBlockContentsSchema = z
  .object({
    block: GloasBeaconBlockSchema,
    execution_payload_envelope: GloasExecutionPayloadEnvelopeSchema,
    kzg_proofs: z.unknown(),
    blobs: BlobsSchema,
  })
  .meta({
    description:
      'Block contents for self-building, including the execution payload envelope\nand blobs. This enables stateless failover to another beacon node for publishing,\nas all required data is returned in a single response.\n',
  })

export type GloasBlockContents = z.infer<typeof GloasBlockContentsSchema>

export const GloasSignedExecutionPayloadEnvelopeSchema = z
  .object({
    message: GloasExecutionPayloadEnvelopeSchema,
    signature: SignatureSchema.meta({
      description: 'BLS signature of the execution payload envelope',
    }),
  })
  .meta({
    description:
      'The [`SignedExecutionPayloadEnvelope`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#signedexecutionpayloadenvelope) object from the CL Gloas spec.',
  })

export type GloasSignedExecutionPayloadEnvelope = z.infer<
  typeof GloasSignedExecutionPayloadEnvelopeSchema
>

export const GloasSignedExecutionPayloadEnvelopeContentsSchema = z
  .object({
    signed_execution_payload_envelope: GloasSignedExecutionPayloadEnvelopeSchema,
    kzg_proofs: z
      .array(
        z
          .hex()
          .regex(/^0x[a-fA-F0-9]{96}$/)
          .meta({
            description:
              'A G1 curve point. Used for verifying that the `KZGCommitment` for a given `Blob` is correct.',
          }),
      )
      .min(0)
      .max(524288),
    blobs: BlobsSchema,
  })
  .meta({
    description:
      'Signed execution payload envelope bundled with blobs and KZG proofs for stateless\npublishing. Used when the validator client publishes to a beacon node that does not\nhave the blobs cached (e.g. multi-BN setups, distributed validators, failover).\n',
  })

export type GloasSignedExecutionPayloadEnvelopeContents = z.infer<
  typeof GloasSignedExecutionPayloadEnvelopeContentsSchema
>

export const GloasPayloadAttestationMessageSchema = z
  .object({
    validator_index: Uint64Schema.meta({
      description: 'Index of the validator submitting the payload attestation',
    }),
    data: GloasPayloadAttestationDataSchema,
    signature: SignatureSchema.meta({
      description: 'BLS signature of the payload attestation data',
    }),
  })
  .meta({
    description:
      'The [`PayloadAttestationMessage`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#payloadattestationmessage) object from the CL Gloas spec.',
  })

export type GloasPayloadAttestationMessage = z.infer<typeof GloasPayloadAttestationMessageSchema>

export const GloasSignedAggregateAndProofSchema = z
  .object({
    message: z.intersection(
      z
        .object({ aggregator_index: Uint64Schema, aggregate: GloasAttestationSchema })
        .meta({
          description:
            'The [`AggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#aggregateandproof) without selection_proof',
        }),
      z.object({ selection_proof: SignatureSchema }),
    ),
    signature: SignatureSchema,
  })
  .meta({
    description:
      'The [`SignedAggregateAndProof`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/electra/validator.md#signedaggregateandproof) object',
  })

export type GloasSignedAggregateAndProof = z.infer<typeof GloasSignedAggregateAndProofSchema>

export const GloasProposerPreferencesSchema = z
  .object({
    dependent_root: RootSchema.meta({
      description:
        "Shuffling dependent root for the epoch of `proposal_slot`, based on the validator's head.",
    }),
    proposal_slot: Uint64Schema.meta({
      description: 'Slot for which the validator is the proposer.',
    }),
    validator_index: Uint64Schema.meta({ description: 'Index of the proposing validator.' }),
    fee_recipient: ExecutionAddressSchema.meta({
      description: 'Address to receive the builder payment.',
    }),
    target_gas_limit: Uint64Schema.meta({
      description: 'Preferred gas limit for the execution payload.',
    }),
  })
  .meta({
    description:
      'The [`ProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-proposerpreferences) object from the CL Gloas spec.',
  })

export type GloasProposerPreferences = z.infer<typeof GloasProposerPreferencesSchema>

export const GloasSignedProposerPreferencesSchema = z
  .object({ message: GloasProposerPreferencesSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedProposerPreferences`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#new-signedproposerpreferences) object from the CL Gloas spec.',
  })

export type GloasSignedProposerPreferences = z.infer<typeof GloasSignedProposerPreferencesSchema>

export const FuluBlockContentsSchema = z
  .object({
    block: z
      .intersection(
        z.unknown(),
        z.object({
          body: z.intersection(
            z.unknown(),
            z.object({
              execution_payload: z.intersection(
                z.lazy(
                  () =>
                    Paths1eth1v21beacon1blindedBlocksPostRequestBodyContentApplication1jsonSchemaAnyOf0PropertiesMessageAllOf1PropertiesBodyAllOf1PropertiesExecutionPayloadHeaderAllOf0,
                ),
                z.object({ transactions: z.unknown(), withdrawals: z.unknown() }),
              ),
              execution_requests: z.unknown(),
            }),
          ),
        }),
      )
      .meta({
        description:
          'The [`BeaconBlock`](https://github.com/ethereum/consensus-specs/blob/v1.5.0/specs/phase0/beacon-chain.md#beaconblock) object from the CL Electra spec.',
      }),
    kzg_proofs: z
      .unknown()
      .meta({ description: 'Cell proofs of the blobs as defined in EIP-7594' }),
    blobs: BlobsSchema,
  })
  .meta({ description: 'The required object for block production according to the Fulu CL spec.' })

export type FuluBlockContents = z.infer<typeof FuluBlockContentsSchema>

export const FuluSignedBlockContentsSchema = z
  .object({
    signed_block: ElectraSignedBeaconBlockSchema,
    kzg_proofs: z
      .unknown()
      .meta({ description: 'Cell proofs of the blobs as defined in EIP-7594' }),
    blobs: BlobsSchema,
  })
  .meta({
    description:
      'The required signed components of block production according to the Fulu CL spec.',
  })

export type FuluSignedBlockContents = z.infer<typeof FuluSignedBlockContentsSchema>

export const FuluDataColumnSidecarsSchema = z
  .array(
    z
      .object({
        index: Uint64Schema,
        column: z.array(z.unknown()).min(0).max(4096),
        kzg_commitments: z
          .array(
            z
              .hex()
              .regex(/^0x[a-fA-F0-9]{96}$/)
              .meta({
                description:
                  'A G1 curve point. Same as BLS standard "is valid pubkey" check but also allows `0x00..00` for point-at-infinity',
                examples: [
                  '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
                ],
              }),
          )
          .min(0)
          .max(4096),
        kzg_proofs: z
          .array(
            z.lazy(
              () =>
                Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
            ),
          )
          .min(0)
          .max(4096),
        signed_block_header: Phase0SignedBeaconBlockHeaderSchema,
        kzg_commitments_inclusion_proof: z.array(z.unknown()).length(4),
      })
      .meta({
        description:
          'A [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.6.0/specs/fulu/das-core.md#datacolumnsidecar) as defined in the Fulu consensus spec.',
      }),
  )
  .min(0)
  .max(128)

export type FuluDataColumnSidecars = z.infer<typeof FuluDataColumnSidecarsSchema>

export const GloasDataColumnSidecarsSchema = z
  .array(
    z
      .object({
        index: Uint64Schema,
        column: z
          .array(
            z
              .hex()
              .regex(/^0x[a-fA-F0-9]{4096}$/)
              .meta({
                description:
                  'A data column is `FIELD_ELEMENTS_PER_CELL * size_of(BLSFieldElement) = 64 * 32 = 2048` bytes (`DATA`) representing a Cell as defined in Fulu',
              }),
          )
          .max(4096)
          .meta({ description: 'Progressive list of cells.' }),
        kzg_proofs: z
          .array(
            z.lazy(
              () =>
                Paths1eth1v21beacon1blocksPostRequestBodyContentApplication1jsonSchemaAnyOf1PropertiesKzgProofsItems,
            ),
          )
          .max(4096)
          .meta({ description: 'Progressive list of KZG proofs.' }),
        slot: Uint64Schema,
        beacon_block_root: RootSchema,
      })
      .meta({
        description:
          'The [`DataColumnSidecar`](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/p2p-interface.md#modified-datacolumnsidecar) object from the CL Gloas spec.',
      }),
  )
  .min(0)
  .max(128)

export type GloasDataColumnSidecars = z.infer<typeof GloasDataColumnSidecarsSchema>

export const GloasBuilderRequestAuthSchema = z
  .object({
    data: z
      .hex()
      .regex(/^0x(?:[a-fA-F0-9]{2}){1,4096}$/)
      .meta({
        description:
          "Opaque authentication data unique to the builder, agreed upon out of band. The meaning of\nthe up to `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes is left to the two parties; the builder checks the\nexact bytes when it verifies. When no value has been agreed out of band, implementations\nSHOULD default to the builder's hostname derived from its URL, see\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data),\nso proposers with no prior relationship can construct an identical `data`\ndeterministically. A zero-length `data` is invalid.\n",
        examples: ['0x1234567890abcdef'],
      }),
    slot: z.intersection(
      Uint64Schema,
      z.any().meta({ description: 'The proposal slot this request is authorized for.' }),
    ),
  })
  .meta({
    description:
      'The [`BuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#builderrequestauth) object from the Builder API Gloas spec.',
  })

export type GloasBuilderRequestAuth = z.infer<typeof GloasBuilderRequestAuthSchema>

export const GloasSignedBuilderRequestAuthSchema = z
  .object({ message: GloasBuilderRequestAuthSchema, signature: SignatureSchema })
  .meta({
    description:
      'The [`SignedBuilderRequestAuth`](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#signedbuilderrequestauth) object from the Builder API Gloas spec.',
  })

export type GloasSignedBuilderRequestAuth = z.infer<typeof GloasSignedBuilderRequestAuthSchema>

export const GloasBuilderEntrySchema = z
  .object({
    url: z
      .url()
      .max(2048)
      .meta({
        description: "Where this entry's bid request is sent.",
        examples: ['https://builder.example.com'],
      }),
    auth: z.intersection(
      GloasSignedBuilderRequestAuthSchema,
      z
        .any()
        .meta({
          description:
            "Authenticates this entry's bid request to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.",
        }),
    ),
    builder_pubkeys: z
      .array(
        z.intersection(z.unknown(), z.any().meta({ description: "A builder's BLS public key." })),
      )
      .max(64)
      .meta({
        description:
          'The builder BLS public keys this entry accepts bids from. Empty accepts any builder; otherwise a bid not signed by one of them MUST NOT be accepted.',
      }),
    max_execution_payment: z.intersection(
      Uint64Schema,
      z
        .any()
        .meta({
          description:
            "Cap, in Gwei, on the `execution_payment` counted. The builder's bid is valued at `value` plus `min(execution_payment, max_execution_payment)`, for both the `min_bid` floor and the bid weighting. A builder with stored preferences MUST NOT set `execution_payment` above it, per the builder-specs.",
          examples: ['1000000000'],
        }),
    ),
    min_bid: z.intersection(
      Uint64Schema,
      z
        .any()
        .meta({
          description:
            'Minimum total payment, in Gwei, accepted from this builder. A bid whose `value` plus counted `execution_payment` (see `max_execution_payment`) is below this MUST be rejected.',
          examples: ['10000000'],
        }),
    ),
    builder_boost_factor: z.intersection(
      Uint64Schema,
      z
        .any()
        .meta({
          description:
            "Percentage multiplier applied to this builder's bid once it has passed the `min_bid`\ncheck. Its weighted value is `builder_boost_factor * builder_bid_value`, where\n`builder_bid_value` is the bid's `value` plus `min(execution_payment, max_execution_payment)`.\nThe sum saturates at `2**64 - 1`, so the weighted value fits in 128 bits.\n\nBids are compared by weighted value. Against the local payload, the local value is\nweighted by `100`, so a factor below `100` favors the local payload and one above\n`100` favors this builder.\n\nServers must support the following values, which encode common preferences:\n\n* `builder_boost_factor=0`: prefer the local payload unless an error makes it unviable.\n* `builder_boost_factor=100`: profit maximization mode; choose whichever pays more.\n* `builder_boost_factor=2**64 - 1`: prefer this builder unless an error or health check\n  makes it unviable.\n\nServers should compute weighted values without overflow or loss of precision.\n",
          examples: ['100'],
        }),
    ),
  })
  .meta({
    description:
      "A per-builder input the validator client supplies on a block-production request.\n\nEach entry is a bid request sent to its `url`, authenticated by its `auth`, which the\nbuilder requires on every request. No two entries may share both their `url` and their\n`auth`'s `data`, and one request is made per entry, so several MAY share a `url` with\ndifferent `data`.\n\n`auth` is the `SignedBuilderRequestAuth` object from the Builder API Gloas spec.\n\nA `BuilderEntry` never reaches a builder, so it has no Builder API definition. Its SSZ\ncontainer and constants are:\n\n    MAX_BUILDER_ENTRIES = 64\n    MAX_BUILDER_URL_SIZE = 2048\n    MAX_BUILDER_PUBKEYS = 64\n\n    class BuilderEntry(Container):\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        builder_pubkeys: List[BLSPubkey, MAX_BUILDER_PUBKEYS]\n        max_execution_payment: Gwei\n        min_bid: Gwei\n        builder_boost_factor: uint64\n\nIn either encoding, a zero-length `url` is invalid.\n",
  })

export type GloasBuilderEntry = z.infer<typeof GloasBuilderEntrySchema>

export const GloasBuilderConfigSchema = z
  .object({
    min_bid: z.intersection(
      Uint64Schema,
      z
        .any()
        .meta({
          description:
            'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
          examples: ['10000000'],
        }),
    ),
    builder_boost_factor: z.intersection(
      Uint64Schema,
      z
        .any()
        .meta({
          description:
            "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
          examples: ['100'],
        }),
    ),
    builders: z
      .array(GloasBuilderEntrySchema)
      .max(64)
      .meta({
        description:
          'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
      }),
  })
  .meta({
    description:
      'The resolved per-key builder config the validator client sends on a block-production request.\nEntries arrive fully resolved, so a requested bid is governed by its own `BuilderEntry`; the\ntop-level `min_bid` and `builder_boost_factor` apply to bids received over p2p.\n\nIts SSZ container is:\n\n    class BuilderConfig(Container):\n        min_bid: Gwei\n        builder_boost_factor: uint64\n        builders: List[BuilderEntry, MAX_BUILDER_ENTRIES]\n',
  })

export type GloasBuilderConfig = z.infer<typeof GloasBuilderConfigSchema>

export const GloasBuilderPreferencesEntrySchema = z
  .object({
    proposer_pubkey: z
      .hex()
      .regex(/^0x[a-fA-F0-9]{96}$/)
      .meta({
        description:
          "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._",
        examples: [
          '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
        ],
      })
      .meta({ description: 'The BLS public key of the proposer these preferences apply to.' }),
    url: z
      .url()
      .max(2048)
      .meta({
        description:
          "The URL this entry's preferences are submitted to. Multiple entries MAY share a `url`; the beacon node makes one submission per entry.",
        examples: ['https://builder.example.com'],
      }),
    auth: GloasSignedBuilderRequestAuthSchema.meta({
      description:
        'Authenticates this submission to the builder. The beacon node MUST forward `message` and `signature` byte-for-byte unchanged.',
    }),
    max_execution_payment: z.intersection(
      Uint64Schema,
      z
        .any()
        .meta({
          description:
            'Maximum execution-layer payment, in Gwei, submitted to this builder so it can shape its bid.',
          examples: ['1000000000'],
        }),
    ),
  })
  .meta({
    description:
      "A per-builder preference the validator client asks the beacon node to submit ahead of the bid\nrequest, one entry per builder per proposer. A single submission batches these across the\nvalidator client's proposers, so each entry names the proposer it belongs to in\n`proposer_pubkey`. It is a dedicated type, distinct from the block-production `BuilderEntry`.\n\nThe entry pairs the beacon node's routing with the payload the builder receives, so like\n`BuilderEntry` it has no Builder API definition. Its SSZ container uses that type's constants\nand the `SignedBuilderRequestAuth` object from the Builder API Gloas spec:\n\n    class BuilderPreferencesEntry(Container):\n        proposer_pubkey: BLSPubkey  # the proposer these preferences belong to\n        url: ByteList[MAX_BUILDER_URL_SIZE]  # UTF-8 bytes of `url`, exactly as in JSON\n        auth: SignedBuilderRequestAuth\n        max_execution_payment: Gwei\n\nIn either encoding, a zero-length `url` is invalid.\n",
  })

export type GloasBuilderPreferencesEntry = z.infer<typeof GloasBuilderPreferencesEntrySchema>

export const ExtraDataSchema = z
  .object({})
  .meta({
    description:
      'Extra data that may differ between clients, or an empty object if none is provided.',
  })

export type ExtraData = z.infer<typeof ExtraDataSchema>

export const NodeSchema = z
  .object({
    slot: Uint64Schema.meta({ description: 'The slot to which this block corresponds.' }),
    block_root: RootSchema.meta({ description: 'The signing merkle root of the `BeaconBlock`.' }),
    parent_root: RootSchema.meta({
      description: 'The signing merkle root of the parent `BeaconBlock`.',
    }),
    justified_epoch: Uint64Schema,
    finalized_epoch: Uint64Schema,
    weight: Uint64Schema,
    validity: z.enum(['valid', 'invalid', 'optimistic']),
    execution_block_hash: z
      .unknown()
      .meta({ description: 'The `block_hash` from the `execution_payload` of the `BeaconBlock`' }),
    extra_data: ExtraDataSchema.exactOptional(),
  })
  .meta({ description: 'fork choice node attributes' })

export type Node = z.infer<typeof NodeSchema>

export const NodeV2Schema = z
  .object({
    slot: Uint64Schema.meta({ description: 'The slot of the beacon block.' }),
    block_root: RootSchema.meta({ description: 'The hash tree root of the beacon block.' }),
    payload_status: z
      .enum(['pending', 'empty', 'full'])
      .meta({
        description:
          "- `pending`: the parent of this block's `empty` and `full` nodes. This node remains after the payload is received.\n- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n",
      }),
    parent_root: RootSchema.meta({
      description:
        "The block root of the parent fork choice node. For Gloas `empty` and `full` nodes, this equals\n`block_root`, pointing to the same block's `pending` node. Otherwise, it is the beacon block's `parent_root`.\n",
    }),
    parent_payload_status: z
      .xor([z.null(), z.enum(['pending', 'empty', 'full'])])
      .meta({
        description:
          'The payload status of the parent fork choice node. Null if the parent is not retained in the fork choice tree.',
      }),
    justified_checkpoint: CheckpointSchema.meta({
      description: 'The justified checkpoint recorded for this fork choice node.',
    }),
    finalized_checkpoint: CheckpointSchema.meta({
      description: 'The finalized checkpoint recorded for this fork choice node.',
    }),
    weight: Uint64Schema.meta({
      description: 'The raw stored weight of this fork choice node in Gwei.',
    }),
    validity: z
      .enum(['valid', 'invalid', 'optimistic'])
      .meta({
        description: 'The execution validity of the chain ending at `execution_block_hash`.',
      }),
    execution_block_hash: z
      .unknown()
      .meta({
        description:
          "For `full` nodes, the block's execution payload hash. For Gloas `pending` and `empty` nodes,\nthe bid's `parent_block_hash`.\n",
      }),
    payload_attester_count: Uint64Schema.meta({
      description: 'Number of PTC positions with a recorded vote.',
    }),
    payload_availability_yes_count: Uint64Schema.meta({
      description: 'Number of PTC positions voting that the payload was received on time.',
    }),
    payload_data_availability_yes_count: Uint64Schema.meta({
      description: 'Number of PTC positions voting that the blob data is available.',
    }),
    extra_data: ExtraDataSchema,
  })
  .meta({ description: 'A fork choice node, identified by its block root and payload status.' })

export type NodeV2 = z.infer<typeof NodeV2Schema>

export const SyncCommitteeRewardsSchema = z
  .array(
    z
      .object({
        validator_index: Uint64Schema.meta({
          description: 'one entry for every validator participating in the sync committee',
          examples: ['0'],
        }),
        reward: z
          .string()
          .meta({
            description: 'sync committee reward in gwei for the validator',
            examples: ['2000'],
          }),
      })
      .meta({ description: 'Rewards info for a single sync committee member' }),
  )
  .meta({ description: 'Rewards info for sync committee members' })

export type SyncCommitteeRewards = z.infer<typeof SyncCommitteeRewardsSchema>

export const BlockRewardsSchema = z
  .object({
    proposer_index: Uint64Schema.meta({
      description: 'proposer of the block, the proposer index who receives these rewards',
      examples: ['123'],
    }),
    total: Uint64Schema.meta({
      description:
        'total block reward in gwei, equal to attestations + sync_aggregate + proposer_slashings + attester_slashings',
      examples: ['123'],
    }),
    attestations: Uint64Schema.meta({
      description: 'block reward component due to included attestations in gwei',
      examples: ['123'],
    }),
    sync_aggregate: Uint64Schema.meta({
      description: 'block reward component due to included sync_aggregate in gwei',
      examples: ['123'],
    }),
    proposer_slashings: Uint64Schema.meta({
      description: 'block reward component due to included proposer_slashings in gwei',
      examples: ['123'],
    }),
    attester_slashings: Uint64Schema.meta({
      description: 'block reward component due to included attester_slashings in gwei',
      examples: ['123'],
    }),
  })
  .meta({ description: 'Rewards info for a single block' })

export type BlockRewards = z.infer<typeof BlockRewardsSchema>

export const AttestationsRewardsSchema = z
  .object({
    ideal_rewards: z.array(
      z
        .object({
          effective_balance: Uint64Schema.meta({
            description: "validator's effective balance in gwei",
            examples: ['1000000000'],
          }),
          head: z
            .unknown()
            .meta({
              description: "Ideal attester's reward for head vote in gwei",
              examples: ['2500'],
            }),
          target: z
            .unknown()
            .meta({
              description: "Ideal attester's reward for target vote in gwei",
              examples: ['5000'],
            }),
          source: z
            .unknown()
            .meta({
              description: "Ideal attester's reward for source vote in gwei",
              examples: ['5000'],
            }),
          inclusion_delay: Uint64Schema.meta({
            description: "Ideal attester's inclusion_delay reward in gwei (phase0 only)",
            examples: ['5000'],
          }).exactOptional(),
          inactivity: z
            .unknown()
            .meta({
              description: "Ideal attester's inactivity penalty in gwei",
              examples: ['5000'],
            }),
        })
        .meta({ description: 'Ideal rewards info for a single attestation' }),
    ),
    total_rewards: z.array(
      z
        .object({
          validator_index: Uint64Schema.meta({
            description: 'one entry for every validator based on their attestations in the epoch',
            examples: ['0'],
          }),
          head: z
            .unknown()
            .meta({ description: "attester's reward for head vote in gwei", examples: ['2000'] }),
          target: z
            .unknown()
            .meta({ description: "attester's reward for target vote in gwei", examples: ['2000'] }),
          source: z
            .unknown()
            .meta({ description: "attester's reward for source vote in gwei", examples: ['4000'] }),
          inclusion_delay: Uint64Schema.meta({
            description: "attester's inclusion_delay reward in gwei (phase0 only)",
            examples: ['2000'],
          }).exactOptional(),
          inactivity: z
            .unknown()
            .meta({ description: "attester's inactivity penalty in gwei", examples: ['2000'] }),
        })
        .meta({ description: 'Rewards info for a single attestation' }),
    ),
  })
  .meta({ description: 'Rewards info for attestations' })

export type AttestationsRewards = z.infer<typeof AttestationsRewardsSchema>

export const StateIdParamsSchema = z.string()
export const BlockIdParamsSchema = z.string()
export const BlockRootParamsSchema = RootSchema
export const SkipRandaoVerificationParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.string().length(0),
)

export const EthConsensusVersionHeaderSchema = ConsensusVersionSchema
export const EthExecutionPayloadBlindedHeaderSchema = z.boolean()
export const EthExecutionPayloadValueHeaderSchema = EthConsensusBlockValueSchemaHeaderSchema
export const EthConsensusBlockValueHeaderSchema = z.string().meta({ examples: ['1'] })
export const EthExecutionPayloadIncludedHeaderSchema = z.boolean()

export const InvalidRequestResponse = {
  description: 'Invalid request syntax.',
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .number()
          .meta({
            description:
              'Either specific error code in case of invalid request or http status code',
            examples: [400],
          }),
        message: z.string().meta({ description: 'Message describing error' }),
        stacktraces: z
          .array(z.string())
          .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
          .exactOptional(),
      }),
    },
  },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .number()
          .meta({
            description:
              'Either specific error code in case of invalid request or http status code',
            examples: [404],
          }),
        message: z.string().meta({ description: 'Message describing error' }),
        stacktraces: z
          .array(z.string())
          .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
          .exactOptional(),
      }),
      example: { code: 404, message: 'Requested item not found' },
    },
  },
}
export const NotAcceptableResponse = {
  description: 'Accepted media type is not supported.',
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .number()
          .meta({
            description:
              'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
            examples: [406],
          }),
        message: z.string().meta({ description: 'Message describing error' }),
        stacktraces: z
          .array(z.string())
          .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
          .exactOptional(),
      }),
      example: { code: 406, message: 'Accepted media type not supported' },
    },
  },
}
export const UnsupportedMediaTypeResponse = {
  description: 'Supplied content-type is not supported.',
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .number()
          .meta({
            description:
              'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
            examples: [415],
          }),
        message: z.string().meta({ description: 'Message describing error' }),
        stacktraces: z
          .array(z.string())
          .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
          .exactOptional(),
      }),
      example: { code: 415, message: 'Cannot read the supplied content type.' },
    },
  },
}
export const InternalErrorResponse = {
  description: 'Beacon node internal error.',
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .number()
          .meta({
            description:
              'Either specific error code in case of invalid request or http status code',
            examples: [500],
          }),
        message: z.string().meta({ description: 'Message describing error' }),
        stacktraces: z
          .array(z.string())
          .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
          .exactOptional(),
      }),
      example: { code: 500, message: 'Internal server error' },
    },
  },
}
export const NotImplementedErrorResponse = {
  description: 'Endpoint not implemented.',
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .number()
          .meta({
            description:
              'Either specific error code in case of invalid request or http status code',
            examples: [501],
          }),
        message: z.string().meta({ description: 'Message describing error' }),
        stacktraces: z
          .array(z.string())
          .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
          .exactOptional(),
      }),
      example: { code: 501, message: 'Endpoint not implemented' },
    },
  },
}
export const CurrentlySyncingResponse = {
  description: 'Beacon node is currently syncing, try again later.',
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .number()
          .meta({
            description:
              'Either specific error code in case of invalid request or http status code',
            examples: [503],
          }),
        message: z.string().meta({ description: 'Message describing error' }),
        stacktraces: z
          .array(z.string())
          .meta({ description: 'Optional stacktraces, sent when node is in debug mode' })
          .exactOptional(),
      }),
      example: {
        code: 503,
        message: 'Beacon node is currently syncing and not serving request on that endpoint',
      },
    },
  },
}

export const getEthV1BeaconGenesisHandler = defineHandler({
  response: z.object({
    data: z.object({
      genesis_time: GenesisTimeSchema,
      genesis_validators_root: RootSchema,
      genesis_fork_version: ForkVersionSchema,
    }),
  }),
})

export const getEthV1BeaconStatesStateIdRootHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.object({
      root: RootSchema.meta({ description: 'HashTreeRoot of BeaconState object' }),
    }),
  }),
})

export const getEthV1BeaconStatesStateIdForkHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: ForkSchema,
  }),
})

export const getEthV1BeaconStatesStateIdFinalityCheckpointsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.object({
      previous_justified: CheckpointSchema,
      current_justified: CheckpointSchema,
      finalized: CheckpointSchema,
    }),
  }),
})

export const getEthV1BeaconStatesStateIdValidatorsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .max(64)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.union([ValidatorStatusSchema, z.enum(['active', 'pending', 'exited', 'withdrawal'])]),
          )
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(ValidatorResponseSchema),
  }),
})

export const postEthV1BeaconStatesStateIdValidatorsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  json: z.object({
    ids: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
      })
      .exactOptional(),
    statuses: z
      .array(z.xor([ValidatorStatusSchema, z.enum(['active', 'pending', 'exited', 'withdrawal'])]))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
      })
      .exactOptional(),
  }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(ValidatorResponseSchema),
  }),
})

export const getEthV1BeaconStatesStateIdValidatorsValidatorIdHandler = defineHandler({
  param: z.object({ state_id: z.string(), validator_id: z.string() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: ValidatorResponseSchema,
  }),
})

export const getEthV1BeaconStatesStateIdValidatorBalancesHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .max(64)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(ValidatorBalanceResponseSchema),
  }),
})

export const postEthV1BeaconStatesStateIdValidatorBalancesHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  json: z
    .array(
      z
        .string()
        .meta({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
    )
    .refine((val) => new Set(val).size === val.length),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(ValidatorBalanceResponseSchema),
  }),
})

export const postEthV1BeaconStatesStateIdValidatorIdentitiesHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  json: z
    .array(
      z
        .string()
        .meta({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
    )
    .refine((val) => new Set(val).size === val.length),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(ValidatorIdentityResponseSchema),
  }),
})

export const postEthV1BeaconStatesStateIdBuildersHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  json: z.object({
    ids: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
      })
      .exactOptional(),
    statuses: z
      .array(BuilderStatusSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
      })
      .exactOptional(),
  }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(BuilderResponseSchema),
  }),
})

export const getEthV1BeaconStatesStateIdCommitteesHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  query: z.object({
    epoch: Uint64Schema.exactOptional(),
    index: Uint64Schema.exactOptional(),
    slot: Uint64Schema.exactOptional(),
  }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(CommitteeSchema),
  }),
})

export const getEthV1BeaconStatesStateIdSyncCommitteesHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  query: z.object({ epoch: Uint64Schema.exactOptional() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: AltairSyncCommitteeSchema,
  }),
})

export const getEthV1BeaconStatesStateIdPtcHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  query: z.object({ slot: Uint64Schema.exactOptional() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.object({ slot: Uint64Schema, validators: GloasPayloadTimelinessCommitteeSchema }),
  }),
})

export const getEthV1BeaconStatesStateIdRandaoHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  query: z.object({ epoch: Uint64Schema.exactOptional() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.object({
      randao: RootSchema.meta({ description: 'RANDAO mix for requested epoch in state.' }),
    }),
  }),
})

export const getEthV1BeaconStatesStateIdPendingConsolidationsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([GloasPendingConsolidationsSchema, ElectraPendingConsolidationsSchema]),
  }),
})

export const getEthV1BeaconStatesStateIdPendingDepositsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
  }),
})

export const getEthV1BeaconStatesStateIdPendingPartialWithdrawalsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([GloasPendingPartialWithdrawalsSchema, ElectraPendingPartialWithdrawalsSchema]),
  }),
})

export const getEthV1BeaconStatesStateIdProposerLookaheadHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(Uint64Schema).length(64),
  }),
})

export const getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: GloasBuilderPendingWithdrawalsSchema,
  }),
})

export const getEthV1BeaconStatesStateIdBuilderPendingPaymentsHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: GloasBuilderPendingPaymentsSchema,
  }),
})

export const getEthV1BeaconHeadersHandler = defineHandler({
  query: z.object({ slot: Uint64Schema.exactOptional(), parent_root: RootSchema.exactOptional() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.array(
      z.object({
        root: RootSchema,
        canonical: z.boolean(),
        header: Phase0SignedBeaconBlockHeaderSchema,
      }),
    ),
  }),
})

export const getEthV1BeaconHeadersBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.object({
      root: RootSchema,
      canonical: z.boolean(),
      header: Phase0SignedBeaconBlockHeaderSchema,
    }),
  }),
})

export const postEthV2BeaconBlindedBlocksHandler = defineHandler({
  query: z.object({ broadcast_validation: BroadcastValidationSchema.exactOptional() }),
  header: z.object({
    'eth-consensus-version': z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'])
      .meta({ examples: ['fulu'] }),
  }),
  json: z.union([
    ElectraSignedBlindedBeaconBlockSchema,
    DenebSignedBlindedBeaconBlockSchema,
    CapellaSignedBlindedBeaconBlockSchema,
    BellatrixSignedBlindedBeaconBlockSchema,
    AltairSignedBeaconBlockSchema,
    Phase0SignedBeaconBlockSchema,
  ]),
})

export const postEthV2BeaconBlocksHandler = defineHandler({
  query: z.object({ broadcast_validation: BroadcastValidationSchema.exactOptional() }),
  header: z.object({
    'eth-consensus-version': ConsensusVersionSchema,
    'eth-builder-url': z
      .url()
      .meta({ examples: ['https://builder.example.com'] })
      .exactOptional(),
  }),
  json: z.union([
    GloasSignedBeaconBlockSchema,
    FuluSignedBlockContentsSchema,
    ElectraSignedBlockContentsSchema,
    DenebSignedBlockContentsSchema,
    CapellaSignedBeaconBlockSchema,
    BellatrixSignedBeaconBlockSchema,
    AltairSignedBeaconBlockSchema,
    Phase0SignedBeaconBlockSchema,
  ]),
})

export const postEthV1BeaconExecutionPayloadBidsHandler = defineHandler({
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: GloasSignedExecutionPayloadBidSchema,
})

export const postEthV1BeaconExecutionPayloadEnvelopesHandler = defineHandler({
  query: z.object({ broadcast_validation: BroadcastValidationSchema.exactOptional() }),
  header: z.object({
    'eth-consensus-version': ConsensusVersionSchema,
    'eth-blob-data-included': z.stringbool(),
  }),
  json: z.union([
    GloasSignedExecutionPayloadEnvelopeContentsSchema,
    GloasSignedExecutionPayloadEnvelopeSchema,
  ]),
})

export const getEthV1BeaconExecutionPayloadEnvelopesBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  response: z.object({
    version: z.literal('gloas').meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: GloasSignedExecutionPayloadEnvelopeSchema,
  }),
})

export const getEthV1BeaconProposerPreferencesHandler = defineHandler({
  query: z.object({
    slot: Uint64Schema.exactOptional(),
    dependent_root: RootSchema.exactOptional(),
  }),
  response: z.object({
    version: z.literal('gloas').meta({ examples: ['gloas'] }),
    data: z.array(GloasSignedProposerPreferencesSchema),
  }),
})

export const getEthV2BeaconBlocksBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
      .meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([
      GloasSignedBeaconBlockSchema,
      ElectraSignedBeaconBlockSchema,
      DenebSignedBeaconBlockSchema,
      CapellaSignedBeaconBlockSchema,
      BellatrixSignedBeaconBlockSchema,
      AltairSignedBeaconBlockSchema,
      Phase0SignedBeaconBlockSchema,
    ]),
  }),
})

export const getEthV1BeaconBlocksBlockIdRootHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.object({
      root: RootSchema.meta({
        description: 'HashTreeRoot of BeaconBlock/BeaconBlockHeader object',
      }),
    }),
  }),
})

export const getEthV2BeaconBlocksBlockIdAttestationsHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
      .meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([
      z.array(GloasAttestationSchema),
      z.array(ElectraAttestationSchema),
      z.array(Phase0AttestationSchema),
    ]),
  }),
})

export const getEthV1BeaconBlobsBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  query: z.object({
    versioned_hashes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(VersionedHashSchema).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: BlobsSchema,
  }),
})

export const getEthV1DebugBeaconDataColumnSidecarsBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  query: z.object({
    indices: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(Uint64Schema).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: z.object({
    version: z.enum(['fulu', 'gloas']).meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([GloasDataColumnSidecarsSchema, FuluDataColumnSidecarsSchema]),
  }),
})

export const postEthV1BeaconRewardsSyncCommitteeBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  json: z
    .array(
      z
        .string()
        .meta({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
    )
    .refine((val) => new Set(val).size === val.length),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: SyncCommitteeRewardsSchema,
  }),
})

export const getEthV1BeaconRewardsBlocksBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: BlockRewardsSchema,
  }),
})

export const postEthV1BeaconRewardsAttestationsEpochHandler = defineHandler({
  param: z.object({ epoch: Uint64Schema }),
  json: z
    .array(
      z
        .string()
        .meta({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
    )
    .refine((val) => new Set(val).size === val.length),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: AttestationsRewardsSchema,
  }),
})

export const getEthV1BeaconBlindedBlocksBlockIdHandler = defineHandler({
  param: z.object({ block_id: z.string() }),
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'])
      .meta({ examples: ['fulu'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([
      ElectraSignedBlindedBeaconBlockSchema,
      DenebSignedBlindedBeaconBlockSchema,
      CapellaSignedBlindedBeaconBlockSchema,
      BellatrixSignedBlindedBeaconBlockSchema,
      AltairSignedBeaconBlockSchema,
      Phase0SignedBeaconBlockSchema,
    ]),
  }),
})

export const getEthV1BeaconLightClientBootstrapBlockRootHandler = defineHandler({
  param: z.object({ block_root: RootSchema }),
  response: z.object({
    version: ConsensusVersionSchema,
    data: z.union([
      GloasLightClientBootstrapSchema,
      ElectraLightClientBootstrapSchema,
      DenebLightClientBootstrapSchema,
      CapellaLightClientBootstrapSchema,
      AltairLightClientBootstrapSchema,
    ]),
  }),
})

export const getEthV1BeaconLightClientUpdatesHandler = defineHandler({
  query: z.object({ start_period: Uint64Schema, count: Uint64Schema }),
  response: z.array(
    z.object({
      version: ConsensusVersionSchema,
      data: z.union([
        GloasLightClientUpdateSchema,
        ElectraLightClientUpdateSchema,
        DenebLightClientUpdateSchema,
        CapellaLightClientUpdateSchema,
        AltairLightClientUpdateSchema,
      ]),
    }),
  ),
})

export const getEthV1BeaconLightClientFinalityUpdateHandler = defineHandler({
  response: z.object({
    version: ConsensusVersionSchema,
    data: z.union([
      GloasLightClientFinalityUpdateSchema,
      ElectraLightClientFinalityUpdateSchema,
      DenebLightClientFinalityUpdateSchema,
      CapellaLightClientFinalityUpdateSchema,
      AltairLightClientFinalityUpdateSchema,
    ]),
  }),
})

export const getEthV1BeaconLightClientOptimisticUpdateHandler = defineHandler({
  response: z.object({
    version: ConsensusVersionSchema,
    data: z.union([
      GloasLightClientOptimisticUpdateSchema,
      ElectraLightClientOptimisticUpdateSchema,
      DenebLightClientOptimisticUpdateSchema,
      CapellaLightClientOptimisticUpdateSchema,
      AltairLightClientOptimisticUpdateSchema,
    ]),
  }),
})

export const getEthV2BeaconPoolAttestationsHandler = defineHandler({
  query: z.object({
    slot: Uint64Schema.exactOptional(),
    committee_index: Uint64Schema.exactOptional(),
  }),
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
      .meta({ examples: ['gloas'] }),
    data: z.union([
      z.array(GloasAttestationSchema),
      z.array(ElectraAttestationSchema),
      z.array(Phase0AttestationSchema),
    ]),
  }),
})

export const postEthV2BeaconPoolAttestationsHandler = defineHandler({
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: z.xor([z.array(ElectraSingleAttestationSchema), z.array(Phase0AttestationSchema)]),
})

export const getEthV1BeaconPoolPayloadAttestationsHandler = defineHandler({
  query: z.object({ slot: Uint64Schema.exactOptional() }),
  response: z.object({
    version: z.literal('gloas').meta({ examples: ['gloas'] }),
    data: z.array(GloasPayloadAttestationSchema),
  }),
})

export const postEthV1BeaconPoolPayloadAttestationsHandler = defineHandler({
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: z.array(GloasPayloadAttestationMessageSchema),
})

export const getEthV2BeaconPoolAttesterSlashingsHandler = defineHandler({
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
      .meta({ examples: ['gloas'] }),
    data: z.union([
      z.array(GloasAttesterSlashingSchema),
      z.array(ElectraAttesterSlashingSchema),
      z.array(Phase0AttesterSlashingSchema),
    ]),
  }),
})

export const postEthV2BeaconPoolAttesterSlashingsHandler = defineHandler({
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: z.union([
    GloasAttesterSlashingSchema,
    ElectraAttesterSlashingSchema,
    Phase0AttesterSlashingSchema,
  ]),
})

export const getEthV1BeaconPoolProposerSlashingsHandler = defineHandler({
  response: z.object({ data: z.array(Phase0ProposerSlashingSchema) }),
})

export const postEthV1BeaconPoolProposerSlashingsHandler = defineHandler({
  json: Phase0ProposerSlashingSchema,
})

export const postEthV1BeaconPoolSyncCommitteesHandler = defineHandler({
  json: z.array(AltairSyncCommitteeSignatureSchema),
})

export const getEthV1BeaconPoolVoluntaryExitsHandler = defineHandler({
  response: z.object({ data: z.array(Phase0SignedVoluntaryExitSchema) }),
})

export const postEthV1BeaconPoolVoluntaryExitsHandler = defineHandler({
  json: Phase0SignedVoluntaryExitSchema,
})

export const getEthV1BeaconPoolBlsToExecutionChangesHandler = defineHandler({
  response: z.object({ data: z.array(CapellaSignedBLSToExecutionChangeSchema) }),
})

export const postEthV1BeaconPoolBlsToExecutionChangesHandler = defineHandler({
  json: z.array(CapellaSignedBLSToExecutionChangeSchema),
})

export const getEthV2DebugBeaconStatesStateIdHandler = defineHandler({
  param: z.object({ state_id: z.string() }),
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
      .meta({ examples: ['gloas'] }),
    execution_optimistic: ExecutionOptimisticSchema,
    finalized: FinalizedSchema,
    data: z.union([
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
})

export const getEthV2DebugBeaconHeadsHandler = defineHandler({
  response: z.object({
    data: z.array(
      z.object({
        root: RootSchema,
        slot: Uint64Schema,
        execution_optimistic: ExecutionOptimisticSchema,
        payload_status: z
          .enum(['empty', 'full'])
          .meta({
            description:
              '- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n',
          })
          .exactOptional(),
      }),
    ),
  }),
})

export const getEthV1DebugForkChoiceHandler = defineHandler({
  response: z
    .object({
      justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      fork_choice_nodes: z.array(NodeSchema).min(1).meta({ description: 'Fork choice nodes' }),
      extra_data: ExtraDataSchema.exactOptional(),
    })
    .meta({ description: 'Debugging context of fork choice' }),
})

export const getEthV2DebugForkChoiceHandler = defineHandler({
  response: z.object({
    data: z.object({
      justified_checkpoint: CheckpointSchema,
      finalized_checkpoint: CheckpointSchema,
      fork_choice_nodes: z.array(NodeV2Schema).min(1),
      extra_data: ExtraDataSchema,
    }),
  }),
})

export const getEthV1NodeIdentityHandler = defineHandler({
  response: z.object({ data: NetworkIdentitySchema }),
})

export const getEthV1NodePeersHandler = defineHandler({
  query: z.object({
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PeerConnectionStateSchema).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    direction: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PeerConnectionDirectionSchema).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(PeerSchema),
    meta: z.object({
      count: z.number().meta({ description: 'Total number of items', examples: [1] }),
    }),
  }),
})

export const getEthV1NodePeersPeerIdHandler = defineHandler({
  param: z.object({ peer_id: PeerIdSchema }),
  response: z.object({ data: PeerSchema }),
})

export const getEthV1NodePeerCountHandler = defineHandler({
  response: z.object({
    data: z.object({
      disconnected: Uint64Schema.meta({ examples: ['12'] }),
      connecting: Uint64Schema.meta({ examples: ['34'] }),
      connected: Uint64Schema.meta({ examples: ['56'] }),
      disconnecting: Uint64Schema.meta({ examples: ['5'] }),
    }),
  }),
})

export const getEthV1NodeVersionHandler = defineHandler({
  response: z.object({ data: z.object({ version: VersionSchema }) }),
})

export const getEthV2NodeVersionHandler = defineHandler({
  response: z.object({
    data: z.object({
      beacon_node: ClientVersionV1Schema,
      execution_client: ClientVersionV1Schema.exactOptional(),
    }),
  }),
})

export const getEthV1NodeSyncingHandler = defineHandler({
  response: z.object({
    data: z.object({
      head_slot: Uint64Schema.meta({ description: 'Head slot node is trying to reach' }),
      sync_distance: Uint64Schema.meta({
        description: 'How many slots node needs to process to reach head. 0 if synced.',
      }),
      is_syncing: z
        .boolean()
        .meta({ description: 'Set to true if the node is syncing, false if the node is synced.' }),
      is_optimistic: z
        .boolean()
        .meta({ description: 'Set to true if the node is optimistically tracking head.' }),
      el_offline: z
        .boolean()
        .meta({ description: 'Set to true if the execution client is offline.' }),
    }),
  }),
})

export const getEthV1NodeHealthHandler = defineHandler({
  query: z.object({
    syncing_status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(100).max(599),
      )
      .exactOptional(),
  }),
})

export const getEthV1ConfigForkScheduleHandler = defineHandler({
  response: z.object({ data: z.array(ForkSchema) }),
})

export const getEthV1ConfigSpecHandler = defineHandler({
  response: z.object({
    data: z.object({}).meta({
      description:
        'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
      examples: [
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
})

export const getEthV1ConfigDepositContractHandler = defineHandler({
  response: z.object({
    data: z.object({
      chain_id: Uint64Schema.meta({
        description: 'Id of Eth1 chain on which contract is deployed.',
        examples: ['1'],
      }),
      address: ExecutionAddressSchema.meta({
        description: 'Hex encoded deposit contract address with 0x prefix',
        examples: ['0x00000000219ab540356cBB839Cbe05303d7705Fa'],
      }),
    }),
  }),
})

export const postEthV1ValidatorDutiesAttesterEpochHandler = defineHandler({
  param: z.object({ epoch: Uint64Schema }),
  json: z.array(Uint64Schema).min(1),
  response: z.object({
    dependent_root: DependentRootSchema,
    execution_optimistic: ExecutionOptimisticSchema,
    data: z.array(AttesterDutySchema),
  }),
})

export const getEthV1ValidatorDutiesProposerEpochHandler = defineHandler({
  param: z.object({ epoch: Uint64Schema }),
  response: z.object({
    dependent_root: DependentRootSchema,
    execution_optimistic: ExecutionOptimisticSchema,
    data: z.array(ProposerDutySchema),
  }),
})

export const getEthV2ValidatorDutiesProposerEpochHandler = defineHandler({
  param: z.object({ epoch: Uint64Schema }),
  response: z.object({
    dependent_root: DependentRootSchema,
    execution_optimistic: ExecutionOptimisticSchema,
    data: z.array(ProposerDutySchema),
  }),
})

export const postEthV1ValidatorDutiesSyncEpochHandler = defineHandler({
  param: z.object({ epoch: Uint64Schema }),
  json: z.array(Uint64Schema).min(1),
  response: z.object({
    execution_optimistic: ExecutionOptimisticSchema,
    data: z.array(AltairSyncDutySchema),
  }),
})

export const postEthV1ValidatorDutiesPtcEpochHandler = defineHandler({
  param: z.object({ epoch: Uint64Schema }),
  json: z
    .array(Uint64Schema)
    .min(1)
    .refine((val) => new Set(val).size === val.length),
  response: z.object({
    dependent_root: DependentRootSchema,
    execution_optimistic: ExecutionOptimisticSchema,
    data: z.array(PtcDutySchema),
  }),
})

export const getEthV3ValidatorBlocksSlotHandler = defineHandler({
  param: z.object({ slot: Uint64Schema }),
  query: z.object({
    randao_reveal: SignatureSchema,
    graffiti: GraffitiSchema.exactOptional(),
    skip_randao_verification: z.string().length(0).exactOptional(),
    builder_boost_factor: Uint64Schema.exactOptional(),
  }),
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'])
      .meta({ examples: ['fulu'] }),
    execution_payload_blinded: z.boolean().meta({ examples: [false] }),
    execution_payload_value: z.string().meta({ examples: ['12345'] }),
    consensus_block_value: z.string().meta({ examples: ['12345'] }),
    data: z.union([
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
})

export const postEthV4ValidatorBlocksSlotHandler = defineHandler({
  param: z.object({ slot: Uint64Schema }),
  query: z.object({
    randao_reveal: SignatureSchema,
    graffiti: GraffitiSchema.exactOptional(),
    skip_randao_verification: z.string().length(0).exactOptional(),
    include_payload: z.stringbool(),
  }),
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: GloasBuilderConfigSchema,
  response: z.object({
    version: z.literal('gloas').meta({ examples: ['gloas'] }),
    consensus_block_value: z
      .string()
      .meta({ description: 'Consensus rewards for this block in Wei', examples: ['12345'] }),
    execution_payload_value: z
      .string()
      .meta({
        description:
          'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
        examples: ['12345'],
      }),
    execution_payload_included: z
      .boolean()
      .meta({
        description:
          'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
        examples: [false],
      }),
    data: z.union([GloasBeaconBlockSchema, GloasBlockContentsSchema]),
  }),
})

export const getEthV1ValidatorAttestationDataHandler = defineHandler({
  query: z.object({ slot: Uint64Schema, committee_index: Uint64Schema.exactOptional() }),
  response: z.object({ data: Phase0AttestationDataSchema }),
})

export const getEthV1ValidatorPayloadAttestationDataHandler = defineHandler({
  query: z.object({ slot: Uint64Schema }),
  response: z.object({
    version: z.literal('gloas').meta({ examples: ['gloas'] }),
    data: GloasPayloadAttestationDataSchema,
  }),
})

export const getEthV2ValidatorAggregateAttestationHandler = defineHandler({
  query: z.object({
    attestation_data_root: RootSchema,
    slot: Uint64Schema,
    committee_index: Uint64Schema,
  }),
  response: z.object({
    version: z
      .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
      .meta({ examples: ['gloas'] }),
    data: z.union([GloasAttestationSchema, ElectraAttestationSchema, Phase0AttestationSchema]),
  }),
})

export const postEthV2ValidatorAggregateAndProofsHandler = defineHandler({
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: z.union([
    z.array(GloasSignedAggregateAndProofSchema),
    z.array(ElectraSignedAggregateAndProofSchema),
    z.array(Phase0SignedAggregateAndProofSchema),
  ]),
})

export const postEthV1ValidatorBeaconCommitteeSubscriptionsHandler = defineHandler({
  json: z.array(
    z.object({
      validator_index: Uint64Schema,
      committee_index: Uint64Schema,
      committees_at_slot: Uint64Schema.meta({
        description: 'Number of committees at the returned slot',
      }),
      slot: Uint64Schema.meta({
        description: 'Should be slot at which validator is assigned to attest',
      }),
      is_aggregator: z
        .boolean()
        .meta({
          description:
            'Signals to BN that a validator on the VC has been chosen for aggregator role.',
        }),
    }),
  ),
})

export const postEthV1ValidatorSyncCommitteeSubscriptionsHandler = defineHandler({
  json: z.array(AltairSyncCommitteeSubscriptionSchema),
})

export const postEthV1ValidatorBeaconCommitteeSelectionsHandler = defineHandler({
  json: z.array(BeaconCommitteeSelectionSchema),
  response: z.object({ data: z.array(BeaconCommitteeSelectionSchema) }),
})

export const getEthV1ValidatorSyncCommitteeContributionHandler = defineHandler({
  query: z.object({
    slot: Uint64Schema,
    subcommittee_index: Uint64Schema,
    beacon_block_root: RootSchema,
  }),
  response: z.object({ data: AltairSyncCommitteeContributionSchema }),
})

export const postEthV1ValidatorSyncCommitteeSelectionsHandler = defineHandler({
  json: z.array(SyncCommitteeSelectionSchema),
  response: z.object({ data: z.array(SyncCommitteeSelectionSchema) }),
})

export const postEthV1ValidatorContributionAndProofsHandler = defineHandler({
  json: z.array(AltairSignedContributionAndProofSchema),
})

export const postEthV1ValidatorPrepareBeaconProposerHandler = defineHandler({
  json: z.array(z.object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })),
})

export const postEthV1ValidatorRegisterValidatorHandler = defineHandler({
  json: z.array(SignedValidatorRegistrationSchema),
})

export const postEthV1ValidatorProposerPreferencesHandler = defineHandler({
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: z.array(GloasSignedProposerPreferencesSchema),
})

export const postEthV1ValidatorBuilderPreferencesHandler = defineHandler({
  header: z.object({ 'eth-consensus-version': ConsensusVersionSchema }),
  json: z.array(GloasBuilderPreferencesEntrySchema).max(4096),
})

export const postEthV1ValidatorLivenessEpochHandler = defineHandler({
  param: z.object({ epoch: Uint64Schema }),
  json: z.array(Uint64Schema).min(1),
  response: z.object({ data: z.array(z.object({ index: Uint64Schema, is_live: z.boolean() })) }),
})

export const getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootHandler = defineHandler({
  param: z.object({ slot: Uint64Schema, beacon_block_root: RootSchema }),
  response: z.object({
    version: z.literal('gloas').meta({ examples: ['gloas'] }),
    data: GloasExecutionPayloadEnvelopeSchema,
  }),
})

export const getEthV1EventsHandler = defineHandler({
  query: z.object({
    topics: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .refine((val) => new Set(val).size === val.length),
    ),
  }),
})
