import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'json',
      Type.Object({
        keystores: Type.Array(KeystoreSchema, {
          description: 'JSON-encoded keystore files generated with the Launchpad.',
        }),
        passwords: Type.Array(Type.String({ examples: ['ABCDEFGH01234567ABCDEFGH01234567'] }), {
          description:
            'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
        }),
        slashing_protection: Type.Optional(SlashingProtectionDataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/keystores',
    tbValidator(
      'json',
      Type.Object({
        pubkeys: Type.Array(PubkeySchema, { description: 'List of public keys to delete.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/remotekeys', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/remotekeys',
    tbValidator(
      'json',
      Type.Object({ remote_keys: Type.Array(ImportRemoteSignerDefinitionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/remotekeys',
    tbValidator(
      'json',
      Type.Object({
        pubkeys: Type.Array(PubkeySchema, { description: 'List of public keys to delete.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/builder_config',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/builder_config',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    tbValidator('json', BuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/builder_config',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/feerecipient',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/feerecipient',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    tbValidator('json', Type.Object({ ethaddress: EthAddressSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/feerecipient',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/gas_limit',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/gas_limit',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    tbValidator('json', Type.Object({ gas_limit: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/gas_limit',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/graffiti',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/graffiti',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    tbValidator('json', Type.Object({ graffiti: GraffitiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/graffiti',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/voluntary_exit',
    tbValidator('param', Type.Object({ pubkey: PubkeySchema })),
    tbValidator('query', Type.Object({ epoch: Type.Optional(Uint64Schema) })),
    (c) => { throw new Error('Not implemented') },
  )
