import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PubkeySchema = type('string')
  .and(/^0x[a-fA-F0-9]{96}$/)
  .describe(
    "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
  )

export type Pubkey = typeof PubkeySchema.infer

export const EthAddressSchema = type('string')
  .and(/^0x[a-fA-F0-9]{40}$/)
  .describe('An address on the execution (Ethereum 1) network.')

export type EthAddress = typeof EthAddressSchema.infer

export const KeystoreSchema = type('string').describe(
  'JSON serialized representation of a single keystore in EIP-2335: BLS12-381 Keystore format.\n',
)

export type Keystore = typeof KeystoreSchema.infer

export const Uint64Schema = type('string').and(/^(0|[1-9][0-9]{0,19})$/)

export type Uint64 = typeof Uint64Schema.infer

export const BuilderEntrySchema = type({
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe("The URL this entry's requests are sent to.\n"),
  'auth_data?': type('string')
    .and(/^0x(?:[a-fA-F0-9]{2}){1,4096}$/)
    .describe(
      "Opaque data used to authenticate this validator's requests to the builder. Agreed with the\nbuilder out of band and placed verbatim in the `BuilderRequestAuth.data` the validator\nsigns. The builder checks the signature and the exact bytes. Its meaning is left to the two\nparties (for example, a shared secret). At most `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes.\n\nThe keymanager treats this value as opaque bytes: it only ever compares `auth_data` values\nfor equality, and never parses or inspects them. When no value has been agreed with the\nbuilder out of band, the caller SHOULD set `auth_data` to the hex encoded\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data)\nderived from the builder URL, its hostname: it is deterministic, distinct per builder, and\nrequires no coordination between the signers of a distributed validator. That is purely a\nconvention about what tooling writes into the field.\n\nOmitting it leaves the validator client to derive it from the entry's `url` the same way,\nsince the builder requires authentication on every bid request. A zero-length `auth_data`\nis invalid.\n",
    ),
  'builder_pubkeys?': type(
    type(
      type(PubkeySchema).and(
        type('unknown').describe(
          "A builder's BLS public key. _48-bytes, hex encoded with 0x prefix, case insensitive._",
        ),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 64'))
    .describe(
      'The builder BLS public keys this entry accepts bids from. Empty or omitted accepts any\nbuilder; otherwise a bid not signed by one of them MUST NOT be accepted.\n',
    ),
  'max_execution_payment?': type(Uint64Schema).and(
    type('unknown').describe(
      "A cap, in Gwei, on the execution payment counted from this builder: a bid is valued\nat its `value` plus `min(execution_payment, max_execution_payment)`, so payment above\nthe cap adds nothing to the bid's chances.\n\n`0` counts no execution payment, leaving the bid valued at its trustless `value`\nalone. `MAX_EXECUTION_PAYMENT` (`2**64 - 1`) counts any amount in full.\n",
    ),
  ),
  'min_bid?': type(Uint64Schema).and(
    type('unknown').describe(
      "A floor, in Gwei, on the total payment accepted from this builder, counting a bid's\n`value` plus its counted `execution_payment` (see `max_execution_payment`).\n",
    ),
  ),
  'builder_boost_factor?': type(Uint64Schema).and(
    type('unknown').describe(
      "Percentage multiplier weighting this builder's bid against other builder bids and the\nlocal payload. Below `100` disfavors this builder, above `100` favors it.\n\nValues that encode common preferences:\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer this builder unless an error or health check makes it unviable.\n",
    ),
  ),
}).describe(
  'One builder a validator public key may source blocks from.\n\nNo two entries may share both their `url` and their `auth_data`. `url` is compared as the\nexact string and `auth_data` as the decoded bytes, so hex case does not distinguish entries,\nand an omitted `auth_data` is compared as the value the validator client would derive for it.\nOne request is made per entry, so several entries MAY share a `url` with different `auth_data`,\nsince several builders may be reachable at one `url`.\n\nSee [produceBlockV4](https://ethereum.github.io/beacon-APIs/#/Validator/produceBlockV4) for the\nselection rule.\n',
)

export type BuilderEntry = typeof BuilderEntrySchema.infer

export const BuilderConfigSchema = type({
  'min_bid?': type(Uint64Schema).and(
    type('unknown').describe(
      "This key's default `min_bid`, in Gwei. Applies to any entry that omits its own, and to\np2p bids.\n",
    ),
  ),
  'builder_boost_factor?': type(Uint64Schema).and(
    type('unknown').describe(
      "This key's default `builder_boost_factor`. Applies to any entry that omits its own, and\nto p2p bids.\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer the bid unless an error or health check makes it unviable.\n",
    ),
  ),
  'builders?': type(type(BuilderEntrySchema).array())
    .and(type('unknown[] <= 64'))
    .describe(
      "The builders this key sources bids from, replacing any the validator client is configured\nwith. Omit this field to use the validator client's builders instead. Send an empty array to\nuse none, so no bid is requested from any builder and p2p bids remain this key's only\nsource.\n",
    ),
}).describe(
  "How a validator public key sources blocks from builders.\n\nAn empty `builders` list requests bids from no builder, overriding any builders the validator\nclient is configured with globally; with a `builder_boost_factor` of `0` the key also prefers\nits local build. This differs from having no configuration, which follows the validator client\nin full.\n\n`BuilderConfig` carries a `min_bid` and a `builder_boost_factor` that are this key's defaults.\nAn entry that omits its own takes the default, so one value covers every builder without being\nrepeated on each entry, and the defaults also apply to p2p bids.\n\nThe validator client resolves the configuration before it reaches the beacon node. An omitted\n`builders` list resolves to the builders the validator client is configured with globally, or\nto an empty list if there are none, and this key's defaults apply to those entries all the\nsame. Within an entry, an omitted `min_bid` or `builder_boost_factor` takes this key's\ndefault, and then the validator client's own configuration; an omitted\n`max_execution_payment` takes the validator client's configuration; an omitted `auth_data` is\nderived from the entry's `url` as described in `BuilderEntry`; an omitted `builder_pubkeys`\nresolves to the empty list.\n",
)

export type BuilderConfig = typeof BuilderConfigSchema.infer

export const FeeRecipientSchema = type({ 'pubkey?': PubkeySchema, ethaddress: EthAddressSchema })

export type FeeRecipient = typeof FeeRecipientSchema.infer

export const GasLimitSchema = type({ 'pubkey?': PubkeySchema, gas_limit: Uint64Schema })

export type GasLimit = typeof GasLimitSchema.infer

export const GraffitiSchema = type('string').describe(
  'Arbitrary data to set in the graffiti field of BeaconBlockBody',
)

export type Graffiti = typeof GraffitiSchema.infer

export const SignerDefinitionSchema = type({
  pubkey: PubkeySchema,
  'url?': 'unknown',
  'readonly?': type('boolean').describe(
    'The signer associated with this pubkey cannot be deleted from the API',
  ),
})

export type SignerDefinition = typeof SignerDefinitionSchema.infer

export const ImportRemoteSignerDefinitionSchema = type({
  pubkey: PubkeySchema,
  'url?': type('string').describe('URL to API implementing EIP-3030: BLS Remote Signer HTTP API'),
})

export type ImportRemoteSignerDefinition = typeof ImportRemoteSignerDefinitionSchema.infer

export const SlashingProtectionDataSchema = type('string').describe(
  'JSON serialized representation of the slash protection data in format defined in EIP-3076: Slashing Protection Interchange Format.\n',
)

export type SlashingProtectionData = typeof SlashingProtectionDataSchema.infer

export const ErrorResponseSchema = type({
  message: type('string').describe('Detailed error message'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const SignedVoluntaryExitSchema = type({
  'message?': type({
    'epoch?': type(Uint64Schema).and(
      type('unknown').describe('Minimum epoch for processing exit.'),
    ),
    'validator_index?': type(Uint64Schema).and(
      type('unknown').describe('Index of the exiting validator.'),
    ),
  }).describe(
    'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
  ),
  'signature?': type('string.hex').and(/^0x[a-fA-F0-9]{192}$/),
}).describe(
  'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
)

export type SignedVoluntaryExit = typeof SignedVoluntaryExitSchema.infer

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'URL safe, opaque token',
}

export const BadRequestResponse = {
  description: 'Bad request. Request was malformed and could not be processed',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized, no token is found',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenResponse = {
  description: 'Forbidden, a token is found but is invalid',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFoundResponse = {
  description: 'The key was not found on the server',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const InternalErrorResponse = {
  description:
    'Internal server error. The server encountered an unexpected error indicative of\na serious fault in the system, or a bug.\n',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}

export const getEthV1KeystoresHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        type({
          validating_pubkey: PubkeySchema,
          'derivation_path?': type('string').describe(
            'The derivation path (if present in the imported keystore).',
          ),
          'readonly?': type('boolean').describe(
            'The key associated with this pubkey cannot be deleted from the API',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postEthV1KeystoresHandler = defineHandler({
  json: {
    '~standard': type({
      keystores: type(KeystoreSchema)
        .array()
        .describe('JSON-encoded keystore files generated with the Launchpad.'),
      passwords: type('string[]').describe(
        'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
      ),
      'slashing_protection?': SlashingProtectionDataSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          status: type("'imported' | 'duplicate' | 'error'").describe(
            "- imported: Keystore successfully decrypted and imported to keymanager permanent storage\n- duplicate: Keystore's pubkey is already known to the keymanager\n- error: Any other status different to the above: decrypting error, I/O errors, etc.\n",
          ),
          'message?': type('string').describe('error message if status == error'),
        }),
      )
        .array()
        .describe(
          'Status result of each `request.keystores` with same length and order of `request.keystores`',
        ),
    })['~standard'],
  },
})

export const deleteEthV1KeystoresHandler = defineHandler({
  json: {
    '~standard': type({
      pubkeys: type(PubkeySchema).array().describe('List of public keys to delete.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          status: type("'deleted' | 'not_active' | 'not_found' | 'error'").describe(
            "- deleted: key was active and removed\n- not_active: slashing protection data returned but key was not active\n- not_found: key was not found to be removed, and no slashing data can be returned\n- error: unexpected condition meant the key could not be removed (the key was actually found, but we couldn't stop using it) - this would be a sign that making it active elsewhere would almost certainly cause you headaches / slashing conditions etc.\n",
          ),
          'message?': type('string').describe('error message if status == error'),
        }),
      )
        .array()
        .describe('Deletion status of all keys in `request.pubkeys` in the same order.'),
      slashing_protection: SlashingProtectionDataSchema,
    })['~standard'],
  },
})

export const getEthV1RemotekeysHandler = defineHandler({
  response: { '~standard': type({ data: type(SignerDefinitionSchema).array() })['~standard'] },
})

export const postEthV1RemotekeysHandler = defineHandler({
  json: {
    '~standard': type({ remote_keys: type(ImportRemoteSignerDefinitionSchema).array() })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          status: type("'imported' | 'duplicate' | 'error'").describe(
            "- imported: Remote key successfully imported to validator client permanent storage\n- duplicate: Remote key's pubkey is already known to the validator client\n- error: Any other status different to the above: I/O errors, etc.\n",
          ),
          'message?': type('string').describe('error message if status == error'),
        }),
      )
        .array()
        .describe(
          'Status result of each `request.remote_keys` with same length and order of `request.remote_keys`',
        ),
    })['~standard'],
  },
})

export const deleteEthV1RemotekeysHandler = defineHandler({
  json: {
    '~standard': type({
      pubkeys: type(PubkeySchema).array().describe('List of public keys to delete.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          status: type("'deleted' | 'not_found' | 'error'").describe(
            "- deleted: key was active and removed\n- not_found: key was not found to be removed\n- error: unexpected condition meant the key could not be removed (the key was actually found,\n  but we couldn't stop using it) - this would be a sign that making it active elsewhere would\n  almost certainly cause you headaches / slashing conditions etc.\n",
          ),
          'message?': type('string').describe('error message if status == error'),
        }),
      )
        .array()
        .describe('Deletion status of all keys in `request.pubkeys` in the same order.'),
    })['~standard'],
  },
})

export const getEthV1ValidatorPubkeyBuilderConfigHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  response: { '~standard': type({ data: BuilderConfigSchema })['~standard'] },
})

export const postEthV1ValidatorPubkeyBuilderConfigHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  json: { '~standard': BuilderConfigSchema['~standard'] },
})

export const deleteEthV1ValidatorPubkeyBuilderConfigHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
})

export const getEthV1ValidatorPubkeyFeerecipientHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  response: { '~standard': type({ data: FeeRecipientSchema })['~standard'] },
})

export const postEthV1ValidatorPubkeyFeerecipientHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  json: { '~standard': type({ ethaddress: EthAddressSchema })['~standard'] },
})

export const deleteEthV1ValidatorPubkeyFeerecipientHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
})

export const getEthV1ValidatorPubkeyGasLimitHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  response: { '~standard': type({ data: GasLimitSchema })['~standard'] },
})

export const postEthV1ValidatorPubkeyGasLimitHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  json: { '~standard': type({ gas_limit: Uint64Schema })['~standard'] },
})

export const deleteEthV1ValidatorPubkeyGasLimitHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
})

export const getEthV1ValidatorPubkeyGraffitiHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  response: {
    '~standard': type({ data: type({ 'pubkey?': PubkeySchema, graffiti: GraffitiSchema }) })[
      '~standard'
    ],
  },
})

export const postEthV1ValidatorPubkeyGraffitiHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  json: { '~standard': type({ graffiti: GraffitiSchema })['~standard'] },
})

export const deleteEthV1ValidatorPubkeyGraffitiHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
})

export const postEthV1ValidatorPubkeyVoluntaryExitHandler = defineHandler({
  param: { '~standard': type({ pubkey: PubkeySchema })['~standard'] },
  query: { '~standard': type({ 'epoch?': Uint64Schema })['~standard'] },
  response: { '~standard': type({ data: SignedVoluntaryExitSchema })['~standard'] },
})
