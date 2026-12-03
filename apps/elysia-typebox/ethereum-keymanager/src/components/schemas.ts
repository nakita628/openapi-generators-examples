import { t } from 'elysia'

export const PubkeySchema = t.String({
  pattern: '^0x[a-fA-F0-9]{96}$',
  example:
    '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
  description:
    "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
})

export const EthAddressSchema = t.String({
  pattern: '^0x[a-fA-F0-9]{40}$',
  example: '0xAbcF8e0d4e9587369b2301D0790347320302cc09',
  description: 'An address on the execution (Ethereum 1) network.',
})

export const KeystoreSchema = t.String({
  example:
    '{"version":4,"uuid":"9f75a3fa-1e5a-49f9-be3d-f5a19779c6fa","path":"m/12381/3600/0/0/0","pubkey":"93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a","crypto":{"kdf":{"function":"pbkdf2","params":{"dklen":32,"c":262144,"prf":"hmac-sha256","salt":"8ff8f22ef522a40f99c6ce07fdcfc1db489d54dfbc6ec35613edf5d836fa1407"},"message":""},"checksum":{"function":"sha256","params":{},"message":"9678a69833d2576e3461dd5fa80f6ac73935ae30d69d07659a709b3cd3eddbe3"},"cipher":{"function":"aes-128-ctr","params":{"iv":"31b69f0ac97261e44141b26aa0da693f"},"message":"e8228bafec4fcbaca3b827e586daad381d53339155b034e5eaae676b715ab05e"}}}',
  description:
    'JSON serialized representation of a single keystore in EIP-2335: BLS12-381 Keystore format.\n',
})

export const Uint64Schema = t.String({ pattern: '^(0|[1-9][0-9]{0,19})$', example: '30000000' })

export const BuilderEntrySchema = t.Object(
  {
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2048,
      example: 'https://builder.example.com',
      description: "The URL this entry's requests are sent to.\n",
    }),
    auth_data: t.Optional(
      t.String({
        pattern: '^0x(?:[a-fA-F0-9]{2}){1,4096}$',
        example: '0x6275696c6465722e6578616d706c652e636f6d',
        description:
          "Opaque data used to authenticate this validator's requests to the builder. Agreed with the\nbuilder out of band and placed verbatim in the `BuilderRequestAuth.data` the validator\nsigns. The builder checks the signature and the exact bytes. Its meaning is left to the two\nparties (for example, a shared secret). At most `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes.\n\nThe keymanager treats this value as opaque bytes: it only ever compares `auth_data` values\nfor equality, and never parses or inspects them. When no value has been agreed with the\nbuilder out of band, the caller SHOULD set `auth_data` to the hex encoded\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data)\nderived from the builder URL, its hostname: it is deterministic, distinct per builder, and\nrequires no coordination between the signers of a distributed validator. That is purely a\nconvention about what tooling writes into the field.\n\nOmitting it leaves the validator client to derive it from the entry's `url` the same way,\nsince the builder requires authentication on every bid request. A zero-length `auth_data`\nis invalid.\n",
      }),
    ),
    builder_pubkeys: t.Optional(
      t.Array(t.Intersect([PubkeySchema, t.Unknown()]), {
        maxItems: 64,
        description:
          'The builder BLS public keys this entry accepts bids from. Empty or omitted accepts any\nbuilder; otherwise a bid not signed by one of them MUST NOT be accepted.\n',
      }),
    ),
    max_execution_payment: t.Optional(t.Intersect([Uint64Schema, t.Unknown()])),
    min_bid: t.Optional(t.Intersect([Uint64Schema, t.Unknown()])),
    builder_boost_factor: t.Optional(t.Intersect([Uint64Schema, t.Unknown()])),
  },
  {
    description:
      'One builder a validator public key may source blocks from.\n\nNo two entries may share both their `url` and their `auth_data`. `url` is compared as the\nexact string and `auth_data` as the decoded bytes, so hex case does not distinguish entries,\nand an omitted `auth_data` is compared as the value the validator client would derive for it.\nOne request is made per entry, so several entries MAY share a `url` with different `auth_data`,\nsince several builders may be reachable at one `url`.\n\nSee [produceBlockV4](https://ethereum.github.io/beacon-APIs/#/Validator/produceBlockV4) for the\nselection rule.\n',
  },
)

export const BuilderConfigSchema = t.Object(
  {
    min_bid: t.Optional(t.Intersect([Uint64Schema, t.Unknown()])),
    builder_boost_factor: t.Optional(t.Intersect([Uint64Schema, t.Unknown()])),
    builders: t.Optional(
      t.Array(BuilderEntrySchema, {
        maxItems: 64,
        description:
          "The builders this key sources bids from, replacing any the validator client is configured\nwith. Omit this field to use the validator client's builders instead. Send an empty array to\nuse none, so no bid is requested from any builder and p2p bids remain this key's only\nsource.\n",
      }),
    ),
  },
  {
    description:
      "How a validator public key sources blocks from builders.\n\nAn empty `builders` list requests bids from no builder, overriding any builders the validator\nclient is configured with globally; with a `builder_boost_factor` of `0` the key also prefers\nits local build. This differs from having no configuration, which follows the validator client\nin full.\n\n`BuilderConfig` carries a `min_bid` and a `builder_boost_factor` that are this key's defaults.\nAn entry that omits its own takes the default, so one value covers every builder without being\nrepeated on each entry, and the defaults also apply to p2p bids.\n\nThe validator client resolves the configuration before it reaches the beacon node. An omitted\n`builders` list resolves to the builders the validator client is configured with globally, or\nto an empty list if there are none, and this key's defaults apply to those entries all the\nsame. Within an entry, an omitted `min_bid` or `builder_boost_factor` takes this key's\ndefault, and then the validator client's own configuration; an omitted\n`max_execution_payment` takes the validator client's configuration; an omitted `auth_data` is\nderived from the entry's `url` as described in `BuilderEntry`; an omitted `builder_pubkeys`\nresolves to the empty list.\n",
  },
)

export const FeeRecipientSchema = t.Object({
  pubkey: t.Optional(PubkeySchema),
  ethaddress: EthAddressSchema,
})

export const GasLimitSchema = t.Object({
  pubkey: t.Optional(PubkeySchema),
  gas_limit: Uint64Schema,
})

export const GraffitiSchema = t.String({
  example: 'plain text value',
  description: 'Arbitrary data to set in the graffiti field of BeaconBlockBody',
})

export const SignerDefinitionSchema = t.Object({
  pubkey: PubkeySchema,
  url: t.Optional(t.Unknown()),
  readonly: t.Optional(
    t.Boolean({
      description: 'The signer associated with this pubkey cannot be deleted from the API',
    }),
  ),
})

export const ImportRemoteSignerDefinitionSchema = t.Object({
  pubkey: PubkeySchema,
  url: t.Optional(
    t.String({
      example: 'https://remote.signer',
      description: 'URL to API implementing EIP-3030: BLS Remote Signer HTTP API',
    }),
  ),
})

export const SlashingProtectionDataSchema = t.String({
  example:
    '{"metadata":{"interchange_format_version":"5","genesis_validators_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"},"data":[{"pubkey":"0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a","signed_blocks":[],"signed_attestations":[]}]}',
  description:
    'JSON serialized representation of the slash protection data in format defined in EIP-3076: Slashing Protection Interchange Format.\n',
})

export const ErrorResponseSchema = t.Object({
  message: t.String({
    example: 'description of the error that occurred',
    description: 'Detailed error message',
  }),
})

export const SignedVoluntaryExitSchema = t.Object(
  {
    message: t.Optional(
      t.Object(
        {
          epoch: t.Optional(t.Intersect([Uint64Schema, t.Unknown()])),
          validator_index: t.Optional(t.Intersect([Uint64Schema, t.Unknown()])),
        },
        {
          description:
            'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
        },
      ),
    ),
    signature: t.Optional(
      t.String({
        pattern: '^(?=(?:^[0-9a-fA-F]*$))[\\s\\S]*?(?:^0x[a-fA-F0-9]{192}$)',
        example:
          '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
      }),
    ),
  },
  {
    description:
      'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
  },
)
