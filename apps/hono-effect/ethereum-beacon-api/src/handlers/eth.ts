import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/fork',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/finality_checkpoints',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validators/:validator_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ state_id: Schema.String, validator_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_balances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/validator_identities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/states/:state_id/builders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/committees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          epoch: Schema.optionalKey(Uint64Schema),
          index: Schema.optionalKey(Uint64Schema),
          slot: Schema.optionalKey(Uint64Schema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/sync_committees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ epoch: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/ptc',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ slot: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/randao',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ epoch: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_consolidations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_deposits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/pending_partial_withdrawals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/proposer_lookahead',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_withdrawals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/states/:state_id/builder_pending_payments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          parent_root: Schema.optionalKey(RootSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/headers/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blinded_blocks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          ElectraSignedBlindedBeaconBlockSchema,
          DenebSignedBlindedBeaconBlockSchema,
          CapellaSignedBlindedBeaconBlockSchema,
          BellatrixSignedBlindedBeaconBlockSchema,
          AltairSignedBeaconBlockSchema,
          Phase0SignedBeaconBlockSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/blocks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'eth-consensus-version': ConsensusVersionSchema,
          'eth-builder-url': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: ['https://builder.example.com'],
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_bids',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GloasSignedExecutionPayloadBidSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/execution_payload_envelopes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast_validation: Schema.optionalKey(BroadcastValidationSchema) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          GloasSignedExecutionPayloadEnvelopeContentsSchema,
          GloasSignedExecutionPayloadEnvelopeSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/execution_payload_envelopes/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/proposer_preferences',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          dependent_root: Schema.optionalKey(RootSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blocks/:block_id/root',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/beacon/blocks/:block_id/attestations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blobs/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versioned_hashes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(VersionedHashSchema).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/debug/beacon/data_column_sidecars/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Uint64Schema).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/sync_committee/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/rewards/blocks/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/rewards/attestations/:epoch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description:
              'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
          }),
        ).check(Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/blinded_blocks/:block_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/bootstrap/:block_root',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ block_root: RootSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/light_client/updates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start_period: Uint64Schema, count: Uint64Schema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/light_client/finality_update', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/beacon/light_client/optimistic_update', (c) => { throw new Error('Not implemented') })
  .get(
    '/eth/v2/beacon/pool/attestations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          committee_index: Schema.optionalKey(Uint64Schema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/beacon/pool/attestations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(ElectraSingleAttestationSchema),
          Schema.Array(Phase0AttestationSchema),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ slot: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/payload_attestations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(GloasPayloadAttestationMessageSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v2/beacon/pool/attester_slashings', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v2/beacon/pool/attester_slashings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          GloasAttesterSlashingSchema,
          ElectraAttesterSlashingSchema,
          Phase0AttesterSlashingSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/proposer_slashings', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/proposer_slashings',
    sValidator('json', Schema.toStandardSchemaV1(Phase0ProposerSlashingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/beacon/pool/sync_committees',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSignatureSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/voluntary_exits', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/voluntary_exits',
    sValidator('json', Schema.toStandardSchemaV1(Phase0SignedVoluntaryExitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/beacon/pool/bls_to_execution_changes', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/beacon/pool/bls_to_execution_changes',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(CapellaSignedBLSToExecutionChangeSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/debug/beacon/states/:state_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PeerConnectionDirectionSchema).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/node/peers/:peer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ peer_id: PeerIdSchema }))),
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
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/config/fork_schedule', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/spec', (c) => { throw new Error('Not implemented') })
  .get('/eth/v1/config/deposit_contract', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/validator/duties/attester/:epoch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/duties/proposer/:epoch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/duties/proposer/:epoch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/sync/:epoch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/duties/ptc/:epoch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Uint64Schema).check(Schema.isMinLength(1), Schema.isUnique()),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v3/validator/blocks/:slot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v4/validator/blocks/:slot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GloasBuilderConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/attestation_data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slot: Uint64Schema, committee_index: Schema.optionalKey(Uint64Schema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/payload_attestation_data',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v2/validator/aggregate_attestation',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attestation_data_root: RootSchema,
          slot: Uint64Schema,
          committee_index: Uint64Schema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v2/validator/aggregate_and_proofs',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(GloasSignedAggregateAndProofSchema),
          Schema.Array(ElectraSignedAggregateAndProofSchema),
          Schema.Array(Phase0SignedAggregateAndProofSchema),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_subscriptions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_subscriptions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSubscriptionSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/beacon_committee_selections',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BeaconCommitteeSelectionSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/sync_committee_contribution',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Uint64Schema,
          subcommittee_index: Uint64Schema,
          beacon_block_root: RootSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/sync_committee_selections',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(SyncCommitteeSelectionSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/contribution_and_proofs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(AltairSignedContributionAndProofSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/prepare_beacon_proposer',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/register_validator',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(SignedValidatorRegistrationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/proposer_preferences',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(GloasSignedProposerPreferencesSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/builder_preferences',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'eth-consensus-version': ConsensusVersionSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(GloasBuilderPreferencesEntrySchema).check(Schema.isMaxLength(4096)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/liveness/:epoch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Uint64Schema).check(Schema.isMinLength(1))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/execution_payload_envelopes/:slot/:beacon_block_root',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slot: Uint64Schema, beacon_block_root: RootSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
