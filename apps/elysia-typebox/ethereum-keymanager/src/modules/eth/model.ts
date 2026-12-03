import { t, type UnwrapSchema } from 'elysia'
import {
  BuilderConfigSchema,
  EthAddressSchema,
  FeeRecipientSchema,
  GasLimitSchema,
  GraffitiSchema,
  ImportRemoteSignerDefinitionSchema,
  KeystoreSchema,
  PubkeySchema,
  SignedVoluntaryExitSchema,
  SignerDefinitionSchema,
  SlashingProtectionDataSchema,
  Uint64Schema,
} from '../../components/schemas'

export const EthModel = {
  listKeysResponse200: t.Object(
    {
      data: t.Array(
        t.Object({
          validating_pubkey: PubkeySchema,
          derivation_path: t.Optional(
            t.String({
              example: 'm/12381/3600/0/0/0',
              description: 'The derivation path (if present in the imported keystore).',
            }),
          ),
          readonly: t.Optional(
            t.Boolean({
              description: 'The key associated with this pubkey cannot be deleted from the API',
            }),
          ),
        }),
      ),
    },
    { title: 'ListKeysResponse' },
  ),
  importKeystoresBody: t.Object({
    keystores: t.Array(KeystoreSchema, {
      description: 'JSON-encoded keystore files generated with the Launchpad.',
    }),
    passwords: t.Array(t.String({ example: 'ABCDEFGH01234567ABCDEFGH01234567' }), {
      description:
        'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
    }),
    slashing_protection: t.Optional(SlashingProtectionDataSchema),
  }),
  importKeystoresResponse200: t.Object(
    {
      data: t.Array(
        t.Object({
          status: t.UnionEnum(['imported', 'duplicate', 'error'], {
            example: 'imported',
            description:
              "- imported: Keystore successfully decrypted and imported to keymanager permanent storage\n- duplicate: Keystore's pubkey is already known to the keymanager\n- error: Any other status different to the above: decrypting error, I/O errors, etc.\n",
            default: undefined,
          }),
          message: t.Optional(t.String({ description: 'error message if status == error' })),
        }),
        {
          description:
            'Status result of each `request.keystores` with same length and order of `request.keystores`',
        },
      ),
    },
    { title: 'ImportKeystoresResponse' },
  ),
  deleteKeysBody: t.Object({
    pubkeys: t.Array(PubkeySchema, { description: 'List of public keys to delete.' }),
  }),
  deleteKeysResponse200: t.Object(
    {
      data: t.Array(
        t.Object({
          status: t.UnionEnum(['deleted', 'not_active', 'not_found', 'error'], {
            example: 'deleted',
            description:
              "- deleted: key was active and removed\n- not_active: slashing protection data returned but key was not active\n- not_found: key was not found to be removed, and no slashing data can be returned\n- error: unexpected condition meant the key could not be removed (the key was actually found, but we couldn't stop using it) - this would be a sign that making it active elsewhere would almost certainly cause you headaches / slashing conditions etc.\n",
            default: undefined,
          }),
          message: t.Optional(t.String({ description: 'error message if status == error' })),
        }),
        { description: 'Deletion status of all keys in `request.pubkeys` in the same order.' },
      ),
      slashing_protection: SlashingProtectionDataSchema,
    },
    { title: 'DeleteKeysResponse' },
  ),
  listRemoteKeysResponse200: t.Object(
    { data: t.Array(SignerDefinitionSchema) },
    { title: 'ListRemoteKeysResponse' },
  ),
  importRemoteKeysBody: t.Object({ remote_keys: t.Array(ImportRemoteSignerDefinitionSchema) }),
  importRemoteKeysResponse200: t.Object(
    {
      data: t.Array(
        t.Object({
          status: t.UnionEnum(['imported', 'duplicate', 'error'], {
            example: 'imported',
            description:
              "- imported: Remote key successfully imported to validator client permanent storage\n- duplicate: Remote key's pubkey is already known to the validator client\n- error: Any other status different to the above: I/O errors, etc.\n",
            default: undefined,
          }),
          message: t.Optional(t.String({ description: 'error message if status == error' })),
        }),
        {
          description:
            'Status result of each `request.remote_keys` with same length and order of `request.remote_keys`',
        },
      ),
    },
    { title: 'ImportRemoteKeysResponse' },
  ),
  deleteRemoteKeysBody: t.Object({
    pubkeys: t.Array(PubkeySchema, { description: 'List of public keys to delete.' }),
  }),
  deleteRemoteKeysResponse200: t.Object(
    {
      data: t.Array(
        t.Object({
          status: t.UnionEnum(['deleted', 'not_found', 'error'], {
            example: 'deleted',
            description:
              "- deleted: key was active and removed\n- not_found: key was not found to be removed\n- error: unexpected condition meant the key could not be removed (the key was actually found,\n  but we couldn't stop using it) - this would be a sign that making it active elsewhere would\n  almost certainly cause you headaches / slashing conditions etc.\n",
            default: undefined,
          }),
          message: t.Optional(t.String({ description: 'error message if status == error' })),
        }),
        { description: 'Deletion status of all keys in `request.pubkeys` in the same order.' },
      ),
    },
    { title: 'DeleteRemoteKeysResponse' },
  ),
  getBuilderConfigParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  getBuilderConfigResponse200: t.Object(
    { data: BuilderConfigSchema },
    { title: 'GetBuilderConfigResponse' },
  ),
  setBuilderConfigParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  deleteBuilderConfigParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  listFeeRecipientParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  listFeeRecipientResponse200: t.Object(
    { data: FeeRecipientSchema },
    { title: 'ListFeeRecipientResponse' },
  ),
  setFeeRecipientParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  setFeeRecipientBody: t.Object(
    { ethaddress: EthAddressSchema },
    { title: 'SetFeeRecipientRequest' },
  ),
  deleteFeeRecipientParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  getGasLimitParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  getGasLimitResponse200: t.Object({ data: GasLimitSchema }, { title: 'ListGasLimitResponse' }),
  setGasLimitParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  setGasLimitBody: t.Object({ gas_limit: Uint64Schema }, { title: 'SetGasLimitRequest' }),
  deleteGasLimitParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  getGraffitiParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  getGraffitiResponse200: t.Object(
    { data: t.Object({ pubkey: t.Optional(PubkeySchema), graffiti: GraffitiSchema }) },
    { title: 'GraffitiResponse' },
  ),
  setGraffitiParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  setGraffitiBody: t.Object({ graffiti: GraffitiSchema }, { title: 'SetGraffitiRequest' }),
  deleteGraffitiParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  signVoluntaryExitParams: t.Object({
    pubkey: t.String({
      pattern: '^0x[a-fA-F0-9]{96}$',
      example:
        '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
      description:
        "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    }),
  }),
  signVoluntaryExitQuery: t.Object({
    epoch: t.Optional(t.String({ pattern: '^(0|[1-9][0-9]{0,19})$', example: '30000000' })),
  }),
  signVoluntaryExitResponse200: t.Object(
    { data: SignedVoluntaryExitSchema },
    { title: 'SignVoluntaryExitResponse' },
  ),
} as const

export type EthModel = { [k in keyof typeof EthModel]: UnwrapSchema<(typeof EthModel)[k]> }
