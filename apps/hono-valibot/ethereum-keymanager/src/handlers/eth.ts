import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        keystores: v.pipe(
          v.array(KeystoreSchema),
          v.description('JSON-encoded keystore files generated with the Launchpad.'),
        ),
        passwords: v.pipe(
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234567ABCDEFGH01234567'] })),
          ),
          v.description(
            'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
          ),
        ),
        slashing_protection: v.optional(SlashingProtectionDataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/keystores',
    sValidator(
      'json',
      v.object({
        pubkeys: v.pipe(v.array(PubkeySchema), v.description('List of public keys to delete.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/remotekeys', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/remotekeys',
    sValidator('json', v.object({ remote_keys: v.array(ImportRemoteSignerDefinitionSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/remotekeys',
    sValidator(
      'json',
      v.object({
        pubkeys: v.pipe(v.array(PubkeySchema), v.description('List of public keys to delete.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    sValidator('json', BuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    sValidator('json', v.object({ ethaddress: EthAddressSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    sValidator('json', v.object({ gas_limit: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    sValidator('json', v.object({ graffiti: GraffitiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/voluntary_exit',
    sValidator('param', v.object({ pubkey: PubkeySchema })),
    sValidator('query', v.partial(v.object({ epoch: Uint64Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
