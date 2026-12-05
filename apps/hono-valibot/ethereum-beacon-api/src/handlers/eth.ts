import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/fork',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/finality_checkpoints',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              maxItems: 64,
              uniqueItems: true,
              items: {
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
                type: 'string',
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.description(
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
                ),
              ),
            ),
            v.maxLength(64),
            v.check((input) => new Set(input).size === input.length),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.union([
                ValidatorStatusSchema,
                v.picklist(['active', 'pending', 'exited', 'withdrawal']),
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          ids: v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
            ),
          ),
          statuses: v.pipe(
            v.pipe(
              v.array(
                v.union([
                  ValidatorStatusSchema,
                  v.picklist(['active', 'pending', 'exited', 'withdrawal']),
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators/:validator_id',
    sValidator('param', v.object({ state_id: v.string(), validator_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              maxItems: 64,
              uniqueItems: true,
              items: {
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
                type: 'string',
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.description(
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
                ),
              ),
            ),
            v.maxLength(64),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_identities',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/builders',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          ids: v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
            ),
          ),
          statuses: v.pipe(
            v.pipe(
              v.array(BuilderStatusSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/committees',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ epoch: Uint64Schema, index: Uint64Schema, slot: Uint64Schema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/sync_committees',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator('query', v.partial(v.object({ epoch: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/ptc',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator('query', v.partial(v.object({ slot: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/randao',
    sValidator('param', v.object({ state_id: v.string() })),
    sValidator('query', v.partial(v.object({ epoch: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_consolidations',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_deposits',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_partial_withdrawals',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/proposer_lookahead',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_withdrawals',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_payments',
    sValidator('param', v.object({ state_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers',
    sValidator('query', v.partial(v.object({ slot: Uint64Schema, parent_root: RootSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blinded_blocks',
    sValidator('query', v.partial(v.object({ broadcast_validation: BroadcastValidationSchema }))),
    sValidator(
      'header',
      v.object({
        'eth-consensus-version': v.pipe(
          v.picklist(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu']),
          v.metadata({ examples: ['fulu'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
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
    sValidator('query', v.partial(v.object({ broadcast_validation: BroadcastValidationSchema }))),
    sValidator(
      'header',
      v.object({
        'eth-consensus-version': ConsensusVersionSchema,
        'eth-builder-url': v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://builder.example.com'] }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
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
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', GloasSignedExecutionPayloadBidSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_envelopes',
    sValidator('query', v.partial(v.object({ broadcast_validation: BroadcastValidationSchema }))),
    sValidator(
      'header',
      v.object({
        'eth-consensus-version': ConsensusVersionSchema,
        'eth-blob-data-included': v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
        GloasSignedExecutionPayloadEnvelopeContentsSchema,
        GloasSignedExecutionPayloadEnvelopeSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/execution_payload_envelopes/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/proposer_preferences',
    sValidator('query', v.partial(v.object({ slot: Uint64Schema, dependent_root: RootSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blocks/:block_id/root',
    sValidator('param', v.object({ block_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id/attestations',
    sValidator('param', v.object({ block_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blobs/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          versioned_hashes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VersionedHashSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/debug/beacon/data_column_sidecars/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          indices: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(Uint64Schema),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/sync_committee/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/rewards/blocks/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/attestations/:epoch',
    sValidator('param', v.object({ epoch: Uint64Schema })),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blinded_blocks/:block_id',
    sValidator('param', v.object({ block_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/bootstrap/:block_root',
    sValidator('param', v.object({ block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/updates',
    sValidator('query', v.object({ start_period: Uint64Schema, count: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/light_client/finality_update', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/beacon/light_client/optimistic_update', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v2/beacon/pool/attestations',
    sValidator('query', v.partial(v.object({ slot: Uint64Schema, committee_index: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/pool/attestations',
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      v.union([v.array(ElectraSingleAttestationSchema), v.array(Phase0AttestationSchema)]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator('query', v.partial(v.object({ slot: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', v.array(GloasPayloadAttestationMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v2/beacon/pool/attester_slashings', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v2/beacon/pool/attester_slashings',
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      v.union([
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
    sValidator('json', v.array(AltairSyncCommitteeSignatureSchema)),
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
    sValidator('json', v.array(CapellaSignedBLSToExecutionChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/beacon/states/:state_id',
    sValidator('param', v.object({ state_id: v.string() })),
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
      v.partial(
        v.object({
          state: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PeerConnectionStateSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          direction: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PeerConnectionDirectionSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peers/:peer_id',
    sValidator('param', v.object({ peer_id: PeerIdSchema })),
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
      v.partial(
        v.object({
          syncing_status: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 100, maximum: 599 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(100),
            v.maxValue(599),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/config/fork_schedule', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/spec', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/deposit_contract', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/validator/duties/attester/:epoch',
    sValidator('param', v.object({ epoch: Uint64Schema })),
    sValidator('json', v.pipe(v.array(Uint64Schema), v.minLength(1))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/duties/proposer/:epoch',
    sValidator('param', v.object({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/duties/proposer/:epoch',
    sValidator('param', v.object({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/sync/:epoch',
    sValidator('param', v.object({ epoch: Uint64Schema })),
    sValidator('json', v.pipe(v.array(Uint64Schema), v.minLength(1))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/ptc/:epoch',
    sValidator('param', v.object({ epoch: Uint64Schema })),
    sValidator(
      'json',
      v.pipe(
        v.array(Uint64Schema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v3/validator/blocks/:slot',
    sValidator('param', v.object({ slot: Uint64Schema })),
    sValidator(
      'query',
      v.object({
        randao_reveal: SignatureSchema,
        graffiti: v.optional(GraffitiSchema),
        skip_randao_verification: v.optional(v.pipe(v.string(), v.codePoints(0))),
        builder_boost_factor: v.optional(Uint64Schema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v4/validator/blocks/:slot',
    sValidator('param', v.object({ slot: Uint64Schema })),
    sValidator(
      'query',
      v.object({
        randao_reveal: SignatureSchema,
        graffiti: v.optional(GraffitiSchema),
        skip_randao_verification: v.optional(v.pipe(v.string(), v.codePoints(0))),
        include_payload: v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', GloasBuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/attestation_data',
    sValidator(
      'query',
      v.object({ slot: Uint64Schema, committee_index: v.optional(Uint64Schema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/payload_attestation_data',
    sValidator('query', v.object({ slot: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/aggregate_attestation',
    sValidator(
      'query',
      v.object({
        attestation_data_root: RootSchema,
        slot: Uint64Schema,
        committee_index: Uint64Schema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/validator/aggregate_and_proofs',
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator(
      'json',
      v.union([
        v.array(GloasSignedAggregateAndProofSchema),
        v.array(ElectraSignedAggregateAndProofSchema),
        v.array(Phase0SignedAggregateAndProofSchema),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_subscriptions',
    sValidator(
      'json',
      v.array(
        v.object({
          validator_index: Uint64Schema,
          committee_index: Uint64Schema,
          committees_at_slot: v.pipe(
            Uint64Schema,
            v.description('Number of committees at the returned slot'),
          ),
          slot: v.pipe(
            Uint64Schema,
            v.description('Should be slot at which validator is assigned to attest'),
          ),
          is_aggregator: v.pipe(
            v.boolean(),
            v.description(
              'Signals to BN that a validator on the VC has been chosen for aggregator role.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_subscriptions',
    sValidator('json', v.array(AltairSyncCommitteeSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_selections',
    sValidator('json', v.array(BeaconCommitteeSelectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/sync_committee_contribution',
    sValidator(
      'query',
      v.object({
        slot: Uint64Schema,
        subcommittee_index: Uint64Schema,
        beacon_block_root: RootSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_selections',
    sValidator('json', v.array(SyncCommitteeSelectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/contribution_and_proofs',
    sValidator('json', v.array(AltairSignedContributionAndProofSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/prepare_beacon_proposer',
    sValidator(
      'json',
      v.array(v.object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/register_validator',
    sValidator('json', v.array(SignedValidatorRegistrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/proposer_preferences',
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', v.array(GloasSignedProposerPreferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/builder_preferences',
    sValidator('header', v.object({ 'eth-consensus-version': ConsensusVersionSchema })),
    sValidator('json', v.pipe(v.array(GloasBuilderPreferencesEntrySchema), v.maxLength(4096))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/liveness/:epoch',
    sValidator('param', v.object({ epoch: Uint64Schema })),
    sValidator('json', v.pipe(v.array(Uint64Schema), v.minLength(1))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    sValidator('param', v.object({ slot: Uint64Schema, beacon_block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/events',
    sValidator(
      'query',
      v.object({
        topics: v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            uniqueItems: true,
            items: {
              type: 'string',
              enum: [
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
              ],
            },
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
