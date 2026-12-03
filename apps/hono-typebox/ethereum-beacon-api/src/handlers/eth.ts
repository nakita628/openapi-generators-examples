import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/fork',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/finality_checkpoints',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Array(
            Type.String({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
            { maxItems: 64, uniqueItems: true },
          ),
        ),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              ValidatorStatusSchema,
              Type.Union([
                Type.Literal('active'),
                Type.Literal('pending'),
                Type.Literal('exited'),
                Type.Literal('withdrawal'),
              ]),
            ]),
            { uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validators',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        ids: Type.Optional(
          Type.Array(Type.String(), {
            uniqueItems: true,
            description:
              'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
          }),
        ),
        statuses: Type.Optional(
          Type.Array(
            Type.Union([
              ValidatorStatusSchema,
              Type.Union([
                Type.Literal('active'),
                Type.Literal('pending'),
                Type.Literal('exited'),
                Type.Literal('withdrawal'),
              ]),
            ]),
            {
              uniqueItems: true,
              description:
                'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators/:validator_id',
    tbValidator('param', Type.Object({ state_id: Type.String(), validator_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Array(
            Type.String({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
            { maxItems: 64, uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.String({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
        { uniqueItems: true },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_identities',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.String({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
        { uniqueItems: true },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/builders',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        ids: Type.Optional(
          Type.Array(Type.String(), {
            uniqueItems: true,
            description:
              'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
          }),
        ),
        statuses: Type.Optional(
          Type.Array(BuilderStatusSchema, {
            uniqueItems: true,
            description:
              'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/committees',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        epoch: Type.Optional(Uint64Schema),
        index: Type.Optional(Uint64Schema),
        slot: Type.Optional(Uint64Schema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/sync_committees',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator('query', Type.Object({ epoch: Type.Optional(Uint64Schema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/ptc',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator('query', Type.Object({ slot: Type.Optional(Uint64Schema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/randao',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    tbValidator('query', Type.Object({ epoch: Type.Optional(Uint64Schema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_consolidations',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_deposits',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_partial_withdrawals',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/proposer_lookahead',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_withdrawals',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_payments',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers',
    tbValidator(
      'query',
      Type.Object({ slot: Type.Optional(Uint64Schema), parent_root: Type.Optional(RootSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blinded_blocks',
    tbValidator(
      'query',
      Type.Object({ broadcast_validation: Type.Optional(BroadcastValidationSchema) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'eth-consensus-version': Type.Union(
          [
            Type.Literal('phase0'),
            Type.Literal('altair'),
            Type.Literal('bellatrix'),
            Type.Literal('capella'),
            Type.Literal('deneb'),
            Type.Literal('electra'),
            Type.Literal('fulu'),
          ],
          { examples: ['fulu'] },
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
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
    tbValidator(
      'query',
      Type.Object({ broadcast_validation: Type.Optional(BroadcastValidationSchema) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'eth-consensus-version': ConsensusVersionSchema,
        'eth-builder-url': Type.Optional(
          Type.String({ format: 'uri', examples: ['https://builder.example.com'] }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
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
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator('json', GloasSignedExecutionPayloadBidSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_envelopes',
    tbValidator(
      'query',
      Type.Object({ broadcast_validation: Type.Optional(BroadcastValidationSchema) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'eth-consensus-version': ConsensusVersionSchema,
        'eth-blob-data-included': Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        GloasSignedExecutionPayloadEnvelopeContentsSchema,
        GloasSignedExecutionPayloadEnvelopeSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/execution_payload_envelopes/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/proposer_preferences',
    tbValidator(
      'query',
      Type.Object({ slot: Type.Optional(Uint64Schema), dependent_root: Type.Optional(RootSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blocks/:block_id/root',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id/attestations',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blobs/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        versioned_hashes: Type.Optional(Type.Array(VersionedHashSchema, { uniqueItems: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/debug/beacon/data_column_sidecars/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ indices: Type.Optional(Type.Array(Uint64Schema, { uniqueItems: true })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/sync_committee/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.String({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
        { uniqueItems: true },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/rewards/blocks/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/attestations/:epoch',
    tbValidator('param', Type.Object({ epoch: Uint64Schema })),
    tbValidator(
      'json',
      Type.Array(
        Type.String({
          description:
            'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
        }),
        { uniqueItems: true },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blinded_blocks/:block_id',
    tbValidator('param', Type.Object({ block_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/bootstrap/:block_root',
    tbValidator('param', Type.Object({ block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/updates',
    tbValidator('query', Type.Object({ start_period: Uint64Schema, count: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/light_client/finality_update', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/beacon/light_client/optimistic_update', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v2/beacon/pool/attestations',
    tbValidator(
      'query',
      Type.Object({
        slot: Type.Optional(Uint64Schema),
        committee_index: Type.Optional(Uint64Schema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/pool/attestations',
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator(
      'json',
      Type.Union([Type.Array(ElectraSingleAttestationSchema), Type.Array(Phase0AttestationSchema)]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/payload_attestations',
    tbValidator('query', Type.Object({ slot: Type.Optional(Uint64Schema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/payload_attestations',
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator('json', Type.Array(GloasPayloadAttestationMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v2/beacon/pool/attester_slashings', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v2/beacon/pool/attester_slashings',
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator(
      'json',
      Type.Union([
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
    tbValidator('json', Phase0ProposerSlashingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/sync_committees',
    tbValidator('json', Type.Array(AltairSyncCommitteeSignatureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/voluntary_exits', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/voluntary_exits',
    tbValidator('json', Phase0SignedVoluntaryExitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/bls_to_execution_changes', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/bls_to_execution_changes',
    tbValidator('json', Type.Array(CapellaSignedBLSToExecutionChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/beacon/states/:state_id',
    tbValidator('param', Type.Object({ state_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v2/debug/beacon/heads', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/debug/fork_choice', (c) => { throw new Error('Not implemented') })
  .get('/eth/v2/debug/fork_choice', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/node/identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v1/node/peers',
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(Type.Array(PeerConnectionStateSchema, { uniqueItems: true })),
        direction: Type.Optional(Type.Array(PeerConnectionDirectionSchema, { uniqueItems: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peers/:peer_id',
    tbValidator('param', Type.Object({ peer_id: PeerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/node/peer_count', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/node/version', (c) => { throw new Error('Not implemented') })
  .get('/eth/v2/node/version', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/node/syncing', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v1/node/health',
    tbValidator(
      'query',
      Type.Object({
        syncing_status: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 100,
                () => 'must be >= 100',
              ),
              (value) => Number(value) <= 599,
              () => 'must be <= 599',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/config/fork_schedule', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/spec', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/deposit_contract', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/validator/duties/attester/:epoch',
    tbValidator('param', Type.Object({ epoch: Uint64Schema })),
    tbValidator('json', Type.Array(Uint64Schema, { minItems: 1 })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/duties/proposer/:epoch',
    tbValidator('param', Type.Object({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/duties/proposer/:epoch',
    tbValidator('param', Type.Object({ epoch: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/sync/:epoch',
    tbValidator('param', Type.Object({ epoch: Uint64Schema })),
    tbValidator('json', Type.Array(Uint64Schema, { minItems: 1 })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/ptc/:epoch',
    tbValidator('param', Type.Object({ epoch: Uint64Schema })),
    tbValidator('json', Type.Array(Uint64Schema, { minItems: 1, uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v3/validator/blocks/:slot',
    tbValidator('param', Type.Object({ slot: Uint64Schema })),
    tbValidator(
      'query',
      Type.Object({
        randao_reveal: SignatureSchema,
        graffiti: Type.Optional(GraffitiSchema),
        skip_randao_verification: Type.Optional(Type.String({ minLength: 0, maxLength: 0 })),
        builder_boost_factor: Type.Optional(Uint64Schema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v4/validator/blocks/:slot',
    tbValidator('param', Type.Object({ slot: Uint64Schema })),
    tbValidator(
      'query',
      Type.Object({
        randao_reveal: SignatureSchema,
        graffiti: Type.Optional(GraffitiSchema),
        skip_randao_verification: Type.Optional(Type.String({ minLength: 0, maxLength: 0 })),
        include_payload: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator('json', GloasBuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/attestation_data',
    tbValidator(
      'query',
      Type.Object({ slot: Uint64Schema, committee_index: Type.Optional(Uint64Schema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/payload_attestation_data',
    tbValidator('query', Type.Object({ slot: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/aggregate_attestation',
    tbValidator(
      'query',
      Type.Object({
        attestation_data_root: RootSchema,
        slot: Uint64Schema,
        committee_index: Uint64Schema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/validator/aggregate_and_proofs',
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator(
      'json',
      Type.Union([
        Type.Array(GloasSignedAggregateAndProofSchema),
        Type.Array(ElectraSignedAggregateAndProofSchema),
        Type.Array(Phase0SignedAggregateAndProofSchema),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_subscriptions',
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          validator_index: Uint64Schema,
          committee_index: Uint64Schema,
          committees_at_slot: Uint64Schema,
          slot: Uint64Schema,
          is_aggregator: Type.Boolean({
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
    tbValidator('json', Type.Array(AltairSyncCommitteeSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_selections',
    tbValidator('json', Type.Array(BeaconCommitteeSelectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/sync_committee_contribution',
    tbValidator(
      'query',
      Type.Object({
        slot: Uint64Schema,
        subcommittee_index: Uint64Schema,
        beacon_block_root: RootSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_selections',
    tbValidator('json', Type.Array(SyncCommitteeSelectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/contribution_and_proofs',
    tbValidator('json', Type.Array(AltairSignedContributionAndProofSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/prepare_beacon_proposer',
    tbValidator(
      'json',
      Type.Array(
        Type.Object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/register_validator',
    tbValidator('json', Type.Array(SignedValidatorRegistrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/proposer_preferences',
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator('json', Type.Array(GloasSignedProposerPreferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/builder_preferences',
    tbValidator('header', Type.Object({ 'eth-consensus-version': ConsensusVersionSchema })),
    tbValidator('json', Type.Array(GloasBuilderPreferencesEntrySchema, { maxItems: 4096 })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/liveness/:epoch',
    tbValidator('param', Type.Object({ epoch: Uint64Schema })),
    tbValidator('json', Type.Array(Uint64Schema, { minItems: 1 })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    tbValidator('param', Type.Object({ slot: Uint64Schema, beacon_block_root: RootSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/events',
    tbValidator(
      'query',
      Type.Object({
        topics: Type.Array(
          Type.Union([
            Type.Literal('head'),
            Type.Literal('head_v2'),
            Type.Literal('block'),
            Type.Literal('block_gossip'),
            Type.Literal('attestation'),
            Type.Literal('single_attestation'),
            Type.Literal('voluntary_exit'),
            Type.Literal('bls_to_execution_change'),
            Type.Literal('proposer_slashing'),
            Type.Literal('attester_slashing'),
            Type.Literal('finalized_checkpoint'),
            Type.Literal('chain_reorg'),
            Type.Literal('contribution_and_proof'),
            Type.Literal('light_client_finality_update'),
            Type.Literal('light_client_optimistic_update'),
            Type.Literal('payload_attributes'),
            Type.Literal('data_column_sidecar'),
            Type.Literal('execution_payload'),
            Type.Literal('execution_payload_gossip'),
            Type.Literal('execution_payload_available'),
            Type.Literal('execution_payload_bid'),
            Type.Literal('payload_attestation_message'),
            Type.Literal('fast_confirmation'),
            Type.Literal('proposer_preferences'),
          ]),
          { uniqueItems: true },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
