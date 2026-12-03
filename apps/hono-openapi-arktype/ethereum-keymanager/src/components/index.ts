import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PubkeySchema = type('string')
  .and(/^0x[a-fA-F0-9]{96}$/)
  .describe(
    "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
  )
  .configure({ ref: 'Pubkey' })

export type Pubkey = typeof PubkeySchema.infer

export const EthAddressSchema = type('string')
  .and(/^0x[a-fA-F0-9]{40}$/)
  .describe('An address on the execution (Ethereum 1) network.')
  .configure({ ref: 'EthAddress' })

export type EthAddress = typeof EthAddressSchema.infer

export const KeystoreSchema = type('string')
  .describe(
    'JSON serialized representation of a single keystore in EIP-2335: BLS12-381 Keystore format.\n',
  )
  .configure({ ref: 'Keystore' })

export type Keystore = typeof KeystoreSchema.infer

export const Uint64Schema = type('string')
  .and(/^(0|[1-9][0-9]{0,19})$/)
  .configure({ ref: 'Uint64' })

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
})
  .describe(
    'One builder a validator public key may source blocks from.\n\nNo two entries may share both their `url` and their `auth_data`. `url` is compared as the\nexact string and `auth_data` as the decoded bytes, so hex case does not distinguish entries,\nand an omitted `auth_data` is compared as the value the validator client would derive for it.\nOne request is made per entry, so several entries MAY share a `url` with different `auth_data`,\nsince several builders may be reachable at one `url`.\n\nSee [produceBlockV4](https://ethereum.github.io/beacon-APIs/#/Validator/produceBlockV4) for the\nselection rule.\n',
  )
  .configure({ ref: 'BuilderEntry' })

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
})
  .describe(
    "How a validator public key sources blocks from builders.\n\nAn empty `builders` list requests bids from no builder, overriding any builders the validator\nclient is configured with globally; with a `builder_boost_factor` of `0` the key also prefers\nits local build. This differs from having no configuration, which follows the validator client\nin full.\n\n`BuilderConfig` carries a `min_bid` and a `builder_boost_factor` that are this key's defaults.\nAn entry that omits its own takes the default, so one value covers every builder without being\nrepeated on each entry, and the defaults also apply to p2p bids.\n\nThe validator client resolves the configuration before it reaches the beacon node. An omitted\n`builders` list resolves to the builders the validator client is configured with globally, or\nto an empty list if there are none, and this key's defaults apply to those entries all the\nsame. Within an entry, an omitted `min_bid` or `builder_boost_factor` takes this key's\ndefault, and then the validator client's own configuration; an omitted\n`max_execution_payment` takes the validator client's configuration; an omitted `auth_data` is\nderived from the entry's `url` as described in `BuilderEntry`; an omitted `builder_pubkeys`\nresolves to the empty list.\n",
  )
  .configure({ ref: 'BuilderConfig' })

export type BuilderConfig = typeof BuilderConfigSchema.infer

export const FeeRecipientSchema = type({
  'pubkey?': PubkeySchema,
  ethaddress: EthAddressSchema,
}).configure({ ref: 'FeeRecipient' })

export type FeeRecipient = typeof FeeRecipientSchema.infer

export const GasLimitSchema = type({ 'pubkey?': PubkeySchema, gas_limit: Uint64Schema }).configure({
  ref: 'GasLimit',
})

export type GasLimit = typeof GasLimitSchema.infer

export const GraffitiSchema = type('string')
  .describe('Arbitrary data to set in the graffiti field of BeaconBlockBody')
  .configure({ ref: 'Graffiti' })

export type Graffiti = typeof GraffitiSchema.infer

export const SignerDefinitionSchema = type({
  pubkey: PubkeySchema,
  'url?': 'unknown',
  'readonly?': type('boolean').describe(
    'The signer associated with this pubkey cannot be deleted from the API',
  ),
}).configure({ ref: 'SignerDefinition' })

export type SignerDefinition = typeof SignerDefinitionSchema.infer

export const ImportRemoteSignerDefinitionSchema = type({
  pubkey: PubkeySchema,
  'url?': type('string').describe('URL to API implementing EIP-3030: BLS Remote Signer HTTP API'),
}).configure({ ref: 'ImportRemoteSignerDefinition' })

export type ImportRemoteSignerDefinition = typeof ImportRemoteSignerDefinitionSchema.infer

export const SlashingProtectionDataSchema = type('string')
  .describe(
    'JSON serialized representation of the slash protection data in format defined in EIP-3076: Slashing Protection Interchange Format.\n',
  )
  .configure({ ref: 'SlashingProtectionData' })

export type SlashingProtectionData = typeof SlashingProtectionDataSchema.infer

export const ErrorResponseSchema = type({
  message: type('string').describe('Detailed error message'),
}).configure({ ref: 'ErrorResponse' })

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
})
  .describe(
    'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
  )
  .configure({ ref: 'SignedVoluntaryExit' })

export type SignedVoluntaryExit = typeof SignedVoluntaryExitSchema.infer

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'URL safe, opaque token',
}

export const BadRequestResponse = {
  description: 'Bad request. Request was malformed and could not be processed',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized, no token is found',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden, a token is found but is invalid',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const NotFoundResponse = {
  description: 'The key was not found on the server',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const InternalErrorResponse = {
  description:
    'Internal server error. The server encountered an unexpected error indicative of\na serious fault in the system, or a bug.\n',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
