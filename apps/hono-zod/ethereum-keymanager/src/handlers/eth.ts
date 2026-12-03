import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        keystores: z
          .array(KeystoreSchema)
          .meta({ description: 'JSON-encoded keystore files generated with the Launchpad.' }),
        passwords: z
          .array(z.string().meta({ examples: ['ABCDEFGH01234567ABCDEFGH01234567'] }))
          .meta({
            description:
              'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
          }),
        slashing_protection: SlashingProtectionDataSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/keystores',
    sValidator(
      'json',
      z.object({
        pubkeys: z.array(PubkeySchema).meta({ description: 'List of public keys to delete.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eth/v1/remotekeys', (c) => { throw new Error('Not implemented') })
  .post(
    '/eth/v1/remotekeys',
    sValidator('json', z.object({ remote_keys: z.array(ImportRemoteSignerDefinitionSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/remotekeys',
    sValidator(
      'json',
      z.object({
        pubkeys: z.array(PubkeySchema).meta({ description: 'List of public keys to delete.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    sValidator('json', BuilderConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/builder_config',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    sValidator('json', z.object({ ethaddress: EthAddressSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/feerecipient',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    sValidator('json', z.object({ gas_limit: Uint64Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/gas_limit',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    sValidator('json', z.object({ graffiti: GraffitiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eth/v1/validator/:pubkey/graffiti',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eth/v1/validator/:pubkey/voluntary_exit',
    sValidator('param', z.object({ pubkey: PubkeySchema })),
    sValidator('query', z.object({ epoch: Uint64Schema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
