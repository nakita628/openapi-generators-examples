import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  PubkeySchema,
  EthAddressSchema,
  KeystoreSchema,
  BuilderConfigSchema,
  GraffitiSchema,
  Uint64Schema,
  ImportRemoteSignerDefinitionSchema,
  SlashingProtectionDataSchema,
} from '../components'

export const ethHandler = new Hono()
  .get('/eth/v1/keystores', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/keystores',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keystores: Schema.Array(KeystoreSchema).annotate({
            description: 'JSON-encoded keystore files generated with the Launchpad.',
          }),
          passwords: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234567ABCDEFGH01234567'] }),
          ).annotate({
            description:
              'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
          }),
          slashing_protection: Schema.optionalKey(SlashingProtectionDataSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/keystores',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pubkeys: Schema.Array(PubkeySchema).annotate({
            description: 'List of public keys to delete.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/remotekeys', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/remotekeys',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ remote_keys: Schema.Array(ImportRemoteSignerDefinitionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/remotekeys',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pubkeys: Schema.Array(PubkeySchema).annotate({
            description: 'List of public keys to delete.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    sValidator('json', Schema.toStandardSchemaV1(BuilderConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ ethaddress: EthAddressSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ gas_limit: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ graffiti: GraffitiSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/voluntary_exit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ epoch: Schema.optionalKey(Uint64Schema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
