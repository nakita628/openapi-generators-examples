import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        keystores: type(KeystoreSchema)
          .array()
          .describe('JSON-encoded keystore files generated with the Launchpad.'),
        passwords: type('string[]').describe(
          'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
        ),
        'slashing_protection?': SlashingProtectionDataSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/keystores',
    sValidator(
      'json',
      type({ pubkeys: type(PubkeySchema).array().describe('List of public keys to delete.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/remotekeys', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/remotekeys',
    sValidator('json', type({ remote_keys: type(ImportRemoteSignerDefinitionSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/remotekeys',
    sValidator(
      'json',
      type({ pubkeys: type(PubkeySchema).array().describe('List of public keys to delete.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', type({ pubkey: PubkeySchema })),
    sValidator('json', BuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', type({ pubkey: PubkeySchema })),
    sValidator('json', type({ ethaddress: EthAddressSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', type({ pubkey: PubkeySchema })),
    sValidator('json', type({ gas_limit: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', type({ pubkey: PubkeySchema })),
    sValidator('json', type({ graffiti: GraffitiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', type({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/voluntary_exit',
    sValidator('param', type({ pubkey: PubkeySchema })),
    sValidator('query', type({ 'epoch?': Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
