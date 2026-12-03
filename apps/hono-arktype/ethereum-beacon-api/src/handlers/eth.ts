import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/fork',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/finality_checkpoints',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', type({ state_id: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', type({ state_id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators/:validator_id',
    sValidator('param', type({ state_id: 'string', validator_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', type({ state_id: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', type({ state_id: 'string' })),
    sValidator(
      'json',
      type(
        type('string').describe(
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_identities',
    sValidator('param', type({ state_id: 'string' })),
    sValidator(
      'json',
      type(
        type('string').describe(
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/builders',
    sValidator('param', type({ state_id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/committees',
    sValidator('param', type({ state_id: 'string' })),
    sValidator(
      'query',
      type({ 'epoch?': Uint64Schema, 'index?': Uint64Schema, 'slot?': Uint64Schema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/sync_committees',
    sValidator('param', type({ state_id: 'string' })),
    sValidator('query', type({ 'epoch?': Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/ptc',
    sValidator('param', type({ state_id: 'string' })),
    sValidator('query', type({ 'slot?': Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/randao',
    sValidator('param', type({ state_id: 'string' })),
    sValidator('query', type({ 'epoch?': Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_consolidations',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_deposits',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_partial_withdrawals',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/proposer_lookahead',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_withdrawals',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_payments',
    sValidator('param', type({ state_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers',
    sValidator('query', type({ 'slot?': Uint64Schema, 'parent_root?': RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blinded_blocks',
    sValidator('query', type({ 'broadcast_validation?': BroadcastValidationSchema })),
    sValidator(
      'header',
      type({
        'eth-consensus-version':
          "'phase0' | 'altair' | 'bellatrix' | 'capella' | 'deneb' | 'electra' | 'fulu'",
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(ElectraSignedBlindedBeaconBlockSchema).or(DenebSignedBlindedBeaconBlockSchema),
            ).or(CapellaSignedBlindedBeaconBlockSchema),
          ).or(BellatrixSignedBlindedBeaconBlockSchema),
        ).or(AltairSignedBeaconBlockSchema),
      ).or(Phase0SignedBeaconBlockSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blocks',
    sValidator('query', type({ 'broadcast_validation?': BroadcastValidationSchema })),
    sValidator(
      'header',
      type({ 'eth-consensus-version': ConsensusVersionSchema, 'eth-builder-url?': 'string.url' }),
    ),
    sValidator(
      'json',
      type(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_bids',
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', GloasSignedExecutionPayloadBidSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_envelopes',
    sValidator('query', type({ 'broadcast_validation?': BroadcastValidationSchema })),
    sValidator(
      'header',
      type({
        'eth-consensus-version': ConsensusVersionSchema,
        'eth-blob-data-included': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type(GloasSignedExecutionPayloadEnvelopeContentsSchema).or(
        GloasSignedExecutionPayloadEnvelopeSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/execution_payload_envelopes/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/proposer_preferences',
    sValidator('query', type({ 'slot?': Uint64Schema, 'dependent_root?': RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blocks/:block_id/root',
    sValidator('param', type({ block_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id/attestations',
    sValidator('param', type({ block_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blobs/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    sValidator(
      'query',
      type({
        'versioned_hashes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(VersionedHashSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/debug/beacon/data_column_sidecars/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    sValidator(
      'query',
      type({
        'indices?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(Uint64Schema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/sync_committee/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    sValidator(
      'json',
      type(
        type('string').describe(
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/rewards/blocks/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/attestations/:epoch',
    sValidator('param', type({ epoch: Uint64Schema })),
    sValidator(
      'json',
      type(
        type('string').describe(
          'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blinded_blocks/:block_id',
    sValidator('param', type({ block_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/bootstrap/:block_root',
    sValidator('param', type({ block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/updates',
    sValidator('query', type({ start_period: Uint64Schema, count: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/light_client/finality_update', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/beacon/light_client/optimistic_update', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v2/beacon/pool/attestations',
    sValidator('query', type({ 'slot?': Uint64Schema, 'committee_index?': Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/pool/attestations',
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      type(type(ElectraSingleAttestationSchema).array()).or(type(Phase0AttestationSchema).array()),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator('query', type({ 'slot?': Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', type(GloasPayloadAttestationMessageSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v2/beacon/pool/attester_slashings', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v2/beacon/pool/attester_slashings',
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      type(type(GloasAttesterSlashingSchema).or(ElectraAttesterSlashingSchema)).or(
        Phase0AttesterSlashingSchema,
      ),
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
    sValidator('json', type(AltairSyncCommitteeSignatureSchema).array()),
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
    sValidator('json', type(CapellaSignedBLSToExecutionChangeSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/beacon/states/:state_id',
    sValidator('param', type({ state_id: 'string' })),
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
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peers/:peer_id',
    sValidator('param', type({ peer_id: PeerIdSchema })),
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
      type({
        'syncing_status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 100 & number.integer <= 599'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/config/fork_schedule', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/spec', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/deposit_contract', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/validator/duties/attester/:epoch',
    sValidator('param', type({ epoch: Uint64Schema })),
    sValidator('json', type(type(Uint64Schema).array()).and(type('unknown[] >= 1'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/duties/proposer/:epoch',
    sValidator('param', type({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/duties/proposer/:epoch',
    sValidator('param', type({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/sync/:epoch',
    sValidator('param', type({ epoch: Uint64Schema })),
    sValidator('json', type(type(Uint64Schema).array()).and(type('unknown[] >= 1'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/ptc/:epoch',
    sValidator('param', type({ epoch: Uint64Schema })),
    sValidator(
      'json',
      type(type(Uint64Schema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v3/validator/blocks/:slot',
    sValidator('param', type({ slot: Uint64Schema })),
    sValidator(
      'query',
      type({
        randao_reveal: SignatureSchema,
        'graffiti?': GraffitiSchema,
        'skip_randao_verification?': type('string').narrow(
          (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
        ),
        'builder_boost_factor?': Uint64Schema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v4/validator/blocks/:slot',
    sValidator('param', type({ slot: Uint64Schema })),
    sValidator(
      'query',
      type({
        randao_reveal: SignatureSchema,
        'graffiti?': GraffitiSchema,
        'skip_randao_verification?': type('string').narrow(
          (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
        ),
        include_payload: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', GloasBuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/attestation_data',
    sValidator('query', type({ slot: Uint64Schema, 'committee_index?': Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/payload_attestation_data',
    sValidator('query', type({ slot: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/aggregate_attestation',
    sValidator(
      'query',
      type({
        attestation_data_root: RootSchema,
        slot: Uint64Schema,
        committee_index: Uint64Schema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/validator/aggregate_and_proofs',
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      type(
        type(type(GloasSignedAggregateAndProofSchema).array()).or(
          type(ElectraSignedAggregateAndProofSchema).array(),
        ),
      ).or(type(Phase0SignedAggregateAndProofSchema).array()),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_subscriptions',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_subscriptions',
    sValidator('json', type(AltairSyncCommitteeSubscriptionSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_selections',
    sValidator('json', type(BeaconCommitteeSelectionSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/sync_committee_contribution',
    sValidator(
      'query',
      type({ slot: Uint64Schema, subcommittee_index: Uint64Schema, beacon_block_root: RootSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_selections',
    sValidator('json', type(SyncCommitteeSelectionSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/contribution_and_proofs',
    sValidator('json', type(AltairSignedContributionAndProofSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/prepare_beacon_proposer',
    sValidator(
      'json',
      type(type({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/register_validator',
    sValidator('json', type(SignedValidatorRegistrationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/proposer_preferences',
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', type(GloasSignedProposerPreferencesSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/builder_preferences',
    sValidator('header', type({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      type(type(GloasBuilderPreferencesEntrySchema).array()).and(type('unknown[] <= 4096')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/liveness/:epoch',
    sValidator('param', type({ epoch: Uint64Schema })),
    sValidator('json', type(type(Uint64Schema).array()).and(type('unknown[] >= 1'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    sValidator('param', type({ slot: Uint64Schema, beacon_block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/events',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
