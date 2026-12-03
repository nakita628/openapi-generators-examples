import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BroadcastValidationSchema,
  ValidatorStatusSchema,
  BuilderStatusSchema,
  BeaconCommitteeSelectionSchema,
  SyncCommitteeSelectionSchema,
  Uint64Schema,
  PeerIdSchema,
  PeerConnectionStateSchema,
  PeerConnectionDirectionSchema,
  RootSchema,
  GraffitiSchema,
  SignatureSchema,
  Phase0SignedBeaconBlockSchema,
  Phase0AttesterSlashingSchema,
  Phase0ProposerSlashingSchema,
  Phase0SignedVoluntaryExitSchema,
  Phase0SignedAggregateAndProofSchema,
  Phase0AttestationSchema,
  AltairSignedBeaconBlockSchema,
  AltairSyncCommitteeSignatureSchema,
  AltairSyncCommitteeSubscriptionSchema,
  AltairSignedContributionAndProofSchema,
  ExecutionAddressSchema,
  BellatrixSignedBeaconBlockSchema,
  BellatrixSignedBlindedBeaconBlockSchema,
  ConsensusVersionSchema,
  SignedValidatorRegistrationSchema,
  CapellaSignedBeaconBlockSchema,
  CapellaSignedBlindedBeaconBlockSchema,
  CapellaSignedBLSToExecutionChangeSchema,
  DenebSignedBlockContentsSchema,
  DenebSignedBlindedBeaconBlockSchema,
  VersionedHashSchema,
  ElectraSignedBlockContentsSchema,
  ElectraSignedBlindedBeaconBlockSchema,
  ElectraSingleAttestationSchema,
  ElectraAttesterSlashingSchema,
  ElectraSignedAggregateAndProofSchema,
  GloasSignedBeaconBlockSchema,
  GloasSignedExecutionPayloadBidSchema,
  GloasSignedExecutionPayloadEnvelopeSchema,
  GloasSignedExecutionPayloadEnvelopeContentsSchema,
  GloasPayloadAttestationMessageSchema,
  GloasAttesterSlashingSchema,
  GloasSignedAggregateAndProofSchema,
  GloasSignedProposerPreferencesSchema,
  FuluSignedBlockContentsSchema,
  GloasBuilderConfigSchema,
  GloasBuilderPreferencesEntrySchema,
} from '../components'

export const ethHandler = new Hono()
  .get('/eth/v1/beacon/genesis', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v1/beacon/states/:state_id/root',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/fork',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/finality_checkpoints',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator(
      'query',
      z.object({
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
                z.union([
                  ValidatorStatusSchema,
                  z.enum(['active', 'pending', 'exited', 'withdrawal']),
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator(
      'json',
      z.object({
        ids: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
          })
          .exactOptional(),
        statuses: z
          .array(
            z.xor([ValidatorStatusSchema, z.enum(['active', 'pending', 'exited', 'withdrawal'])]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators/:validator_id',
    sValidator('param', z.object({ state_id: z.string(), validator_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator(
      'json',
      z
        .array(
          z
            .string()
            .meta({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
        )
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_identities',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator(
      'json',
      z
        .array(
          z
            .string()
            .meta({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
        )
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/builders',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/committees',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator(
      'query',
      z.object({
        epoch: Uint64Schema.exactOptional(),
        index: Uint64Schema.exactOptional(),
        slot: Uint64Schema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/sync_committees',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator('query', z.object({ epoch: Uint64Schema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/ptc',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator('query', z.object({ slot: Uint64Schema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/randao',
    sValidator('param', z.object({ state_id: z.string() })),
    sValidator('query', z.object({ epoch: Uint64Schema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_consolidations',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_deposits',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_partial_withdrawals',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/proposer_lookahead',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_withdrawals',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_payments',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers',
    sValidator(
      'query',
      z.object({ slot: Uint64Schema.exactOptional(), parent_root: RootSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blinded_blocks',
    sValidator(
      'query',
      z.object({ broadcast_validation: BroadcastValidationSchema.exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'eth-consensus-version': z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'])
          .meta({ examples: ['fulu'] }),
      }),
    ),
    sValidator(
      'json',
      z.union([
        ElectraSignedBlindedBeaconBlockSchema,
        DenebSignedBlindedBeaconBlockSchema,
        CapellaSignedBlindedBeaconBlockSchema,
        BellatrixSignedBlindedBeaconBlockSchema,
        AltairSignedBeaconBlockSchema,
        Phase0SignedBeaconBlockSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blocks',
    sValidator(
      'query',
      z.object({ broadcast_validation: BroadcastValidationSchema.exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'eth-consensus-version': ConsensusVersionSchema,
        'eth-builder-url': z
          .url()
          .meta({ examples: ['https://builder.example.com'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.union([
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_bids',
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', GloasSignedExecutionPayloadBidSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_envelopes',
    sValidator(
      'query',
      z.object({ broadcast_validation: BroadcastValidationSchema.exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'eth-consensus-version': ConsensusVersionSchema,
        'eth-blob-data-included': z.stringbool(),
      }),
    ),
    sValidator(
      'json',
      z.union([
        GloasSignedExecutionPayloadEnvelopeContentsSchema,
        GloasSignedExecutionPayloadEnvelopeSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/execution_payload_envelopes/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/proposer_preferences',
    sValidator(
      'query',
      z.object({ slot: Uint64Schema.exactOptional(), dependent_root: RootSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blocks/:block_id/root',
    sValidator('param', z.object({ block_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id/attestations',
    sValidator('param', z.object({ block_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blobs/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    sValidator(
      'query',
      z.object({
        versioned_hashes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VersionedHashSchema).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/debug/beacon/data_column_sidecars/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    sValidator(
      'query',
      z.object({
        indices: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(Uint64Schema).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/sync_committee/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    sValidator(
      'json',
      z
        .array(
          z
            .string()
            .meta({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
        )
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/rewards/blocks/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/attestations/:epoch',
    sValidator('param', z.object({ epoch: Uint64Schema })),
    sValidator(
      'json',
      z
        .array(
          z
            .string()
            .meta({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
        )
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blinded_blocks/:block_id',
    sValidator('param', z.object({ block_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/bootstrap/:block_root',
    sValidator('param', z.object({ block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/updates',
    sValidator('query', z.object({ start_period: Uint64Schema, count: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/light_client/finality_update', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/beacon/light_client/optimistic_update', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v2/beacon/pool/attestations',
    sValidator(
      'query',
      z.object({
        slot: Uint64Schema.exactOptional(),
        committee_index: Uint64Schema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/pool/attestations',
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      z.xor([z.array(ElectraSingleAttestationSchema), z.array(Phase0AttestationSchema)]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator('query', z.object({ slot: Uint64Schema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', z.array(GloasPayloadAttestationMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v2/beacon/pool/attester_slashings', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v2/beacon/pool/attester_slashings',
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      z.union([
        GloasAttesterSlashingSchema,
        ElectraAttesterSlashingSchema,
        Phase0AttesterSlashingSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/proposer_slashings', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/proposer_slashings',
    sValidator('json', Phase0ProposerSlashingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/sync_committees',
    sValidator('json', z.array(AltairSyncCommitteeSignatureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/voluntary_exits', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/voluntary_exits',
    sValidator('json', Phase0SignedVoluntaryExitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/bls_to_execution_changes', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/bls_to_execution_changes',
    sValidator('json', z.array(CapellaSignedBLSToExecutionChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/beacon/states/:state_id',
    sValidator('param', z.object({ state_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v2/debug/beacon/heads', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/debug/fork_choice', (c) => { throw new Error('Not implemented') })
  .get('/eth/v2/debug/fork_choice', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/node/identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v1/node/peers',
    sValidator(
      'query',
      z.object({
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PeerConnectionStateSchema).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        direction: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(PeerConnectionDirectionSchema)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peers/:peer_id',
    sValidator('param', z.object({ peer_id: PeerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/node/peer_count', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/node/version', (c) => { throw new Error('Not implemented') })
  .get('/eth/v2/node/version', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/node/syncing', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v1/node/health',
    sValidator(
      'query',
      z.object({
        syncing_status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(100).max(599),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/config/fork_schedule', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/spec', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/deposit_contract', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/validator/duties/attester/:epoch',
    sValidator('param', z.object({ epoch: Uint64Schema })),
    sValidator('json', z.array(Uint64Schema).min(1)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/duties/proposer/:epoch',
    sValidator('param', z.object({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/duties/proposer/:epoch',
    sValidator('param', z.object({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/sync/:epoch',
    sValidator('param', z.object({ epoch: Uint64Schema })),
    sValidator('json', z.array(Uint64Schema).min(1)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/ptc/:epoch',
    sValidator('param', z.object({ epoch: Uint64Schema })),
    sValidator(
      'json',
      z
        .array(Uint64Schema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v3/validator/blocks/:slot',
    sValidator('param', z.object({ slot: Uint64Schema })),
    sValidator(
      'query',
      z.object({
        randao_reveal: SignatureSchema,
        graffiti: GraffitiSchema.exactOptional(),
        skip_randao_verification: z.string().length(0).exactOptional(),
        builder_boost_factor: Uint64Schema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v4/validator/blocks/:slot',
    sValidator('param', z.object({ slot: Uint64Schema })),
    sValidator(
      'query',
      z.object({
        randao_reveal: SignatureSchema,
        graffiti: GraffitiSchema.exactOptional(),
        skip_randao_verification: z.string().length(0).exactOptional(),
        include_payload: z.stringbool(),
      }),
    ),
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', GloasBuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/attestation_data',
    sValidator(
      'query',
      z.object({ slot: Uint64Schema, committee_index: Uint64Schema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/payload_attestation_data',
    sValidator('query', z.object({ slot: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/aggregate_attestation',
    sValidator(
      'query',
      z.object({
        attestation_data_root: RootSchema,
        slot: Uint64Schema,
        committee_index: Uint64Schema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/validator/aggregate_and_proofs',
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      z.union([
        z.array(GloasSignedAggregateAndProofSchema),
        z.array(ElectraSignedAggregateAndProofSchema),
        z.array(Phase0SignedAggregateAndProofSchema),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_subscriptions',
    sValidator(
      'json',
      z.array(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_subscriptions',
    sValidator('json', z.array(AltairSyncCommitteeSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_selections',
    sValidator('json', z.array(BeaconCommitteeSelectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/sync_committee_contribution',
    sValidator(
      'query',
      z.object({
        slot: Uint64Schema,
        subcommittee_index: Uint64Schema,
        beacon_block_root: RootSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_selections',
    sValidator('json', z.array(SyncCommitteeSelectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/contribution_and_proofs',
    sValidator('json', z.array(AltairSignedContributionAndProofSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/prepare_beacon_proposer',
    sValidator(
      'json',
      z.array(z.object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/register_validator',
    sValidator('json', z.array(SignedValidatorRegistrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/proposer_preferences',
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', z.array(GloasSignedProposerPreferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/builder_preferences',
    sValidator('header', z.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', z.array(GloasBuilderPreferencesEntrySchema).max(4096)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/liveness/:epoch',
    sValidator('param', z.object({ epoch: Uint64Schema })),
    sValidator('json', z.array(Uint64Schema).min(1)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    sValidator('param', z.object({ slot: Uint64Schema, beacon_block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/events',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
